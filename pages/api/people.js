import connectToDatabase from "../../lib/db";
import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

const Person = mongoose.models.Person || mongoose.model("Person", personSchema);

export default async function handler(req, res) {
  await connectToDatabase();

  const { method } = req;

  try {
    switch (method) {
      case "GET":
        const people = await Person.find({});
        res.status(200).json(people);
        break;

      case "POST":
        const newPerson = await Person.create(req.body);
        res.status(201).json(newPerson);
        break;

      case "PUT":
        const { id, update } = req.body;
        const updatedPerson = await Person.findByIdAndUpdate(id, update, {
          new: true,
        });
        res.status(200).json(updatedPerson);
        break;

      case "DELETE":
        const { deleteId } = req.body;
        await Person.findByIdAndDelete(deleteId);
        res.status(200).json({ message: "Person deleted" });
        break;

      default:
        res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
        res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

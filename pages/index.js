import { useEffect, useState } from "react";

export default function Home() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", favoriteFoods: "" });

  useEffect(() => {
    fetch("/api/people")
      .then((res) => res.json())
      .then((data) => setPeople(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/people", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        age: parseInt(form.age),
        favoriteFoods: form.favoriteFoods.split(",").map((f) => f.trim()),
      }),
    });
    setForm({ name: "", age: "", favoriteFoods: "" });
    const res = await fetch("/api/people");
    const data = await res.json();
    setPeople(data);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">People List</h1>

      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 w-full"
          required
        />
        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          type="number"
          className="border p-2 w-full"
        />
        <input
          name="favoriteFoods"
          value={form.favoriteFoods}
          onChange={handleChange}
          placeholder="Favorite Foods (comma separated)"
          className="border p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Person
        </button>
      </form>

      <ul className="space-y-2">
        {people.map((p) => (
          <li key={p._id} className="border p-2 rounded">
            <span className="font-bold">{p.name}</span> ({p.age}) -{" "}
            {p.favoriteFoods.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}

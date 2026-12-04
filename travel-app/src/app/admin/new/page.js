"use client";
import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";

const empty = {
  title: "", tag: "", type: "", location: "", season: "autumn",
  price: "", guests: "", description: "",
  bestSeason: "", crowdLevel: "", noiseLevel: "", features: "",
};

export default function NewDestinationPage() {
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState("");
  const [gallery, setGallery] = useState([]);
  const [message, setMessage] = useState("");

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    if (!image) {
      setMessage("Please upload a main image first.");
      return;
    }

    const body = {
      ...form,
      price: Number(form.price),
      guests: Number(form.guests),
      features: form.features.split(",").map((f) => f.trim()).filter(Boolean),
      image,
      gallery: gallery.length ? gallery : [image],
    };

    const res = await fetch("/api/destination", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      setMessage("Destination added!");
      setForm(empty);
    } else {
      setMessage("Something went wrong.");
    }
  }

  const input = "w-full border border-[#6B5E51]/20 rounded-lg px-4 py-2 text-[#6B5E51] bg-white";

  return (
    <div className="bg-[#F7F4EF] min-h-screen px-6 py-10">
      <form onSubmit={submit} className="max-w-xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold text-[#6B5E51]">Add destination</h1>

        <input name="title" value={form.title} onChange={update} placeholder="Title" required className={input} />
        <input name="tag" value={form.tag} onChange={update} placeholder="Tag (Coastal, Forest...)" className={input} />
        <input name="type" value={form.type} onChange={update} placeholder="Type (Forest Cabin...)" className={input} />
        <input name="location" value={form.location} onChange={update} placeholder="Location" className={input} />

        <select name="season" value={form.season} onChange={update} className={input}>
          <option value="autumn">Autumn</option>
          <option value="winter">Winter</option>
          <option value="spring">Spring</option>
          <option value="summer">Summer</option>
        </select>

        <div className="grid grid-cols-2 gap-4">
          <input name="price" type="number" value={form.price} onChange={update} placeholder="Price per night" className={input} />
          <input name="guests" type="number" value={form.guests} onChange={update} placeholder="Max guests" className={input} />
        </div>

        <textarea name="description" value={form.description} onChange={update} placeholder="Description" rows={4} className={input} />

        <div className="grid grid-cols-3 gap-4">
          <input name="bestSeason" value={form.bestSeason} onChange={update} placeholder="Best season" className={input} />
          <input name="crowdLevel" value={form.crowdLevel} onChange={update} placeholder="Crowds" className={input} />
          <input name="noiseLevel" value={form.noiseLevel} onChange={update} placeholder="Noise" className={input} />
        </div>

        <input name="features" value={form.features} onChange={update} placeholder="Features, comma separated" className={input} />

        <ImageUpload label="Main image" onUploaded={setImage} />
        <ImageUpload label="Gallery images (pick several)" multiple onUploaded={setGallery} />

        <button type="submit" className="w-full bg-[#81C784] text-[#F7F4EF] py-3 rounded-full font-medium">
          Save destination
        </button>
        {message && <p className="text-[#6B5E51]">{message}</p>}
      </form>
    </div>
  );
}
"use client";
import { useState } from "react";

export default function ImageUpload({ label, multiple = false, onUploaded }) {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleChange(e) {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setLoading(true);

    const uploaded = [];
    for (const file of files) {
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: data }
      );
      const json = await res.json();
      if (json.secure_url) uploaded.push(json.secure_url);
    }

    setUrls(uploaded);
    onUploaded(multiple ? uploaded : uploaded[0]);
    setLoading(false);
  }

  return (
    <div>
      <label className="block text-sm text-[#78909C] mb-1">{label}</label>
      <input type="file" accept="image/*" multiple={multiple} onChange={handleChange} />
      {loading && <p className="text-sm text-[#78909C] mt-2">Uploading...</p>}
      <div className="flex gap-2 mt-2 flex-wrap">
        {urls.map((u) => (
          <img key={u} src={u} alt="" className="w-20 h-20 object-cover rounded-lg" />
        ))}
      </div>
    </div>
  );
}
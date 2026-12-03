import Link from "next/link";
import { seasons } from "../data/seasons";

export default function SeasonPicker() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 pb-12">
      {Object.entries(seasons).map(([key, s]) => (
        <Link
          key={key}
          href={`/seasons/${key}`}
          className="relative h-64 rounded-2xl overflow-hidden bg-cover bg-center flex items-end p-5"
          style={{ backgroundImage: `url(${s.image})` }}
        >
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-[1]">
            <h3 className="text-[#F7F4EF] text-2xl font-bold">{s.name}</h3>
            <p className="text-[#F7F4EF]/80 text-sm">{s.tagline}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
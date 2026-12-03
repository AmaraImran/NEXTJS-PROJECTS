import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import DestinationCard from "@/components/DestinationCard";
import SeasonMusic from "@/components/SeasonMusic";
import SeasonLeaves from "@/components/SeasonLeaves";
import { seasons } from "@/data/seasons";
import { destinations } from "@/data/destinations";

export const dynamic = "force-dynamic";

export default async function SeasonPage({ params }) {
  const { season } = await params;
  const s = seasons[season];
  if (!s) notFound();

  const places = destinations.filter(
    (destination) =>
      destination.bestSeason?.toLowerCase() === season.toLowerCase()
  );

  return (
    <div style={{ backgroundColor: s.bg }} className="min-h-screen">
      <SeasonLeaves season={season} />
      <SeasonMusic src={s.music} />

      <div
        className="relative h-[70vh] bg-cover bg-center flex flex-col items-center justify-center text-center px-6"
        style={{ backgroundImage: `url(${s.image})` }}
      >
        <div className="absolute inset-0 bg-black/35" />
        <Navbar />
        <div className="relative z-[1]">
          <h1 className="text-[#F7F4EF] text-6xl font-bold mb-3">{s.name}</h1>
          <p className="text-[#F7F4EF]/90 text-lg">{s.tagline}</p>
        </div>
      </div>

      <SectionHeader label={s.name} title={`Places for ${s.name}`} />

      {places.length === 0 ? (
        <p className="text-center pb-16" style={{ color: s.accent }}>
          No places added for this season yet.
        </p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6 px-6 pb-16">
          {places.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import DestinationCard from "@/components/DestinationCard";
import Footer from "@/components/Footer";

export default function ExplorePage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDestinations() {
      try {
        const response = await fetch("/api/destination", { cache: "no-store" });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load destinations.");
        }

        setDestinations(data);
      } catch (loadError) {
        setError(loadError.message || "Unable to load destinations.");
      } finally {
        setLoading(false);
      }
    }

    loadDestinations();
  }, []);

  return (
    <div className="bg-[#F7F4EF] min-h-screen">
      <Navbar dark />
      <SectionHeader label="Explore" title="All Tranquil Places" subtitle="Quiet corners, picked for people who recharge alone." />
      <div className="flex flex-wrap justify-center gap-6 px-6 pb-16">
        {loading ? (
          <p className="text-[#6B5E51]" role="status">Loading destinations...</p>
        ) : error ? (
          <p className="text-[#6B5E51]" role="alert">{error}</p>
        ) : destinations.length ? (
          destinations.map((destination) => (
            <DestinationCard
              key={destination._id || destination.id}
              destination={destination}
            />
          ))
        ) : (
          <p className="text-[#6B5E51]">No destinations available yet.</p>
        )}
      </div>
      <Footer />
    </div>
  );
}
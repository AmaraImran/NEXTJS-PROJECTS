import mongoose from "mongoose";

const DestinationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    tag: String,
    type: String,
    location: String,
    rating: Number,
    reviewCount: Number,
    price: Number,
    guests: Number,
    image: String,
    gallery: [String],
    description: String,
    bestSeason: String,
    crowdLevel: String,
    noiseLevel: String,
    features: [String],
  },
  { timestamps: true }
);

export default mongoose.models.Destination ||
  mongoose.model("Destination", DestinationSchema);
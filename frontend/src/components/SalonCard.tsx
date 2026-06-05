import Link from "next/link";

type Salon = {
  id: number;
  name: string;
  district: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  services: string;
  imageUrl: string;
};

type SalonCardProps = {
  salon: Salon;
};

export default function SalonCard({ salon }: SalonCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/30 bg-white/50 backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.15)]">
      <img
        src={salon.imageUrl}
        alt={salon.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <p className="text-sm text-gray-500">
          {salon.rating.toFixed(1)} ({salon.reviewCount} reviews)
        </p>

        <h2 className="mt-2 truncate text-lg font-bold">{salon.name}</h2>

        <p className="text-gray-600">{salon.district}</p>

        <p className="mt-2 h-6">{salon.priceRange || "Not available"}</p>

        <p className="mt-2 h-5 truncate text-sm text-gray-500">
          {salon.services}
        </p>

        <Link href={`/salons/${salon.id}`}>
          <button className="mt-4 w-full rounded-lg bg-pink-600 px-4 py-2 text-white hover:bg-pink-700">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type Salon = {
  id: number;
  name: string;
  address: string;
  district: string;
  phone: string;
  website: string;
  services: string;
  priceRange: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
};

export default function SalonDetailPage() {
  const params = useParams();
  const id = params.id;

  const [salon, setSalon] = useState<Salon | null>(null);
  const [showAllServices, setShowAllServices] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8080/salons/${id}`)
      .then((res) => res.json())
      .then((data) => setSalon(data));
  }, [id]);

  if (!salon) {
    return <p className="p-8">Loading...</p>;
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <Link href="/" className="text-pink-600 hover:underline">
        ← Back to List
      </Link>

      <img
        src={salon.imageUrl}
        alt={salon.name}
        className="mt-6 h-80 w-full rounded-xl object-cover"
      />

      <h1 className="mt-6 text-3xl font-bold">{salon.name}</h1>

      <p className="mt-2 text-gray-600">{salon.district}</p>

      <p className="mt-4">
        {salon.rating.toFixed(1)} ({salon.reviewCount} reviews)
      </p>

      <div className="mt-6 space-y-3">
        <p>
          <strong>Address:</strong> {salon.address}
        </p>
        <p>
          <strong>Phone:</strong> {salon.phone}
        </p>
        <p>
          <strong>Services:</strong>
        </p>

        <ul className="ml-6 list-disc">
          {salon.services
            .split(",")
            .slice(0, showAllServices ? undefined : 10)
            .map((service, index) => (
              <li key={index}>
                {service.replace(/[^\p{L}\p{N}\s(),.+/-]/gu, "").trim()}
              </li>
            ))}
        </ul>

        <button
          onClick={() => setShowAllServices(!showAllServices)}
          className="mt-2 text-pink-600 hover:underline"
        >
          {showAllServices ? "Show Less" : "Show More"}
        </button>

        <p>
          <strong>Price Range:</strong> {salon.priceRange}
        </p>
        <p>
          <strong>Website:</strong>{" "}
          <a
            href={salon.website}
            target="_blank"
            className="text-pink-600 underline"
          >
            Visit website
          </a>
        </p>
      </div>

      <Link href={`/salons/${salon.id}/edit`}>
        <button className="rounded-lg bg-pink-600 px-6 py-3 text-white hover:bg-pink-700">
          Edit Salon
        </button>
      </Link>
    </main>
  );
}

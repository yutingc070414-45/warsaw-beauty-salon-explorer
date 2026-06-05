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

export default function EditSalonPage() {
  const params = useParams();
  const id = params.id;

  const [salon, setSalon] = useState<Salon | null>(null);
  const [formData, setFormData] = useState<Salon | null>(null);

  useEffect(() => {
    fetch(`http://localhost:8080/salons/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setSalon(data);
        setFormData(data);
      });
  }, [id]);

  if (!salon) {
    return <p className="p-8">Loading...</p>;
  }

  const handleSave = async () => {
    const response = await fetch(`http://localhost:8080/salons/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert("Salon updated successfully!");
    }
  };

  return (
    <main className="mx-auto max-w-4xl p-8">
      <Link
        href={`/salons/${id}`}
        className="mb-6 inline-block text-pink-600 hover:underline"
      >
        ← Back to Details
      </Link>

      <h1 className="text-3xl font-bold">Edit Salon</h1>

      <p className="mt-2 text-gray-500">
        Update salon information and save changes
      </p>

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <label>Salon Name</label>
          <input
            value={formData?.name || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                name: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Price Range</label>
          <input
            value={formData?.priceRange || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                priceRange: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>District</label>
          <input
            value={formData?.district || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                district: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Website</label>
          <input
            value={formData?.website || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                website: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Address</label>
          <input
            value={formData?.address || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                address: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Image URL</label>
          <input
            value={formData?.imageUrl || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                imageUrl: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Phone</label>
          <input
            value={formData?.phone || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                phone: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>

        <div>
          <label>Services</label>
          <input
            value={formData?.services || ""}
            onChange={(e) =>
              setFormData({
                ...formData!,
                services: e.target.value,
              })
            }
            className="mt-2 w-full rounded border p-2"
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-4">
        <Link href={`/salons/${id}`} className="rounded border px-4 py-2">
          Cancel
        </Link>

        <button
          onClick={handleSave}
          className="rounded bg-pink-600 px-4 py-2 text-white"
        >
          Save Changes
        </button>
      </div>
    </main>
  );
}

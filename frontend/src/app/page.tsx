"use client";

import SalonCard from "../components/SalonCard";

import Image from "next/image";
import { useEffect, useState } from "react";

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

export default function Home() {
  const [salons, setSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");

  const [selectedService, setSelectedService] = useState("");

  const [selectedPrice, setSelectedPrice] = useState("");

  const [sortOption, setSortOption] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const [startPage, setStartPage] = useState(1);

  const salonsPerPage = 8;

  useEffect(() => {
    fetch("http://localhost:8080/salons")
      .then((response) => response.json())
      .then((data) => {
        setSalons(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to load salons.");
        setLoading(false);
      });
  }, []);

  const districts = [...new Set(salons.map((salon) => salon.district))];

  const filteredSalons = salons.filter((salon) => {
    const matchesSearch = salon.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesDistrict =
      selectedDistrict === "" || salon.district === selectedDistrict;

    const matchesService =
      selectedService === "" ||
      salon.services.toLowerCase().includes(selectedService.toLowerCase());

    const matchesPrice = (() => {
      if (selectedPrice === "") return true;
      const minPrice = parseInt(salon.priceRange.replace("PLN", "").trim());

      if (selectedPrice === "budget") return minPrice < 100;
      if (selectedPrice === "standard")
        return minPrice >= 100 && minPrice < 300;
      if (selectedPrice === "premium") return minPrice >= 300 && minPrice < 600;
      if (selectedPrice === "luxury") return minPrice >= 600;

      return true;
    })();

    return matchesSearch && matchesDistrict && matchesService && matchesPrice;
  });

  const sortedSalons = [...filteredSalons];

  if (sortOption === "rating-high") {
    sortedSalons.sort((a, b) => b.rating - a.rating);
  }

  if (sortOption === "rating-low") {
    sortedSalons.sort((a, b) => a.rating - b.rating);
  }

  const totalPages = Math.ceil(sortedSalons.length / salonsPerPage);

  const indexOfLastSalon = currentPage * salonsPerPage;
  const indexOfFirstSalon = indexOfLastSalon - salonsPerPage;

  const currentSalons = sortedSalons.slice(indexOfFirstSalon, indexOfLastSalon);

  if (loading) {
    return <p className="p-8">Loading salons...</p>;
  }

  if (error) {
    return <p className="p-8 text-red-500">{error}</p>;
  }

  return (
    <main>
      {/* Hero Section */}

      <section className="mx-auto max-w-[4000px] px-0 -mt-15">
        <div className="relative overflow-hidden rounded-0xl">
          <Image
            src="/warsaw-skyline.png"
            alt="Warsaw Skyline"
            width={1500}
            height={1000}
            className="h-[460px] w-full object-cover bg-gray-400"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 flex items-center px-8">
            <h1 className="max-w-2xl text-4xl font-bold text-white md:text-5xl">
              Discover the best beauty salons in Warsaw
            </h1>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="mx-auto max-w-[1800px] px-4 py-4">
        <div className="grid gap-4 rounded-3xl border border-white/30 bg-white/40 p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(31,38,135,0.15)] md:grid-cols-5">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by salon name or service"
            className="rounded-lg border p-3"
          />

          <select
            value={selectedDistrict}
            onChange={(e) => {
              setSelectedDistrict(e.target.value);
              setCurrentPage(1);
              setStartPage(1);
            }}
            className="rounded-lg border p-3"
          >
            <option value="">All Districts</option>

            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>

          <select
            value={selectedService}
            onChange={(e) => {
              setSelectedService(e.target.value);
              setCurrentPage(1);
              setStartPage(1);
            }}
            className="rounded-lg border p-3"
          >
            <option value="">All Services</option>
            <option value="manicure">Manicure</option>
            <option value="pedicure">Pedicure</option>
            <option value="paznokci">Nails / Paznokcie</option>
            <option value="strzyżenie">Haircut / Strzyżenie</option>
            <option value="koloryzacja">Hair Coloring / Koloryzacja</option>
            <option value="barberska">Barber</option>
            <option value="brwi">Eyebrows / Brwi</option>
            <option value="rzęs">Eyelashes / Rzęsy</option>
            <option value="depilacja">Hair Removal / Depilacja</option>
            <option value="masaż">Massage / Masaż</option>
            <option value="oczyszczanie">
              Facial Cleansing / Oczyszczanie
            </option>
            <option value="peeling">Peeling</option>
            <option value="mezoterapia">Mesotherapy / Mezoterapia</option>
            <option value="botoks">Botox / Botoks</option>
            <option value="makijaż">Makeup / Makijaż</option>
          </select>

          <select
            value={selectedPrice}
            onChange={(e) => {
              setSelectedPrice(e.target.value);
              setCurrentPage(1);
              setStartPage(1);
            }}
            className="rounded-lg border p-3"
          >
            <option value="">All Prices</option>
            <option value="budget">Budget (0-100 PLN)</option>
            <option value="standard">Standard (100-300 PLN)</option>
            <option value="premium">Premium (300-600 PLN)</option>
            <option value="luxury">Luxury (600+ PLN)</option>
          </select>

          <select
            value={sortOption}
            onChange={(e) => {
              setSortOption(e.target.value);
              setCurrentPage(1);
              setStartPage(1);
            }}
            className="rounded-lg border p-3"
          >
            <option value="">Sort By</option>
            <option value="rating-high">Rating: High to Low</option>
            <option value="rating-low">Rating: Low to High</option>
          </select>
        </div>
      </section>

      {/* Results Summary */}
      <section className="mx-auto max-w-[1800px] px-4 py-4">
        <p className="text-gray-600">Found {filteredSalons.length} salons</p>
      </section>

      {/* Salon Grid */}
      <section className="mx-auto max-w-[1800px] px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {currentSalons.map((salon) => (
            <SalonCard key={salon.id} salon={salon} />
          ))}
        </div>
      </section>

      {/* Pagination */}

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => {
              const newPage = currentPage - 1;
              setCurrentPage(newPage);

              if (newPage < startPage) {
                setStartPage(Math.max(1, startPage - 3));
              }
            }}
            disabled={currentPage === 1}
            className="rounded border px-4 py-2 transition hover:bg-pink-600 hover:text-white"
          >
            Previous
          </button>

          {Array.from({ length: 5 }, (_, index) => {
            const page = startPage + index;

            if (page > totalPages) return null;

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`rounded px-4 py-2 ${
                  currentPage === page ? "bg-pink-600 text-white" : "border"
                }`}
              >
                {page}
              </button>
            );
          })}

          {startPage + 4 < totalPages && (
            <button
              onClick={() =>
                setStartPage(Math.min(startPage + 3, totalPages - 4))
              }
              className="rounded border px-4 py-2 transition hover:bg-pink-600 hover:text-white"
            >
              ...
            </button>
          )}

          <button
            onClick={() => {
              const newPage = currentPage + 1;
              setCurrentPage(newPage);

              if (newPage > startPage + 4) {
                setStartPage(Math.min(startPage + 3, totalPages - 4));
              }
            }}
            disabled={currentPage === totalPages}
            className="rounded border px-4 py-2 transition hover:bg-pink-600 hover:text-white"
          >
            Next
          </button>
        </div>
      </section>
    </main>
  );
}

"use client";
import { useRouter } from "next/navigation";


import React, { useState } from "react";
import Image from "next/image";

const categories = ["All Products", "DR Systems", "C-Arms", "X-Ray Rooms"] as const;

type Category = (typeof categories)[number];

type Product = {
    id: number;
    category: Exclude<Category, "All Products">;
    name: string;
    description: string;
    image: string;
};

// Sample data: replace names, descriptions and images with your real products
const products: Product[] = [
    {
        id: 1,
        category: "DR Systems",
        name: "Konica Minolta AeroDR",
        description:
            "High-resolution wireless digital radiography panel with exceptional image quality.",
        image: "/images/about-us-main.png",
    },
    {
        id: 2,
        category: "C-Arms",
        name: "Mobile C-Arm System",
        description:
            "Flat panel detector C-Arm for reliable intraoperative imaging.",
        image: "/images/about-us-main.png",
    },
    {
        id: 3,
        category: "X-Ray Rooms",
        name: "Digital X-Ray Room",
        description:
            "Complete fixed X-ray room solution with high-frequency generator.",
        image: "/images/about-us-main.png",
    },
];

function ProductCard({ product }: { product: Product }) {

    return (
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="bg-[var(--background-light)] p-8">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-60 object-contain"
                />
            </div>

            <div className="p-6">
                <span className="bg-[var(--main-color-light)] text-[var(--main-color)] px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    {product.category}
                </span>

                <h3 className="text-2xl font-bold mt-4">{product.name}</h3>

                <p className="text-gray-600 mt-3">{product.description}</p>

                <button className="mt-6 bg-[var(--main-color)] text-white px-5 py-3 rounded-xl hover:opacity-90">
                    View Details
                </button>
            </div>
        </div>
    );
}

function Page() {
    const router = useRouter();
    const [active, setActive] = useState<Category>("All Products");

    const filtered =
        active === "All Products"
            ? products
            : products.filter((p) => p.category === active);

    const countFor = (cat: Category) =>
        cat === "All Products"
            ? products.length
            : products.filter((p) => p.category === cat).length;

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-[var(--background-light)] py-24">
                <div className="w-full md:w-5/6 mx-auto px-4">
                    <div className="max-w-3xl">
                        <span className="bg-[var(--main-color-light)] text-[var(--main-color)] px-4 py-2 rounded-full text-sm font-semibold">
                            Medical Imaging Solutions
                        </span>

                        <h1 className="text-5xl md:text-6xl font-bold mt-6 mb-6">
                            Advanced Medical Imaging Equipment
                        </h1>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            Explore our range of Digital Radiography, C-Arm Systems,
                            X-Ray Rooms and Diagnostic Imaging Solutions from trusted
                            global brands.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sidebar + Products */}
            <section className="py-12">
                <div className="w-full md:w-5/6 mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Category Sidebar */}
                    <aside className="lg:col-span-3">
                        <div className="lg:sticky lg:top-24">
                            <h2 className="hidden lg:block text-sm font-semibold text-gray-500 mb-3 px-2">
                                Categories
                            </h2>

                            {/* Mobile: horizontal scroll. Desktop: vertical list */}
                            <nav
                                aria-label="Product categories"
                                className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible bg-white lg:border lg:border-gray-200 lg:rounded-2xl lg:p-3 pb-2 lg:pb-3"
                            >
                                {categories.map((cat) => {
                                    const isActive = active === cat;
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setActive(cat)}
                                            aria-pressed={isActive}
                                            className={`flex items-center justify-between gap-4 whitespace-nowrap px-5 py-3 rounded-xl text-left font-medium transition ${
                                                isActive
                                                    ? "bg-[var(--main-color)] text-white"
                                                    : "bg-[var(--background-light)] hover:bg-[var(--main-color-light)]"
                                            }`}
                                        >
                                            <span>{cat}</span>
                                            <span
                                                className={`text-xs px-2 py-0.5 rounded-full ${
                                                    isActive
                                                        ? "bg-white/20"
                                                        : "bg-white text-gray-500"
                                                }`}
                                            >
                                                {countFor(cat)}
                                            </span>
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="lg:col-span-9">
                        {filtered.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filtered.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-600">
                                No products in this category yet.
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="w-full md:w-5/6 mx-auto px-4">
                    <div className="bg-[var(--main-color)] rounded-[40px] p-12 text-center text-white">
                        <h2 className="text-4xl font-bold mb-4">
                            Need Help Choosing the Right Equipment?
                        </h2>

                        <p className="max-w-2xl mx-auto text-white/90 mb-8">
                            Our experts will help you select the ideal imaging
                            solution based on your specialty and patient load.
                        </p>

                        <button
                        onClick={() => router.push("/contact-us#contact-form")}
                         className="bg-white text-[var(--main-color)] px-8 py-4 rounded-xl font-bold cursor-pointer">
                            Book Free Consultation
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Page;
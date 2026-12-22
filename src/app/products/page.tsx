"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categories, allProducts, type Product } from "../../../lib/products";

const ALL = "all";
const MAX_FEATURES = 4;

const REFURBISHED = [
    "X-Ray",
    "C-Arm",
    "CR",
    "CT",
    "MRI",
    "Cath Lab",
    "Ultrasound",
];

function ProductCard({ product }: { product: Product }) {
    const shown = product.features.slice(0, MAX_FEATURES);
    const extra = product.features.length - shown.length;

    return (
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="bg-[var(--background-light)] p-8">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-60 object-contain"
                />
            </div>

            <div className="p-6 flex flex-col flex-1">
                <span className="bg-[var(--main-color-light)] text-[var(--main-color)] px-3 py-1 rounded-full text-xs font-semibold uppercase w-fit max-w-full leading-snug">
                    {product.subcategoryName}
                </span>

                <h3 className="text-2xl font-bold mt-4">{product.name}</h3>

                {shown.length > 0 && (
                    <ul className="mt-3 space-y-2 text-gray-600">
                        {shown.map((f) => (
                            <li key={f} className="flex gap-2 items-start">
                                <span className="material-symbols-outlined text-[var(--main-color)] text-xl">
                                    check_circle
                                </span>
                                <span>{f}</span>
                            </li>
                        ))}
                        {extra > 0 && (
                            <li className="text-sm text-gray-500 pl-7">
                                +{extra} more features
                            </li>
                        )}
                    </ul>
                )}

                <div className="mt-auto pt-6">
                    <Link
                        href={`/products/${product.id}`}
                        className="inline-block bg-[var(--main-color)] text-white px-5 py-3 rounded-xl hover:opacity-90"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
}

function NavButton({
    label,
    count,
    active,
    onClick,
    level,
}: {
    label: string;
    count: number;
    active: boolean;
    onClick: () => void;
    level: "top" | "sub";
}) {
    return (
        <button
            onClick={onClick}
            aria-pressed={active}
            className={`flex items-center justify-between gap-4 shrink-0 lg:shrink whitespace-nowrap lg:whitespace-normal px-5 py-3 rounded-xl text-left transition ${
                level === "top" ? "font-semibold" : "font-medium text-sm lg:ml-5"
            } ${
                active
                    ? "bg-[var(--main-color)] text-white"
                    : "bg-[var(--background-light)] hover:bg-[var(--main-color-light)]"
            }`}
        >
            <span className="lg:break-words lg:min-w-0">{label}</span>
            <span
                className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                    active ? "bg-white/20" : "bg-white text-gray-500"
                }`}
            >
                {count}
            </span>
        </button>
    );
}

function Page() {
    const router = useRouter();
    // "all" | "cat:<categoryId>" | "sub:<categoryId>/<subcategoryId>"
    const [filter, setFilter] = useState<string>(ALL);

    const filtered = allProducts.filter((p) => {
        if (filter === ALL) return true;
        if (filter.startsWith("cat:")) return `cat:${p.categoryId}` === filter;
        return `sub:${p.categoryId}/${p.subcategoryId}` === filter;
    });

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

                        {/* Refurbished machines */}
                        <div className="mt-8">
                            <p className="font-semibold mb-3">
                                We also supply refurbished machines:
                            </p>

                            <ul className="flex flex-wrap gap-2">
                                {REFURBISHED.map((item) => (
                                    <li
                                        key={item}
                                        className="bg-white border border-gray-200 text-[var(--main-color)] px-4 py-2 rounded-full text-sm font-semibold"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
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

                            {/* Mobile: one scrolling row. Desktop: vertical list with indented sub-items */}
                            <nav
                                aria-label="Product categories"
                                className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible bg-white lg:border lg:border-gray-200 lg:rounded-2xl lg:p-3 pb-2 lg:pb-3"
                            >
                                <NavButton
                                    label="All Products"
                                    count={allProducts.length}
                                    active={filter === ALL}
                                    onClick={() => setFilter(ALL)}
                                    level="top"
                                />

                                {categories.map((cat) => (
                                    <React.Fragment key={cat.id}>
                                        <NavButton
                                            label={cat.name}
                                            count={cat.subcategories.reduce(
                                                (sum, s) => sum + s.products.length,
                                                0
                                            )}
                                            active={filter === `cat:${cat.id}`}
                                            onClick={() => setFilter(`cat:${cat.id}`)}
                                            level="top"
                                        />

                                        {cat.subcategories.map((sub) => (
                                            <NavButton
                                                key={`${cat.id}/${sub.id}`}
                                                label={sub.name}
                                                count={sub.products.length}
                                                active={filter === `sub:${cat.id}/${sub.id}`}
                                                onClick={() =>
                                                    setFilter(`sub:${cat.id}/${sub.id}`)
                                                }
                                                level="sub"
                                            />
                                        ))}
                                    </React.Fragment>
                                ))}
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
                            className="bg-white text-[var(--main-color)] px-8 py-4 rounded-xl font-bold cursor-pointer"
                        >
                            Book Free Consultation
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Page;
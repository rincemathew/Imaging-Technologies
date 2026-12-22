import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProducts, getProductById } from "../../../../lib/products";

export function generateStaticParams() {
    return allProducts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = getProductById(id);
    return {
        title: product ? `${product.name} | Imaging Technology` : "Product not found",
        description: product?.application || undefined,
    };
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = getProductById(id);

    if (!product) notFound();

    const features = product.features ?? [];
    const application = product.application?.trim();

    return (
        <div>
            {/* Hero */}
            <section className="w-full bg-[var(--background-light)] py-16 md:py-24">
                <div className="w-full md:w-5/6 mx-auto px-4">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-1 text-[var(--main-color)] font-medium mb-10"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                        All products
                    </Link>

                    <p className="text-sm text-gray-500 -mt-6 mb-8">
                        {product.categoryName} / {product.subcategoryName}
                    </p>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image */}
                        <div className="bg-white rounded-[40px] border border-gray-200 shadow-sm p-8 md:p-12">
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={800}
                                height={800}
                                priority
                                className="w-full h-auto max-h-[480px] object-contain"
                            />
                        </div>

                        {/* Details */}
                        <div>
                            <span className="inline-block bg-[var(--main-color-light)] text-[var(--main-color)] px-4 py-2 rounded-full text-sm font-semibold">
                                {product.subcategoryName}
                            </span>

                            <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-6 leading-tight">
                                {product.name}
                            </h1>

                            {application && (
                                <p className="text-lg text-gray-600 leading-relaxed mb-8 border-l-4 border-[var(--main-color)] pl-5">
                                    {application}
                                </p>
                            )}

                            <Link
                                href="/contact-us#contact-form"
                                className="inline-flex items-center gap-2 bg-[var(--main-color)] text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition"
                            >
                                Request Consultation
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            {features.length > 0 && (
                <section className="w-full py-16 md:py-20">
                    <div className="w-full md:w-5/6 mx-auto px-4">
                        <div className="mb-10">
                            <h2 className="text-4xl font-bold">Key Features</h2>
                            <div className="w-16 h-1 bg-[var(--main-color)] rounded-full mt-4" />
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {features.map((feature, i) => (
                                <div
                                    key={`${i}-${feature}`}
                                    className="flex items-start gap-4 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-[var(--main-color)] transition"
                                >
                                    <div className="shrink-0 w-10 h-10 rounded-full bg-[var(--main-color-light)] flex items-center justify-center">
                                        <span className="material-symbols-outlined text-[var(--main-color)] text-xl">
                                            check
                                        </span>
                                    </div>

                                    <p className="font-medium pt-1.5">{feature}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="w-full pb-20">
                <div className="w-full md:w-5/6 mx-auto px-4">
                    <div className="bg-[var(--main-color)] rounded-[40px] text-center text-white p-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Interested in {product.name}?
                        </h2>

                        <p className="max-w-2xl mx-auto text-white/90 mb-8">
                            Talk to our team for pricing, installation and service support.
                        </p>

                        <Link
                            href="/contact-us#contact-form"
                            className="inline-block bg-white text-[var(--main-color)] px-8 py-4 rounded-xl font-bold"
                        >
                            Contact Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
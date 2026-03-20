import { servicesData } from "@/data/servicesData";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ServicePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const service = servicesData.find((s) => s.id === id);

  if (!service) return notFound();

  return (
    <div className="bg-white min-h-screen">

      {/* HERO */}
      <section className="py-16 px-6 text-center bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-semibold text-gray-900">
            {service.title}
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            {service.description}
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              href={`/contact?service=${service.id}`}
              className="px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-700 transition"
            >
              Get Started
            </Link>

            <Link
              href="/price"
              className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-20">
          {service.features.map((feature, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  isReversed ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-gray-600">
                    {feature.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-gray-600">
                    {feature.bullets.map((bullet, i) => (
                      <li key={i}>• {bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-6 flex gap-4 flex-wrap">
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="px-5 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition"
                    >
                      Contact Us
                    </Link>

                    <Link
                      href={`/pricing?service=${service.id}`}
                      className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
                    >
                      Pricing
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-16 text-center px-6">
        <h2 className="text-3xl font-semibold">
          Ready to get started?
        </h2>

        <p className="mt-4 text-gray-300">
          Contact us today and we’ll help you find the right solution.
        </p>

        <div className="mt-6">
          <Link
            href={`/contact?service=${service.id}`}
            className="inline-block px-6 py-3 bg-white text-gray-900 rounded-xl hover:bg-gray-200 transition"
          >
            Contact Now
          </Link>
        </div>
      </section>
    </div>
  );
}

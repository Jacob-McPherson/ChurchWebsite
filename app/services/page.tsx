import Link from "next/link";
import Image from "next/image";

// Centralized data file containing all services
import { servicesData } from "@/data/servicesData";

// Main Services page
export default function Services() {
  return (
    <section className="bg-primary py-12 md:py-20 flex items-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">

        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-black">
            Our Services
          </h1>

          <p className="mt-3 md:mt-4 text-base md:text-lg font-semibold text-gray-400">
            Explore what we can do for your business.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

          {servicesData.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group bg-white rounded-2xl p-5 md:p-8 shadow-lg 
                         transition-all duration-300 
                         hover:bg-gray-50 hover:shadow-2xl hover:-translate-y-2"
            >

              {/* Image */}
              <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                <Image
                  src="/image.jpg"
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="mt-2 md:mt-4 text-xl md:text-2xl font-semibold text-primary text-center">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-2 md:mt-4 text-sm md:text-base text-tertiary text-center">
                {service.description}
              </p>

              {/* CTA */}
              <div className="mt-4 md:mt-6 text-center text-sm font-medium text-brand-secondary opacity-100 md:opacity-0 md:group-hover:opacity-100 transition">
                Learn More →
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

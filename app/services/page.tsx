import Link from "next/link";

// Centralized data file containing all services
// Each service includes id, title, and description
import { servicesData } from "@/data/servicesData";


// Main Services page
// Displays a grid of all available services and links to their detail pages
export default function Services() {
  return (
    <section className="bg-primary py-12 md:py-20 flex items-center">

      {/* Page container - centers content and limits width */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">


        {/* ============================= */}
        {/* Page Header */}
        {/* ============================= */}
        {/* Title and short description introducing the services section */}
        <div className="text-center mb-10 md:mb-16">

          <h1 className="text-3xl md:text-4xl font-bold text-black">
            Our Services
          </h1>

          <p className="mt-3 md:mt-4 text-base md:text-lg font-semibold text-gray-400">
            Explore what we can do for your business.
          </p>

        </div>


        {/* ============================= */}
        {/* Services Grid */}
        {/* ============================= */}
        {/* Responsive grid layout for service cards */}
        {/* 1 column on mobile, 2 on small screens, 3 on large */}
        <div className="grid gap-5 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">


          {/* Loop through the servicesData array and create a card for each service */}
          {servicesData.map((service) => (

            <Link
              key={service.id}

              // Clicking a card navigates to the dynamic service page
              // Example: /services/helpdesk
              href={`/services/${service.id}`}

              // Card styling + hover animations
              className="group bg-white rounded-2xl p-5 md:p-8 shadow-lg 
                         transition-all duration-300 
                         hover:bg-blue-100 hover:shadow-2xl hover:-translate-y-2"
            >

              {/* Service Title */}
              <h3 className="mt-2 md:mt-4 text-xl md:text-2xl font-semibold text-primary text-center">
                {service.title}
              </h3>


              {/* Short description explaining the service */}
              <p className="mt-2 md:mt-4 text-sm md:text-base text-tertiary text-center">
                {service.description}
              </p>


              {/* Hidden on desktop until hover, but always visible on mobile */}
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
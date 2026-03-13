// Import the central services data source
// This contains all service definitions, features, images, and descriptions
import { servicesData } from "@/data/servicesData";

// Next.js components for navigation and optimized images
import Link from "next/link";
import Image from "next/image";


// Dynamic Service Page
// This page is used for routes like:
// /services/helpdesk
// /services/cybersecurity
export default async function ServicePage({
  params,
}: {
  params: { id: string };
}) {

  // Extract the dynamic id from the URL
  // Example: /services/helpdesk → id = "helpdesk"
  const { id } = await params;


  // Find the matching service from the servicesData array
  const service = servicesData.find((s) => s.id === id);


  // If no service exists for that id, show fallback
  if (!service) {
    return <div>Service not found</div>;
  }


  return (
    <div>

      {/* ========================= */}
      {/* Page Header */}
      {/* ========================= */}
      {/* Displays the service title and summary */}
      <div className="mx-auto max-w-3xl pt-10 md:pt-12 px-4 sm:px-6 text-center">

        <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-primary">
          {service.title}
        </h2>

        <p className="mt-3 md:mt-4 text-base md:text-lg text-tertiary">
          {service.description}
        </p>

      </div>


      {/* ========================= */}
      {/* Features Section */}
      {/* ========================= */}
      {/* Displays the service's main features */}
      <section className="bg-primary py-12 md:py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10 md:space-y-16 lg:space-y-24">


          {/* ====================================================== */}
          {/* Feature 1 */}
          {/* ====================================================== */}
          {/* Layout: Text Left | Image Right */}
          <div className="grid items-center gap-8 md:gap-12 lg:gap-16 lg:grid-cols-2">


            {/* Feature content */}
            <div className="flex flex-col justify-center bg-gray-200 rounded-2xl shadow-lg p-5 md:p-6 lg:bg-transparent lg:shadow-none lg:p-0">

              {/* Icon + Title */}
              <div className="flex flex-col items-center text-center">

                <Image
                  src={service.features[0].icon}
                  alt={`${service.features[0].title} icon`}
                  width={36}
                  height={36}
                />

                <h3 className="mt-4 md:mt-6 text-xl md:text-2xl font-semibold text-primary">
                  {service.features[0].title}
                </h3>

              </div>


              {/* Feature description */}
              <p className="mt-4 md:mt-6 text-sm md:text-lg text-tertiary">
                {service.features[0].description}
              </p>


              {/* Bullet points explaining the feature */}
              <ul className="mt-4 md:mt-6 space-y-2 md:space-y-3 text-sm md:text-base text-tertiary">
                {service.features[0].bullets.map((bullet, i) => (
                  <li key={i}>• {bullet}</li>
                ))}
              </ul>


              {/* Call-to-action buttons */}
              {/* These pass the service id to the contact or pricing pages */}
              <div className="mt-5 md:mt-6 flex justify-center gap-3 md:gap-6 flex-wrap">

                <Link
                  href={`/contact?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Learn More →
                </Link>

                <Link
                  href={`/pricing?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Check Price →
                </Link>

              </div>

            </div>


            {/* Feature preview image (desktop only) */}
            <div className="hidden lg:block rounded-2xl bg-white p-4 shadow-xl ring-1 ring-gray-200">

              <Image
                src={service.features[0].image}
                alt={`${service.features[0].title} preview`}
                width={800}
                height={600}
                className="w-full object-contain"
              />

            </div>

          </div>



          {/* ====================================================== */}
          {/* Feature 2 */}
          {/* ====================================================== */}
          {/* Layout reversed: Image Left | Text Right */}
          <div className="grid items-center gap-8 md:gap-12 lg:gap-16 lg:grid-cols-2">


            {/* Image (desktop) */}
            <div className="hidden lg:block lg:order-1 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-gray-200">

              <Image
                src={service.features[1].image}
                alt={`${service.features[1].title} preview`}
                width={800}
                height={600}
                className="w-full object-contain"
              />

            </div>


            {/* Feature content */}
            <div className="lg:order-2 flex flex-col justify-center bg-gray-200 rounded-2xl shadow-lg p-5 md:p-6 lg:bg-transparent lg:shadow-none lg:p-0">

              <div className="flex flex-col items-center text-center">

                <Image
                  src={service.features[1].icon}
                  alt={`${service.features[1].title} icon`}
                  width={36}
                  height={36}
                />

                <h3 className="mt-4 md:mt-6 text-xl md:text-2xl font-semibold text-primary">
                  {service.features[1].title}
                </h3>

              </div>

              <p className="mt-4 md:mt-6 text-sm md:text-lg text-tertiary">
                {service.features[1].description}
              </p>

              <ul className="mt-4 md:mt-6 space-y-2 md:space-y-3 text-sm md:text-base text-tertiary">
                {service.features[1].bullets.map((bullet, i) => (
                  <li key={i}>• {bullet}</li>
                ))}
              </ul>


              {/* CTA Buttons */}
              <div className="mt-5 md:mt-6 flex justify-center gap-3 md:gap-6 flex-wrap">

                <Link
                  href={`/contact?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Learn More →
                </Link>

                <Link
                  href={`/pricing?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Check Price →
                </Link>

              </div>

            </div>

          </div>



          {/* ====================================================== */}
          {/* Feature 3 */}
          {/* ====================================================== */}
          {/* Same layout pattern as feature 1 */}
          <div className="grid items-center gap-8 md:gap-12 lg:gap-16 lg:grid-cols-2">

            <div className="flex flex-col justify-center bg-gray-200 rounded-2xl shadow-lg p-5 md:p-6 lg:bg-transparent lg:shadow-none lg:p-0">

              <div className="flex flex-col items-center text-center">

                <Image
                  src={service.features[2].icon}
                  alt={`${service.features[2].title} icon`}
                  width={36}
                  height={36}
                />

                <h3 className="mt-4 md:mt-6 text-xl md:text-2xl font-semibold text-primary">
                  {service.features[2].title}
                </h3>

              </div>

              <p className="mt-4 md:mt-6 text-sm md:text-lg text-tertiary">
                {service.features[2].description}
              </p>

              <ul className="mt-4 md:mt-6 space-y-2 md:space-y-3 text-sm md:text-base text-tertiary">
                {service.features[2].bullets.map((bullet, i) => (
                  <li key={i}>• {bullet}</li>
                ))}
              </ul>

              <div className="mt-5 md:mt-6 flex justify-center gap-3 md:gap-6 flex-wrap">

                <Link
                  href={`/contact?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Learn More →
                </Link>

                <Link
                  href={`/pricing?service=${service.id}`}
                  className="px-5 py-2.5 bg-white text-blue-600 text-sm md:text-base font-medium rounded-xl shadow-md hover:bg-blue-100 hover:text-black transition-all duration-300"
                >
                  Check Price →
                </Link>

              </div>

            </div>


            {/* Image preview */}
            <div className="hidden lg:block rounded-2xl bg-white p-4 shadow-xl ring-1 ring-gray-200">

              <Image
                src={service.features[2].image}
                alt={`${service.features[2].title} preview`}
                width={800}
                height={600}
                className="w-full object-contain"
              />

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
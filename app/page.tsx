import Image from "next/image";

export default function HomePage() {
  return (
    <main className="bg-white text-black">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/icon.svg" alt="icon" width={28} height={28} />
            <span className="text-sm font-semibold uppercase tracking-wider">Welcome</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Build Something Amazing
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            This is a simple hero section for your homepage. You can introduce
            your business, product, or service here and guide visitors to learn
            more about what you offer.
          </p>

          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-xl">
              Get Started
            </button>
            <button className="border border-black px-6 py-3 rounded-xl">
              Learn More
            </button>
          </div>
        </div>

        <div className="relative w-full h-100 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/image.jpg"
            alt="hero image"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative w-full h-100 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/image.jpg"
              alt="about image"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/icon.svg" alt="icon" width={24} height={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 mb-6">
              This section gives visitors a quick introduction to your company
              or project. Talk about your mission, what you do, and why people
              should trust or work with you.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex gap-3">
                <Image src="/icon.svg" alt="icon" width={20} height={20} />
                <div>
                  <h3 className="font-semibold">Quality</h3>
                  <p className="text-sm text-gray-500">Top level service</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Image src="/icon.svg" alt="icon" width={20} height={20} />
                <div>
                  <h3 className="font-semibold">Experience</h3>
                  <p className="text-sm text-gray-500">Years of expertise</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Image src="/icon.svg" alt="icon" width={20} height={20} />
                <div>
                  <h3 className="font-semibold">Support</h3>
                  <p className="text-sm text-gray-500">Always available</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Image src="/icon.svg" alt="icon" width={20} height={20} />
                <div>
                  <h3 className="font-semibold">Growth</h3>
                  <p className="text-sm text-gray-500">Helping you scale</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { teamData } from "@/data/teamData";

export default function AboutPage() {
  return (
    <div className="bg-gray text-black">
      {/* ===================== */}
      {/* Hero Section */}
      {/* ===================== */}
      <section className="relative py-40 sm:py-36 md:py-50 flex flex-col items-center text-center px-6 shadow-xl z-10">
        <style>
          {`
      .animated-text {
        background: linear-gradient(
          90deg,
          #3b82f6,
          #60a5fa,
          #93c5fd,
          #60a5fa,
          #3b82f6
        );
        background-size: 300% auto;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: textGradient 6s linear infinite;
        display: inline-block;
      }

      @keyframes textGradient {
        0% { background-position: 0% center; }
        100% { background-position: 300% center; }
      }
    `}
        </style>

        <h1 className="animated-text text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
          We Build Amazing Experiences
        </h1>

        <p className="text-base md:text-lg text-tertiary max-w-2xl">
          Our mission is to help businesses grow through innovative design,
          development, and strategy.
        </p>
      </section>

      {/* ===================== */}
      {/* About the Company */}
      {/* ===================== */}
      <section className=" py-10 sm:py-6 md:py-10 relative z-0 bg-gray-100">
        <div className="mx-auto max-w-7xl bg-white rounded-3xl shadow-xl p-8 sm:p-12 lg:p-16 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4 text-primary">
              About Our Company
            </h2>

            <p className="text-tertiary mb-4">
              Founded in 2010, we have consistently delivered top-notch
              solutions for our clients. We value creativity, innovation, and
              integrity in everything we do.
            </p>

            <p className="text-tertiary">
              Our team of experts combines technical excellence with a deep
              understanding of business needs, ensuring every project exceeds
              expectations.
            </p>

            {/* Socials */}
            <div className="flex gap-4 mt-6">
              <Link
                href="https://www.linkedin.com/company/navita-managed-services"
                target="_blank"
              >
                <Image
                  src="/footer/linkedin.png"
                  alt="LinkedIn"
                  width={26}
                  height={26}
                  className="hover:opacity-70 transition"
                />
              </Link>

              <Link href="https://x.com/navitamsp" target="_blank">
                <Image
                  src="/footer/x.png"
                  alt="X"
                  width={26}
                  height={26}
                  className="hover:opacity-70 transition"
                />
              </Link>

              <Link
                href="https://www.facebook.com/NavitaGroup/"
                target="_blank"
              >
                <Image
                  src="/footer/facebook.png"
                  alt="Facebook"
                  width={26}
                  height={26}
                  className="hover:opacity-70 transition"
                />
              </Link>

              <Link href="https://www.tiktok.com/@navita.msp" target="_blank">
                <Image
                  src="/footer/tiktok.png"
                  alt="TikTok"
                  width={26}
                  height={26}
                  className="hover:opacity-70 transition"
                />
              </Link>
              <Link href="https://www.youtube.com" target="_blank">
                  <Image
                    src="/footer/youtube.png"
                    alt="TikTok"
                    width={26}
                    height={26}
                    className="hover:opacity-70 transition"
                  />
                </Link>
                <Link href="https://www.instagram.com" target="_blank">
                  <Image
                    src="/footer/instagram.png"
                    alt="TikTok"
                    width={26}
                    height={26}
                    className="hover:opacity-70 transition"
                  />
                </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative w-full aspect-16/10 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/image.jpg"
                alt="About our company"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== */}
      {/* Meet the Team */}
      {/* ===================== */}
      <section className="py-20 px-6 bg-secondary  bg-gray-100">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold text-center text-primary mb-14">
            Meet the Team
          </h2>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))] lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {teamData.map((member) => (
              <Link href={`/about/${member.id}`} key={member.id}>
                <div className="group flex flex-col items-center text-center bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 active:scale-95 p-3 sm:p-4 lg:p-5">
                  {/* Image */}
                  <div className="relative w-full aspect-4/5 sm:aspect-3/4 overflow-hidden rounded-xl mb-4">
                    <Image
                      src={member.monocrhome}
                      alt={`${member.name} monochrome`}
                      fill
                      className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />

                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>

                  {/* Name */}
                  <h3 className="text-base sm:text-lg font-semibold text-primary">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <p className="text-xs sm:text-sm text-tertiary mt-1">
                    {member.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== */}
      {/* Vision */}
      {/* ===================== */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold text-primary mb-6">
            Our Vision
          </h2>

          <p className="text-tertiary max-w-2xl mx-auto">
            To empower businesses to succeed in a digital-first world by
            combining creativity, strategy, and cutting-edge technology.
          </p>
        </div>
      </section>
    </div>
  );
}

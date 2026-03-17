import Image from "next/image";
import Link from "next/link";
import { servicesData } from "@/data/servicesData";

export const Footer = () => {
  return (
    <footer className="bg-gray-100 py-16 text-gray-700">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Section */}
        <div
          className="flex flex-col items-center text-center 
                        md:flex-row md:items-start md:text-left md:justify-between 
                        gap-16"
        >
          {/* Left: Logo + Description */}
          {/* Left: Logo + Description */}
          <div className="flex flex-col items-center md:items-start max-w-md space-y-4">
            <Image
              src="/company.png"
              alt="logo"
              width={140}
              height={40}
              className="h-10 w-auto"
              priority
            />

            <p className="text-sm leading-relaxed max-w-xs">
              this will be random text that says random thing the quick 
              fox jumped over the lazy dog.
            </p>

            {/* Stay Connected Row */}
            <div className="flex items-center gap-4 ml-4 mt-2">

              <div className="flex items-center gap-3">
                <Link href="https://www.linkedin.com" target="_blank">
                  <Image
                    src="/footer/linkedin.png"
                    alt="LinkedIn"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>

                <Link href="https://x.com" target="_blank">
                  <Image
                    src="/footer/x.png"
                    alt="X"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>

                <Link href="https://www.facebook.com" target="_blank">
                  <Image
                    src="/footer/facebook.png"
                    alt="Facebook"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>

                <Link href="https://www.tiktok.com" target="_blank">
                  <Image
                    src="/footer/tiktok.png"
                    alt="TikTok"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>
                <Link href="https://www.youtube.com" target="_blank">
                  <Image
                    src="/footer/youtube.png"
                    alt="TikTok"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>
                <Link href="https://www.instagram.com" target="_blank">
                  <Image
                    src="/footer/instagram.png"
                    alt="TikTok"
                    width={30}
                    height={30}
                    className="hover:opacity-70 transition"
                  />
                </Link>
              </div>
            </div>

            <div className="w-56 h-28 bg-white border border-gray-300 rounded-xl flex items-center justify-center relative overflow-hidden">
  <Image 
    src="/image.jpg"
    alt="random image"
    fill
    className="object-contain p-2"
  /> 
</div>
          </div>

          {/* -----------------------*/}
          {/* Middle: Links */}
          {/* -----------------------*/}

          <div className="grid grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h4 className="font-semibold text-sm text-black mb-4">Pages</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/">Overview</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            {/* Services (Dynamic) */}
            <div>
              <h4 className="font-semibold text-sm text-black mb-4">
                Services
              </h4>

              <ul className="space-y-3 text-sm">
                {servicesData.map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.id}`}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>


            <div>
              <h4 className="font-semibold text-sm text-black mb-4">
                Partners
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
                <li>
                  <Link href="#"target="_blank"rel="noopener noreferrer">sometbody</Link>
                </li>
              </ul>
            </div>
          </div>

          {/*--------------------- */}
          {/* Attributions Section  */}
          {/* -----------------------*/}

          {/* Right: Image Placeholder */}
          <div className="flex flex-col items-center md:items-start">
            <div>
              <h4 className="font-semibold text-sm text-black mb-4">
                Attributions
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="truncate">
                  <Link
                    href="https://unsplash.com/@tannerboriack"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Main Hero Image - unsplash(Tanner Boriack)
                  </Link>
                </li>
                <li className="truncate">
                  <Link
                    href="https://lucide.dev/"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    All Icons - Lucide
                  </Link>
                </li>
                <li className="truncate">
                  <Link
                    href="https://www.freepik.com/author/macrovector"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Services Page illustrations - Freepik(Macrovector)
                  </Link>
                </li>
                <li className="truncate">
                  <Link
                    href="https://uxwing.com/"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Social Media Icons - Uxwing
                  </Link>
                </li>
                <li className="truncate">
                  <Link
                    href="https://www.freepik.com/author/vectorjuice"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Blog Page illustrations - Freepik(vectorjuice)
                  </Link>
                </li>
                <li className="truncate">
                  <Link
                    href="https://monochrome.imageonline.co/index.php"
                    className="whitespace-nowrap hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Monochrome Images - ImageOnline.co
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="border-t border-gray-300 mt-10 pt-8 
                flex flex-row justify-between items-center 
                text-sm"
        >
          <p>© Copyright 2026 CHANGE ME</p>

          <div className="flex gap-6">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            
          </div>
        </div>
      </div>
    </footer>
  );
};

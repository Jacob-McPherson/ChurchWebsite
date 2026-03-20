import NavbarStructure from "./NavbarStructure";
import { servicesData } from "@/data/servicesData";

export const NavbarItems = () => (
  <NavbarStructure
    items={[
      { label: "Home", href: "/" },

      {
        label: "Services",
        href: "/services",
        children: servicesData.map((service) => ({
          label: service.title,
          href: `/services/${service.id}`,
        })),
      },

      { label: "About", href: "/about" },
      { label: "Price", href: "/price" },
      { label: "Blogs", href: "/blogs" },
      { label: "Contact Us", href: "/contact" },
    ]}
  />
);
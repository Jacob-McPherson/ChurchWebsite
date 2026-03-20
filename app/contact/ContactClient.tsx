'use client';

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { servicesData } from "@/data/servicesData";

const contactInfo = [
  {
    title: "Sales",
    email: "sale@CHANGEME.com",
    phone: "(123) 123-1234",
    address: ["STREET", "TOWN, STATE ZIP"],
  },
  {
    title: "Support",
    email: "support@CHANGEME.com",
    phone: "(123) 123-1234",
    address: ["STREET", "TOWN, STATE ZIP"],
  },
];

export default function Contact() {
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get("service");

  const services = servicesData;

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (serviceFromUrl) {
      const exists = services.some((s) => s.id === serviceFromUrl);
      if (exists) return [serviceFromUrl];
    }
    return [];
  });

  const nameRegex = /^[A-Za-z]+$/;
  const companyRegex = /^[A-Za-z0-9\s]+$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const messageRegex = /^[A-Za-z0-9\s.?,'-]*$/;

  const validServiceIds = services.map((s) => s.id);
  const areServicesValid = selectedServices.every((service) =>
    validServiceIds.includes(service)
  );

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "").slice(0, 10);
    const parts = [];
    if (numbers.length > 0) parts.push(numbers.slice(0, 3));
    if (numbers.length > 3) parts.push(numbers.slice(3, 6));
    if (numbers.length > 6) parts.push(numbers.slice(6, 10));
    return parts.join("-");
  };

  const isValid =
    nameRegex.test(form.firstName) &&
    nameRegex.test(form.lastName) &&
    companyRegex.test(form.company) &&
    form.phone.replace(/\D/g, "").length === 10 &&
    emailRegex.test(form.email) &&
    messageRegex.test(form.message) &&
    areServicesValid;

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValid) {
      alert("Please fill out the form correctly");
      return;
    }

    const { error } = await supabase.from("potential_clients").insert([
      {
        first_name: form.firstName,
        last_name: form.lastName,
        company: form.company,
        phone: form.phone,
        email: form.email,
        services: selectedServices,
        message: form.message,
      },
    ]);

    if (error) {
      console.error(error);
      alert("Error submitting form");
      return;
    }

    alert("Form submitted successfully!");

    setForm({
      firstName: "",
      lastName: "",
      company: "",
      phone: "",
      email: "",
      message: "",
    });

    setSelectedServices([]);
  };

  return (
    <div>
      <div className="min-h-[85vh] bg-gray-100 px-4 py-6 md:p-6">
        {/* Contact Info - Single Column */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h3 className="text-xl font-semibold mb-6 text-center">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <div key={i} className="border rounded-xl p-4">
                  <h4 className="font-semibold text-lg mb-3">
                    {item.title}
                  </h4>

                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="font-medium text-gray-800">Email: </span>
                      {item.email}
                    </p>
                    <p>
                      <span className="font-medium text-gray-800">Phone: </span>
                      {item.phone}
                    </p>
                    <p>
                      <span className="font-medium text-gray-800">Address: </span>
                      {item.address.join(", ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Redesigned Form */}
        <div className="w-full max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Get In Touch
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Row */}
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                value={form.firstName}
                onChange={(e) => {
                  if (/^[A-Za-z]*$/.test(e.target.value))
                    setForm({ ...form, firstName: e.target.value });
                }}
                className="w-full border-b p-2 focus:outline-none"
                required
              />

              <input
                type="text"
                placeholder="Last Name *"
                value={form.lastName}
                onChange={(e) => {
                  if (/^[A-Za-z]*$/.test(e.target.value))
                    setForm({ ...form, lastName: e.target.value });
                }}
                className="w-full border-b p-2 focus:outline-none"
                required
              />
            </div>

            {/* Company */}
            <input
              type="text"
              placeholder="Company *"
              value={form.company}
              onChange={(e) => {
                if (/^[A-Za-z0-9\s]*$/.test(e.target.value))
                  setForm({ ...form, company: e.target.value });
              }}
              className="w-full border-b p-2 focus:outline-none"
            />

            {/* Contact Row */}
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: formatPhone(e.target.value) })
                }
                className="w-full border-b p-2 focus:outline-none"
              />

              <input
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border-b p-2 focus:outline-none"
              />
            </div>

            {/* Services Pills */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Services
              </label>

              <div className="flex flex-wrap gap-2">
                {services.map((service) => {
                  const isSelected = selectedServices.includes(service.id);

                  return (
                    <button
                      type="button"
                      key={service.id}
                      onClick={() => {
                        setSelectedServices((prev) =>
                          prev.includes(service.id)
                            ? prev.filter((s) => s !== service.id)
                            : [...prev, service.id]
                        );
                      }}
                      className={`px-3 py-1 rounded-full text-sm border transition ${
                        isSelected
                          ? "bg-gray-600 text-white border-gray-600"
                          : "hover:border-gray-500"
                      }`}
                    >
                      {service.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message */}
            <textarea
              rows={5}
              placeholder="Your message..."
              value={form.message}
              onChange={(e) => {
                if (messageRegex.test(e.target.value)) {
                  setForm({ ...form, message: e.target.value });
                }
              }}
              className="w-full border rounded-xl p-3 focus:outline-none"
            />

            <button
              type="submit"
              disabled={!isValid}
              className={`w-full py-3 rounded-xl transition ${
                isValid
                  ? "bg-gray-600 text-white hover:bg-gray-500"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="max-w-5xl mx-auto mt-10 mb-10 md:mb-12 px-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <iframe
            src="GO TO GOOGLE MY MAPS MAKE A MAP AND PASTE THE IFRAME HERE"
            width="100%"
            height="420"
            style={{ border: 0 }}
            loading="lazy"
            title="Google Maps"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

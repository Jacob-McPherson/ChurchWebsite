'use client';

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { servicesData } from "@/data/servicesData";

const contactInfo = {
  emails: [
    { label: "Sales", value: "sale@CHANGEME.com" },
    { label: "Support", value: "support@CHANGEME.com" },
  ],
  phones: [
    { label: "Sales", value: "(123) 123-1234" },
    { label: "Support", value: "(123) 123-1234" },
  ],
  addresses: [
    {
      label: "Main Office",
      lines: ["STREET", "TOWN, STATE ZIP"],
    },
    {
      label: "Operations",
      lines: ["STREET", "TOWN, STATE ZIP"],
    },
  ],
};

export default function Contact() {
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get("service");

  const services = servicesData;

  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (serviceFromUrl) {
      const exists = services.some((s) => s.id === serviceFromUrl);
      if (exists) {
        setSelectedServices([serviceFromUrl]);
      }
    }
  }, [serviceFromUrl, services]);

  const nameRegex = /^[A-Za-z]+$/;
  const companyRegex = /^[A-Za-z0-9\s]+$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9._%+-]+\.[a-zA-Z0-9._%+-]+$/;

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
    emailRegex.test(form.email);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { error } = await supabase
      .from("potential_clients")
      .insert([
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

        {/* Contact Info */}
        <div className="max-w-5xl mx-auto mb-6 md:mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-semibold mb-5 md:mb-6 text-center">
              Contact Information
            </h3>

            <div className="grid gap-6 md:gap-8 md:grid-cols-[1fr_1fr_2fr]">

              {/* Emails */}
              <div>
                <h4 className="font-semibold mb-2 md:mb-3">Email</h4>
                <div className="space-y-2">
                  {contactInfo.emails.map((item, i) => (
                    <div key={i} className="grid grid-cols-[90px_1fr] md:grid-cols-[120px_1fr] border-b pb-1 text-sm">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-gray-600 break-words">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phones */}
              <div>
                <h4 className="font-semibold mb-2 md:mb-3">Phone</h4>
                <div className="space-y-2">
                  {contactInfo.phones.map((item, i) => (
                    <div key={i} className="grid grid-cols-[90px_1fr] md:grid-cols-[120px_1fr] border-b pb-1 text-sm">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-gray-600 whitespace-nowrap">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Addresses */}
              <div>
                <h4 className="font-semibold mb-2 md:mb-3">Address</h4>
                <div className="space-y-2">
                  {contactInfo.addresses.map((item, i) => (
                    <div key={i} className="grid grid-cols-[90px_1fr] md:grid-cols-[120px_1fr] border-b pb-1 text-sm">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-gray-600">{item.lines.join(", ")}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-semibold mb-5 md:mb-6 text-center">
            Contact Us
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">

            {/* Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              <input
                type="text"
                placeholder="First Name *"
                value={form.firstName}
                onChange={(e) => {
                  if (/^[A-Za-z]*$/.test(e.target.value))
                    setForm({ ...form, firstName: e.target.value });
                }}
                className="w-full border rounded-lg p-2 text-sm md:text-base"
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
                className="w-full border rounded-lg p-2 text-sm md:text-base"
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
              className="w-full border rounded-lg p-2 text-sm md:text-base"
            />

            {/* Phone + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: formatPhone(e.target.value) })
                  }
                  className="w-full border rounded-lg p-2 text-sm md:text-base"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Must be 10 digits (XXX-XXX-XXXX)
                </p>
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email *"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full border rounded-lg p-2 text-sm md:text-base"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Must be a valid Email address (xxx@xxx.xxx)
                </p>
              </div>

            </div>

            {/* Services */}
            <div>
              <label className="block text-sm font-medium mb-2 md:mb-3">
                Services Interested In
              </label>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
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
                      className={`border rounded-xl p-2.5 text-xs md:text-sm transition ${
                        isSelected
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white hover:border-blue-500"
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
              rows={4}
              placeholder="Message"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full border rounded-lg p-2 text-sm md:text-base"
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={!isValid}
              className={`w-full py-2.5 rounded-lg transition ${
                isValid
                  ? "bg-blue-600 text-white hover:bg-blue-500"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Submit
            </button>

          </form>
        </div>
      </div>

      {/* Map */}
      <div className="max-w-5xl mx-auto mt-7 mb-10 md:mb-12 px-4">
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
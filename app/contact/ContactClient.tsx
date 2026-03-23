'use client';

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { servicesData } from "@/data/servicesData";

const contactInfo = [
  {
    title: "Sales",
    email: "sales@CHANGEME.com",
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

  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (!serviceFromUrl) return [];
    return servicesData.some((s) => s.id === serviceFromUrl)
      ? [serviceFromUrl]
      : [];
  });

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
    website: "", // honeypot
  });

  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "").slice(0, 10);
    const parts: string[] = [];
    if (numbers.length > 0) parts.push(numbers.slice(0, 3));
    if (numbers.length > 3) parts.push(numbers.slice(3, 6));
    if (numbers.length > 6) parts.push(numbers.slice(6, 10));
    return parts.join("-");
  };

  const isValid =
    /^[A-Za-z]+$/.test(form.first_name) &&
    /^[A-Za-z]+$/.test(form.last_name) &&
    /^[A-Za-z0-9\s]+$/.test(form.company) &&
    form.phone.replace(/\D/g, "").length === 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    selectedServices.length > 0 &&
    !!recaptchaToken;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || !recaptchaToken) return;

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          services: selectedServices,
          recaptchaToken,
        }),
      });

      const data = await res.json();

      if (data.error) {
        alert(data.error);
        return;
      }

      alert("Form submitted successfully!");

      setForm({
        first_name: "",
        last_name: "",
        company: "",
        phone: "",
        email: "",
        message: "",
        website: "",
      });

      setSelectedServices([]);
      setRecaptchaToken(null);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

return (
  <div>
    <div className="min-h-[85vh] bg-gray-100 px-4 py-6 md:p-6">
      {/* Contact Info */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h3 className="text-xl font-semibold mb-6 text-center">
            Contact Information
          </h3>

          <div className="space-y-6">
            {contactInfo.map((item, i) => (
              <div key={i} className="border rounded-xl p-4">
                <h4 className="font-semibold text-lg mb-3">{item.title}</h4>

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

      {/* Form */}
      <div className="w-full max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Get In Touch
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot (hidden) */}
          <input
            type="text"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="hidden"
            autoComplete="off"
          />

          {/* Name */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="First Name *"
              value={form.first_name}
              onChange={(e) =>
                /^[A-Za-z]*$/.test(e.target.value) &&
                setForm({ ...form, first_name: e.target.value })
              }
              className="border-b p-2"
            />

            <input
              placeholder="Last Name *"
              value={form.last_name}
              onChange={(e) =>
                /^[A-Za-z]*$/.test(e.target.value) &&
                setForm({ ...form, last_name: e.target.value })
              }
              className="border-b p-2"
            />
          </div>

          {/* Company */}
          <input
            placeholder="Company *"
            value={form.company}
            onChange={(e) =>
              /^[A-Za-z0-9\s]*$/.test(e.target.value) &&
              setForm({ ...form, company: e.target.value })
            }
            className="border-b p-2 w-full"
          />

          {/* Phone + Email */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: formatPhone(e.target.value) })
              }
              className="border-b p-2"
            />

            <input
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border-b p-2"
            />
          </div>

          {/* Services */}
          <div className="flex flex-wrap gap-2">
            {servicesData.map((service) => {
              const isSelected = selectedServices.includes(service.id);

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() =>
                    setSelectedServices((prev) =>
                      prev.includes(service.id)
                        ? prev.filter((s) => s !== service.id)
                        : [...prev, service.id],
                    )
                  }
                  className={`px-3 py-1 rounded-full text-sm border ${
                    isSelected ? "bg-gray-600 text-white border-gray-600" : ""
                  }`}
                >
                  {service.title}
                </button>
              );
            })}
          </div>

          {/* Message */}
          <textarea
            rows={5}
            placeholder="Your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="border rounded-xl p-3 w-full"
          />

          {/* reCAPTCHA */}
          <div className="flex justify-center">
            <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
                onChange={(token) => setRecaptchaToken(token)}
               />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-3 rounded-xl ${
              isValid && !loading
                ? "bg-gray-600 text-white"
                : "bg-gray-300 text-gray-500"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
    <div className="max-w-5xl mx-auto mt-7 mb-10 px-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <iframe
          src="https://www.google.com/maps/d/embed?mid=1hv2vc-craoJ6-c1TfraIREtJ1mQAfJk&ehbc=2E312F&noprof=1"
          width="100%"
          height="420"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>
    </div>
  </div>
);

}
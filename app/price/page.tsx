"use client";

import { useState, useEffect } from "react";
import { servicesData } from "@/data/servicesData";

const coreServices = servicesData.filter(
  (service) => service.serviceType === "core"
);

const flatServices = servicesData.filter(
  (service) => service.serviceType === "flat"
);

const softwareServices = servicesData.filter(
  (service) => service.serviceType === "software"
);

export default function PricingPage() {
  const [employees, setEmployees] = useState(25);
  const [coreSelected, setCoreSelected] = useState<string[]>([]);
  const [flatCount, setFlatCount] = useState(1);
  const [softwareSelected, setSoftwareSelected] = useState<string[]>([]);

  const toggleCore = (id: string) => {
    setCoreSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleSoftware = (id: string) => {
    setSoftwareSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const coreTotal =
    coreServices
      .filter((s) => coreSelected.includes(s.id))
      .reduce((sum, s) => sum + s.price, 0) * employees;

  const flatService = flatServices[0];
  const flatTotal = flatCount * (flatService?.price ?? 0);

  const softwareTotal = softwareServices
    .filter((s) => softwareSelected.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  const grandTotal = coreTotal + flatTotal + softwareTotal;

  return (
    <section className="min-h-screen bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-semibold text-gray-900 mb-10">
          Pricing Calculator
        </h1>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm space-y-10">

          {/* CORE */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Core Services
            </h2>

            <div className="mt-4">
              <label className="text-sm text-gray-500">Employees</label>
              <div className="flex items-center gap-4 mt-2">
                <input
                  type="range"
                  min={5}
                  max={500}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full accent-gray-800"
                />
                <span className="w-12 text-right font-semibold text-gray-800">
                  {employees}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {coreServices.map((service) => {
                const selected = coreSelected.includes(service.id);

                return (
                  <button
                    key={service.id}
                    onClick={() => toggleCore(service.id)}
                    className={`w-full rounded-lg border p-4 text-left flex justify-between transition ${
                      selected
                        ? "border-gray-900 bg-gray-100"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-gray-800">{service.title}</span>
                    <span className="text-sm text-gray-500">
                      ${service.price}/user
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FLAT */}
          {flatService && (
            <div className="border-t pt-8">
              <h2 className="text-lg font-semibold text-gray-900">
                {flatService.title}
              </h2>

              <div className="mt-4">
                <label className="text-sm text-gray-500">Quantity</label>
                <div className="flex items-center gap-4 mt-2">
                  <input
                    type="range"
                    min={0}
                    max={15}
                    value={flatCount}
                    onChange={(e) => setFlatCount(Number(e.target.value))}
                    className="w-full accent-gray-800"
                  />
                  <span className="w-10 text-right font-semibold text-gray-800">
                    {flatCount}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  ${flatService.price} per unit
                </p>
              </div>
            </div>
          )}

          {/* SOFTWARE */}
          <div className="border-t pt-8">
            <h2 className="text-lg font-semibold text-gray-900">
              Additional Services
            </h2>

            <div className="mt-6 space-y-3">
              {softwareServices.map((service) => {
                const selected = softwareSelected.includes(service.id);

                return (
                  <button
                    key={service.id}
                    onClick={() => toggleSoftware(service.id)}
                    className={`w-full rounded-lg border p-4 text-left flex justify-between transition ${
                      selected
                        ? "border-gray-900 bg-gray-100"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-gray-800">{service.title}</span>
                    <span className="text-gray-600">
                      ${service.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TOTAL */}
          <div className="border-t pt-8 flex justify-between items-center">
            <span className="text-lg text-gray-500">
              Estimated Monthly Total
            </span>

            <span className="text-3xl font-semibold text-gray-900">
              ${grandTotal.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
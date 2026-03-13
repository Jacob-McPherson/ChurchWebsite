"use client";

import { useState, useEffect } from "react";
import { servicesData } from "@/data/servicesData";

/* ======================
   Filter services by type
====================== */

const coreServices = servicesData.filter(
  (service) => service.serviceType === "core"
);

const flatServices = servicesData.filter(
  (service) => service.serviceType === "flat"
);

const softwareServices = servicesData.filter(
  (service) => service.serviceType === "software"
);

/* ======================
   Shared Props
====================== */

interface CalculatorProps {
  onChange: (total: number) => void;
}

/* ========================================================
   EmployeeCount (Core Services)
======================================================== */

function EmployeeCount({ onChange }: CalculatorProps) {
  const [employees, setEmployees] = useState(25);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const totalPerUser = coreServices
    .filter((s) => selectedServices.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  const subtotal = totalPerUser * employees;

  useEffect(() => {
    onChange(subtotal);
  }, [subtotal, onChange]);

  return (
    <div className="rounded-2xl border p-8">
      <h2 className="text-xl font-semibold">Core Services</h2>

      <div className="mt-6">
        <label className="text-sm text-gray-600">Employees</label>

        <div className="flex items-center gap-4 mt-3">
          <input
            type="range"
            min={5}
            max={500}
            value={employees}
            onChange={(e) => setEmployees(Number(e.target.value))}
            className="w-full accent-blue-600"
          />

          <span className="w-12 text-right font-semibold">{employees}</span>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {coreServices.map((service) => {
          const selected = selectedServices.includes(service.id);

          return (
            <button
              key={service.id}
              onClick={() => toggleService(service.id)}
              className={`rounded-xl border p-4 text-left transition ${
                selected ? "border-blue-600 bg-blue-50" : "border-gray-200"
              }`}
            >
              <div className="flex justify-between">
                <span>{service.title}</span>
                <span className="text-sm text-gray-500">
                  ${service.price}/user
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-right font-semibold text-gray-700">
        Subtotal: ${subtotal.toLocaleString()}
      </div>
    </div>
  );
}

/* ========================================================
   Flat Services (Slider)
======================================================== */

function FlatServices({ onChange }: CalculatorProps) {
  const service = flatServices[0]; // assuming one flat slider service
  const [count, setCount] = useState(1);

  const subtotal = count * (service?.price ?? 0);

  useEffect(() => {
    onChange(subtotal);
  }, [subtotal, onChange]);

  if (!service) return null;

  return (
    <div className="rounded-2xl border p-8 mt-12">
      <h2 className="text-xl font-semibold">{service.title}</h2>

      <div className="mt-6">
        <label className="text-sm text-gray-600">Quantity</label>

        <div className="flex items-center gap-4 mt-3">
          <input
            type="range"
            min={0}
            max={15}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full accent-blue-600"
          />

          <span className="w-8 text-right font-semibold">{count}</span>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          ${service.price} per unit
        </p>

        <div className="mt-4 text-right font-semibold text-gray-700">
          Subtotal: ${subtotal.toLocaleString()}
        </div>
      </div>
    </div>
  );
}

/* ========================================================
   Software Services
======================================================== */

function Software({ onChange }: CalculatorProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const subtotal = softwareServices
    .filter((s) => selected.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  useEffect(() => {
    onChange(subtotal);
  }, [subtotal, onChange]);

  return (
    <div className="rounded-2xl border p-8 mt-12">
      <h2 className="text-xl font-semibold">Additional Services</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {softwareServices.map((option) => {
          const active = selected.includes(option.id);

          return (
            <button
              key={option.id}
              onClick={() => toggle(option.id)}
              className={`rounded-xl border p-4 text-left transition ${
                active ? "border-blue-600 bg-blue-50" : "border-gray-200"
              }`}
            >
              <div className="flex justify-between">
                <span>{option.title}</span>
                <span>${option.price}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-right font-semibold text-gray-700">
        Subtotal: ${subtotal.toLocaleString()}
      </div>
    </div>
  );
}

/* ========================================================
   Main Pricing Page
======================================================== */

export default function PricingPage() {
  const [employeeTotal, setEmployeeTotal] = useState(0);
  const [flatTotal, setFlatTotal] = useState(0);
  const [softwareTotal, setSoftwareTotal] = useState(0);

  const grandTotal = employeeTotal + flatTotal + softwareTotal;

  return (
    <section className="min-h-screen bg-white py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="text-4xl font-semibold pb-3">
          Pricing Calculator
        </h1>

        <EmployeeCount onChange={setEmployeeTotal} />
        <FlatServices onChange={setFlatTotal} />
        <Software onChange={setSoftwareTotal} />

        <div className="mt-16 border-t pt-10 flex justify-between items-center">
          <span className="text-lg text-gray-600">
            Estimated Monthly Total
          </span>

          <span className="text-3xl font-semibold">
            ${grandTotal.toLocaleString()}
          </span>
        </div>
      </div>
    </section>
  );
}
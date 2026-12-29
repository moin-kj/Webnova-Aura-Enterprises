"use client";

import { useState } from "react";
import { FiEdit2, FiEye, FiEyeOff, FiPlus, FiTrash2 } from "react-icons/fi";

export default function ServicesPage() {
  const [services, setServices] = useState([
    { name: "Business Websites", active: true },
    { name: "E-commerce Setup", active: true },
    { name: "Landing Pages", active: true },
    { name: "Redesign & Maintenance", active: true },
  ]);

  return (
    <div>
      <div className="flex items-end justify-between">
        <div><p className="text-[13px] font-medium text-[#20B15A]">Website catalog</p><h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Services</h2></div>
        <button className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"><FiPlus /><span className="hidden sm:inline">Add Service</span></button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <article key={service.name} className="rounded-2xl border border-black/[0.05] bg-white p-5">
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC] text-[17px] font-bold">0{index + 1}</span>
              <button onClick={() => setServices((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, active: !item.active } : item))} className="text-black/45" aria-label="Toggle service">
                {service.active ? <FiEye /> : <FiEyeOff />}
              </button>
            </div>
            <h3 className="mt-5 font-bold">{service.name}</h3>
            <p className="mt-2 min-h-[42px] text-[13px] leading-6 text-black/50">Manage this service description and deliverables.</p>
            <div className="mt-5 flex gap-2">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold"><FiEdit2 /> Edit</button>
              <button onClick={() => setServices((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-red-500"><FiTrash2 /></button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

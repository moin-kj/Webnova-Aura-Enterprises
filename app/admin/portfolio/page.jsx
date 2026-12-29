"use client";

import { useState } from "react";
import { FiEdit2, FiEye, FiEyeOff, FiPlus, FiTrash2 } from "react-icons/fi";

export default function PortfolioAdminPage() {
  const [projects, setProjects] = useState([
    "Fictional Marketing Agency",
    "Concept Mobile App",
    "Demo E-commerce Store",
  ]);

  return (
    <div>
      <div className="flex items-end justify-between">
        <div><p className="text-[13px] font-medium text-[#20B15A]">Demo concepts</p><h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Portfolio</h2></div>
        <button className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"><FiPlus /><span className="hidden sm:inline">Add Project</span></button>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project} className="overflow-hidden rounded-2xl border border-black/[0.05] bg-white">
            <div className="h-[180px] bg-gradient-to-br from-[#D7F5DC] to-[#BCE8C8]" />
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase text-[#20B15A]">Demo Concept — Not a Client Project</p>
              <h3 className="mt-2 font-bold">{project}</h3>
              <div className="mt-5 flex items-center gap-2">
                <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold"><FiEdit2 /> Edit</button>
                <button className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-black/45"><FiEye /></button>
                <button onClick={() => setProjects((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-red-500"><FiTrash2 /></button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

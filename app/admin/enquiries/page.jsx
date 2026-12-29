"use client";

import { useState } from "react";
import { FiSearch, FiTrash2 } from "react-icons/fi";

const initialRows = [
  { id: 1, name: "Sarah Ahmed", email: "sarah@example.com", subject: "Business Website", status: "New", date: "Dec 29, 2026" },
  { id: 2, name: "Ali Khan", email: "ali@example.com", subject: "E-commerce Store", status: "In Progress", date: "Dec 28, 2026" },
  { id: 3, name: "Noor Malik", email: "noor@example.com", subject: "Website Redesign", status: "Closed", date: "Dec 27, 2026" },
];

export default function EnquiriesPage() {
  const [rows, setRows] = useState(initialRows);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">Contact submissions</p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Enquiries</h2>
        </div>
        <label className="flex h-[48px] items-center gap-2 rounded-xl border border-black/10 bg-white px-4">
          <FiSearch className="text-black/40" />
          <input className="w-full outline-none sm:w-[220px]" placeholder="Search enquiries" />
        </label>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-black/[0.05] bg-white">
        <table className="w-full min-w-[760px] text-left">
          <thead className="border-b border-black/[0.06] text-[12px] uppercase text-black/45">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Subject</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-black/[0.05] text-[14px] last:border-0">
                <td className="px-5 py-4">
                  <p className="font-semibold">{row.name}</p>
                  <p className="text-[12px] text-black/45">{row.email}</p>
                </td>
                <td className="px-5 py-4">{row.subject}</td>
                <td className="px-5 py-4">
                  <select
                    value={row.status}
                    onChange={(event) => setRows((current) => current.map((item) => item.id === row.id ? { ...item, status: event.target.value } : item))}
                    className="rounded-lg border border-black/10 bg-[#F8FFF9] px-3 py-2 outline-none"
                  >
                    <option>New</option>
                    <option>In Progress</option>
                    <option>Closed</option>
                  </select>
                </td>
                <td className="px-5 py-4 text-black/55">{row.date}</td>
                <td className="px-5 py-4">
                  <button type="button" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))} className="grid h-9 w-9 place-items-center rounded-lg text-black/40 hover:bg-red-50 hover:text-red-600" aria-label="Delete enquiry">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

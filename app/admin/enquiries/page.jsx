"use client";

import { useEffect, useState } from "react";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";

export default function EnquiriesPage() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEnquiries = async () => {
      setLoading(true);
      const { data, error: loadError } = await supabase
        .from("enquiries")
        .select("id,name,email,phone,message,status,created_at")
        .order("created_at", { ascending: false });

      setRows(data || []);
      setError(loadError?.message || "");
      setLoading(false);
    };

    loadEnquiries();
  }, []);

  const updateStatus = async (id, status) => {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status } : row))
    );

    const { error: updateError } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (updateError) setError(updateError.message);
  };

  const deleteEnquiry = async (id) => {
    const { error: deleteError } = await supabase
      .from("enquiries")
      .delete()
      .eq("id", id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    setRows((current) => current.filter((row) => row.id !== id));
  };

  const filteredRows = rows.filter((row) =>
    `${row.name} ${row.email} ${row.phone || ""} ${row.message}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">
            Contact submissions
          </p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">
            Enquiries
          </h2>
        </div>
        <label className="flex h-[48px] items-center gap-2 rounded-xl border border-black/10 bg-white px-4">
          <FiSearch className="text-black/40" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full outline-none sm:w-[220px]"
            placeholder="Search enquiries"
          />
        </label>
      </div>

      {error && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-black/[0.05] bg-white">
        <table className="w-full min-w-[760px] text-left">
          <thead className="border-b border-black/[0.06] text-[12px] uppercase text-black/45">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Message</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-[13px] text-black/45">
                  Loading enquiries...
                </td>
              </tr>
            ) : filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-[13px] text-black/45">
                  No enquiries found.
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-black/[0.05] text-[14px] last:border-0"
                >
                  <td className="px-5 py-4 align-top">
                    <p className="font-semibold">{row.name}</p>
                    <p className="mt-1 text-[12px] text-black/45">{row.email}</p>
                    {row.phone && (
                      <p className="mt-1 text-[12px] text-black/45">{row.phone}</p>
                    )}
                  </td>
                  <td className="max-w-[300px] px-5 py-4 align-top">
                    <p className="line-clamp-3 text-[13px] leading-6 text-black/65">
                      {row.message}
                    </p>
                  </td>
                  <td className="px-5 py-4 align-top">
                    <select
                      value={row.status}
                      onChange={(event) => updateStatus(row.id, event.target.value)}
                      className="rounded-lg border border-black/10 bg-[#F8FFF9] px-3 py-2 outline-none"
                    >
                      <option>New</option>
                      <option>In Progress</option>
                      <option>Closed</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 align-top text-[12px] text-black/55">
                    {new Date(row.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(row.id)}
                      className="grid h-9 w-9 place-items-center rounded-lg text-black/40 hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete enquiry"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

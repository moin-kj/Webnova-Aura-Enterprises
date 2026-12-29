"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiEye, FiEyeOff, FiPlus, FiTrash2 } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";

const emptyService = {
  title: "",
  description: "",
  icon: "globe",
  active: true,
  sort_order: 0,
};

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyService);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const loadServices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });
    setServices(data || []);
    if (error) setStatus(error.message);
    setLoading(false);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...emptyService,
      sort_order: services.length + 1,
    });
    setShowForm(true);
  };

  const openEdit = (service) => {
    setEditingId(service.id);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
      active: service.active,
      sort_order: service.sort_order,
    });
    setShowForm(true);
  };

  const saveService = async (event) => {
    event.preventDefault();
    setStatus("");

    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      sort_order: Number(form.sort_order) || 0,
    };

    const { error } = editingId
      ? await supabase.from("services").update(payload).eq("id", editingId)
      : await supabase.from("services").insert(payload);

    if (error) {
      setStatus(error.message);
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setStatus("Service saved successfully.");
    await loadServices();
  };

  const toggleVisibility = async (service) => {
    const { error } = await supabase
      .from("services")
      .update({ active: !service.active })
      .eq("id", service.id);

    if (error) {
      setStatus(error.message);
      return;
    }
    await loadServices();
  };

  const deleteService = async (id) => {
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) {
      setStatus(error.message);
      return;
    }
    await loadServices();
  };

  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">Website catalog</p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Services</h2>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"
        >
          <FiPlus /><span className="hidden sm:inline">Add Service</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={saveService}
          className="mt-6 grid gap-4 rounded-2xl border border-black/[0.05] bg-white p-5 sm:grid-cols-2"
        >
          <label className="text-[13px] font-semibold">
            Service title
            <input
              required
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="text-[13px] font-semibold">
            Icon
            <select
              value={form.icon}
              onChange={(event) => setForm({ ...form, icon: event.target.value })}
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            >
              <option value="globe">Globe</option>
              <option value="cart">Shopping Cart</option>
              <option value="tool">Tools</option>
              <option value="chart">Chart</option>
            </select>
          </label>
          <label className="text-[13px] font-semibold sm:col-span-2">
            Description
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
              className="mt-2 w-full resize-y rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="text-[13px] font-semibold">
            Sort order
            <input
              type="number"
              value={form.sort_order}
              onChange={(event) =>
                setForm({ ...form, sort_order: event.target.value })
              }
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="flex items-center gap-3 self-end pb-3 text-[13px] font-semibold">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) =>
                setForm({ ...form, active: event.target.checked })
              }
              className="h-4 w-4 accent-[#20B15A]"
            />
            Visible publicly
          </label>
          <div className="flex gap-3 sm:col-span-2">
            <button
              type="submit"
              className="rounded-xl bg-[#20B15A] px-5 py-3 text-[13px] font-semibold text-white"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-black/10 px-5 py-3 text-[13px] font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {status && (
        <p className="mt-5 rounded-xl bg-[#F4F7F5] px-4 py-3 text-[13px]">
          {status}
        </p>
      )}

      {loading ? (
        <p className="mt-6 text-[13px] text-black/45">Loading services...</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="rounded-2xl border border-black/[0.05] bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC] text-[17px] font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => toggleVisibility(service)}
                  className="text-black/45"
                  aria-label="Toggle service visibility"
                >
                  {service.active ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              <h3 className="mt-5 font-bold">{service.title}</h3>
              <p className="mt-2 min-h-[42px] line-clamp-3 text-[13px] leading-6 text-black/50">
                {service.description}
              </p>
              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(service)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold"
                >
                  <FiEdit2 /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteService(service.id)}
                  className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-red-500"
                  aria-label="Delete service"
                >
                  <FiTrash2 />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiEye, FiEyeOff, FiPlus, FiTrash2 } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";

const emptyProject = {
  title: "",
  description: "",
  image_url: "",
  demo_label: "Demo Concept — Not a Client Project",
  active: true,
  sort_order: 0,
};

export default function PortfolioAdminPage() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("portfolio")
      .select("*")
      .order("sort_order", { ascending: true });
    setProjects(data || []);
    if (error) setStatus(error.message);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...emptyProject, sort_order: projects.length + 1 });
    setShowForm(true);
  };

  const openEdit = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      image_url: project.image_url || "",
      demo_label: project.demo_label,
      active: project.active,
      sort_order: project.sort_order,
    });
    setShowForm(true);
  };

  const saveProject = async (event) => {
    event.preventDefault();
    setStatus("");
    const payload = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      sort_order: Number(form.sort_order) || 0,
    };

    const { error } = editingId
      ? await supabase.from("portfolio").update(payload).eq("id", editingId)
      : await supabase.from("portfolio").insert(payload);

    if (error) {
      setStatus(error.message);
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setStatus("Portfolio project saved successfully.");
    await loadProjects();
  };

  const toggleVisibility = async (project) => {
    const { error } = await supabase
      .from("portfolio")
      .update({ active: !project.active })
      .eq("id", project.id);
    if (error) {
      setStatus(error.message);
      return;
    }
    await loadProjects();
  };

  const deleteProject = async (id) => {
    const { error } = await supabase.from("portfolio").delete().eq("id", id);
    if (error) {
      setStatus(error.message);
      return;
    }
    await loadProjects();
  };

  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">Demo concepts</p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Portfolio</h2>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"
        >
          <FiPlus /><span className="hidden sm:inline">Add Project</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={saveProject}
          className="mt-6 grid gap-4 rounded-2xl border border-black/[0.05] bg-white p-5 sm:grid-cols-2"
        >
          <label className="text-[13px] font-semibold">
            Project title
            <input
              required
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="text-[13px] font-semibold">
            Demo label
            <input
              required
              value={form.demo_label}
              onChange={(event) =>
                setForm({ ...form, demo_label: event.target.value })
              }
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="text-[13px] font-semibold sm:col-span-2">
            Project description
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
          <label className="text-[13px] font-semibold sm:col-span-2">
            Image URL
            <input
              type="url"
              value={form.image_url}
              onChange={(event) =>
                setForm({ ...form, image_url: event.target.value })
              }
              placeholder="https://example.com/project.jpg"
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          {form.image_url && (
            <img
              src={form.image_url}
              alt="Project preview"
              className="h-[180px] w-full rounded-xl object-cover sm:col-span-2"
            />
          )}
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
            <button type="submit" className="rounded-xl bg-[#20B15A] px-5 py-3 text-[13px] font-semibold text-white">
              Save
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-black/10 px-5 py-3 text-[13px] font-semibold">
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
        <p className="mt-6 text-[13px] text-black/45">Loading portfolio...</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-black/[0.05] bg-white"
            >
              <div
                className="h-[180px] bg-[#D7F5DC] bg-cover bg-center"
                style={{
                  backgroundImage: project.image_url
                    ? `url("${project.image_url}")`
                    : undefined,
                }}
              />
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase text-[#20B15A]">
                  {project.demo_label}
                </p>
                <h3 className="mt-2 font-bold">{project.title}</h3>
                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(project)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold"
                  >
                    <FiEdit2 /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVisibility(project)}
                    className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-black/45"
                    aria-label="Toggle project visibility"
                  >
                    {project.active ? <FiEye /> : <FiEyeOff />}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(project.id)}
                    className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-black/10 text-red-500"
                    aria-label="Delete project"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

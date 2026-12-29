"use client";

import { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";
import { seoPageDefaults } from "../../../lib/seoDefaults";

const pages = [
  ["home", "Home"],
  ["about", "About"],
  ["services", "Services"],
  ["portfolio", "Portfolio"],
  ["process-faq", "Process & FAQ"],
  ["contact", "Contact"],
  ["privacy-policy", "Privacy Policy"],
  ["terms-of-service", "Terms of Service"],
];

export default function SeoPage() {
  const [selected, setSelected] = useState(pages[0][0]);
  const [value, setValue] = useState(seoPageDefaults.home);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSeo = async () => {
      setStatus("");
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", `seo_${selected}`)
        .maybeSingle();

      if (error) {
        setStatus(error.message);
        return;
      }
      setValue({ ...seoPageDefaults[selected], ...(data?.value || {}) });
    };
    loadSeo();
  }, [selected]);

  const update = (key, nextValue) =>
    setValue((current) => ({ ...current, [key]: nextValue }));

  const saveSeo = async () => {
    setLoading(true);
    setStatus("");
    const { error } = await supabase
      .from("site_settings")
      .upsert({
        key: `seo_${selected}`,
        value,
        updated_at: new Date().toISOString(),
      });
    setLoading(false);
    setStatus(error ? error.message : "SEO settings updated successfully.");
  };

  return (
    <div>
      <p className="text-[13px] font-medium text-[#20B15A]">Search & social</p>
      <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">SEO Settings</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl border border-black/[0.05] bg-white p-3">
          {pages.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`mb-1 w-full rounded-xl px-4 py-3 text-left text-[13px] font-semibold last:mb-0 ${
                selected === key
                  ? "bg-[#20B15A] text-white"
                  : "hover:bg-[#F4F7F5]"
              }`}
            >
              {label}
            </button>
          ))}
        </aside>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">
              {pages.find(([key]) => key === selected)?.[1]}
            </h3>
            <label className="flex items-center gap-3 text-[13px] font-semibold">
              Allow indexing
              <button
                type="button"
                role="switch"
                aria-checked={value.index !== false}
                onClick={() => update("index", value.index === false)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  value.index !== false ? "bg-[#20B15A]" : "bg-black/10"
                }`}
              >
                <span
                  className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    value.index !== false ? "translate-x-5" : ""
                  }`}
                />
              </button>
            </label>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              ["title", "Page title"],
              ["canonicalPath", "Canonical path"],
              ["socialTitle", "Social sharing title"],
              ["socialImage", "Social sharing image URL"],
            ].map(([key, label]) => (
              <label key={key} className="text-[13px] font-semibold">
                {label}
                <input
                  value={value[key] || ""}
                  onChange={(event) => update(key, event.target.value)}
                  className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
                />
              </label>
            ))}
            <label className="text-[13px] font-semibold sm:col-span-2">
              Meta description
              <textarea
                value={value.description || ""}
                onChange={(event) => update("description", event.target.value)}
                rows={3}
                className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]"
              />
            </label>
            <label className="text-[13px] font-semibold sm:col-span-2">
              Social sharing description
              <textarea
                value={value.socialDescription || ""}
                onChange={(event) =>
                  update("socialDescription", event.target.value)
                }
                rows={3}
                className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]"
              />
            </label>
          </div>

          {status && (
            <p
              className={`mt-5 rounded-xl px-4 py-3 text-[13px] ${
                status.includes("successfully")
                  ? "bg-[#D7F5DC] text-[#168445]"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {status}
            </p>
          )}

          <button
            type="button"
            onClick={saveSeo}
            disabled={loading}
            className="mt-6 flex items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white disabled:opacity-60"
          >
            <FiSave /> {loading ? "Saving..." : "Save SEO"}
          </button>
        </article>
      </div>
    </div>
  );
}

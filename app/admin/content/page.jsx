"use client";

import { useEffect, useState } from "react";
import { FiPlus, FiSave, FiTrash2 } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";

const sections = [
  ["hero_content", "Hero"],
  ["about_content", "About Us"],
  ["services_content", "Services"],
  ["stats_content", "Statistics"],
  ["portfolio_content", "Portfolio"],
  ["testimonials_content", "Testimonials"],
  ["subscribe_content", "Subscribe"],
  ["process_content", "Process & FAQ"],
  ["logo_swiper", "Logo Slider"],
  ["contact_content", "Contact Us"],
  ["about_page_content", "About Page"],
  ["services_page_content", "Services Page"],
  ["portfolio_page_content", "Portfolio Page"],
  ["process_page_content", "Process Page"],
  ["privacy_content", "Privacy Policy"],
  ["terms_content", "Terms of Service"],
];

const labels = {
  heading: "Heading",
  description: "Description",
  eyebrow: "Section label",
  ctaText: "Button text",
  ctaHref: "Button link",
  image: "Image URL",
  badge: "Badge value",
  badgeText: "Badge text",
  title: "Title",
  label: "Label",
  value: "Number",
  prefix: "Prefix",
  suffix: "Suffix",
  icon: "Icon name",
  demoLabel: "Demo label",
  message: "Message",
  name: "Name",
  role: "Role",
  placeholder: "Input placeholder",
  buttonText: "Button text",
  processEyebrow: "Process label",
  processHeading: "Process heading",
  faqEyebrow: "FAQ label",
  faqHeading: "FAQ heading",
  text: "Description",
  question: "Question",
  answer: "Answer",
};

function humanize(key) {
  return labels[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
}

function Field({ name, value, onChange }) {
  const isLong =
    name === "description" ||
    name === "message" ||
    name === "answer" ||
    name === "text";
  const isImage = name === "image";

  return (
    <label className="block min-w-0 text-[13px] font-semibold">
      {humanize(name)}
      {isLong ? (
        <textarea
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
          rows={3}
          className="mt-2 w-full resize-y rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]"
        />
      ) : (
        <input
          type={typeof value === "number" ? "number" : "text"}
          value={value ?? ""}
          onChange={(event) =>
            onChange(
              typeof value === "number"
                ? event.target.value === ""
                  ? ""
                  : Number(event.target.value)
                : event.target.value
            )
          }
          className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
        />
      )}
      {isImage && String(value || "").startsWith("http") && (
        <img
          src={value}
          alt=""
          className="mt-3 h-[100px] w-full rounded-xl object-cover"
        />
      )}
    </label>
  );
}

function Editor({ value, onChange, depth = 0 }) {
  if (Array.isArray(value)) {
    const objects = value.length > 0 && typeof value[0] === "object";

    if (!objects) {
      return (
        <div className="space-y-3">
          {value.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                value={item}
                onChange={(event) => {
                  const next = [...value];
                  next[index] = event.target.value;
                  onChange(next);
                }}
                className="h-[46px] min-w-0 flex-1 rounded-xl border border-black/10 px-4 text-[13px] outline-none focus:border-[#20B15A]"
              />
              <button
                type="button"
                onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
                className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl border border-black/10 text-red-500"
                aria-label="Remove item"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange([...value, ""])}
            className="flex items-center gap-2 rounded-xl border border-[#20B15A]/30 px-4 py-2.5 text-[12px] font-semibold text-[#168445]"
          >
            <FiPlus /> Add Item
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {value.map((item, index) => (
          <article
            key={index}
            className="rounded-2xl border border-black/[0.08] bg-[#FAFCFB] p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[12px] font-bold uppercase text-[#168445]">
                Item {index + 1}
              </p>
              <button
                type="button"
                onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
                className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50"
                aria-label="Remove item"
              >
                <FiTrash2 />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(item).map(([key, nestedValue]) => (
                <div
                  key={key}
                  className={
                    typeof nestedValue === "object"
                      ? "sm:col-span-2"
                      : ""
                  }
                >
                  {typeof nestedValue === "object" ? (
                    <p className="mb-2 text-[12px] font-bold">{humanize(key)}</p>
                  ) : null}
                  {typeof nestedValue === "object" ? (
                    <Editor
                      value={nestedValue}
                      onChange={(next) => {
                        const nextArray = [...value];
                        nextArray[index] = { ...item, [key]: next };
                        onChange(nextArray);
                      }}
                      depth={depth + 1}
                    />
                  ) : (
                    <Field
                      name={key}
                      value={nestedValue}
                      onChange={(next) => {
                        const nextArray = [...value];
                        nextArray[index] = { ...item, [key]: next };
                        onChange(nextArray);
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </article>
        ))}
        <button
          type="button"
          onClick={() => onChange([...value, Object.fromEntries(Object.keys(value[0] || {}).map((key) => [key, typeof value[0][key] === "number" ? 0 : ""]))])}
          className="flex items-center gap-2 rounded-xl border border-[#20B15A]/30 px-4 py-2.5 text-[12px] font-semibold text-[#168445]"
        >
          <FiPlus /> Add Item
        </button>
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        {Object.entries(value).map(([key, nestedValue]) => (
          <div
            key={key}
            className={
              typeof nestedValue === "object"
                ? "sm:col-span-2"
                : ""
            }
          >
            {typeof nestedValue === "object" ? (
              <div>
                <p className="mb-3 text-[13px] font-bold">{humanize(key)}</p>
                <Editor
                  value={nestedValue}
                  onChange={(next) => onChange({ ...value, [key]: next })}
                  depth={depth + 1}
                />
              </div>
            ) : (
              <Field
                name={key}
                value={nestedValue}
                onChange={(next) => onChange({ ...value, [key]: next })}
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export default function ContentPage() {
  const [selectedKey, setSelectedKey] = useState(sections[0][0]);
  const [content, setContent] = useState({});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSection = async () => {
      setStatus("");
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", selectedKey)
        .maybeSingle();

      if (error) {
        setStatus(error.message);
        return;
      }
      setContent(data?.value || {});
    };
    loadSection();
  }, [selectedKey]);

  const saveSection = async () => {
    setLoading(true);
    setStatus("");

    const { error } = await supabase
      .from("site_settings")
      .upsert({
        key: selectedKey,
        value: content,
        updated_at: new Date().toISOString(),
      });

    setLoading(false);
    setStatus(error ? error.message : "Homepage section updated successfully.");
  };

  return (
    <div>
      <p className="text-[13px] font-medium text-[#20B15A]">Dynamic homepage</p>
      <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Page Content</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl border border-black/[0.05] bg-white p-3">
          {sections.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedKey(key)}
              className={`mb-1 w-full rounded-xl px-4 py-3 text-left text-[13px] font-semibold last:mb-0 ${
                selectedKey === key
                  ? "bg-[#20B15A] text-white"
                  : "hover:bg-[#F4F7F5]"
              }`}
            >
              {label}
            </button>
          ))}
        </aside>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[12px] text-black/45">Editing</p>
              <h3 className="mt-1 font-bold">
                {sections.find(([key]) => key === selectedKey)?.[1]}
              </h3>
            </div>
            <button
              type="button"
              onClick={saveSection}
              disabled={loading}
              className="flex h-[46px] items-center gap-2 rounded-xl bg-[#20B15A] px-4 text-[13px] font-semibold text-white disabled:opacity-60"
            >
              <FiSave /> {loading ? "Saving..." : "Save"}
            </button>
          </div>

          <div className="mt-6">
            {Object.keys(content).length > 0 ? (
              <Editor value={content} onChange={setContent} />
            ) : (
              <p className="rounded-xl bg-[#F4F7F5] px-4 py-6 text-center text-[13px] text-black/50">
                Loading content...
              </p>
            )}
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
        </article>
      </div>
    </div>
  );
}

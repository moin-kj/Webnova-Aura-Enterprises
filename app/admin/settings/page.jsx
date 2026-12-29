"use client";

import { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";
import { defaultHeaderSettings, defaultFooterSettings, defaultHeroSettings } from "../../../lib/siteSettings";

export default function SettingsPage() {
  const [header, setHeader] = useState(defaultHeaderSettings);
  const [footer, setFooter] = useState(defaultFooterSettings);
  const [hero, setHero] = useState(defaultHeroSettings);
  const [saved, setSaved] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key,value");

      if (!data) return;
      const values = Object.fromEntries(data.map((item) => [item.key, item.value]));
      if (values.header) setHeader({ ...defaultHeaderSettings, ...values.header, navLinks: values.header.navLinks || defaultHeaderSettings.navLinks });
      if (values.footer) setFooter({ ...defaultFooterSettings, ...values.footer, quickLinks: values.footer.quickLinks || defaultFooterSettings.quickLinks, socialLinks: { ...defaultFooterSettings.socialLinks, ...values.footer.socialLinks } });
      if (values.hero) setHero({ ...defaultHeroSettings, ...values.hero });
    };
    loadSettings();
  }, []);

  const saveSettings = async () => {
    setLoading(true);
    setSaved("");

    const { error } = await supabase.from("site_settings").upsert([
      { key: "header", value: header, updated_at: new Date().toISOString() },
      { key: "footer", value: footer, updated_at: new Date().toISOString() },
      { key: "hero", value: hero, updated_at: new Date().toISOString() },
    ]);

    setLoading(false);
    setSaved(error ? error.message : "Public header, footer and buttons updated.");
  };

  const updateNavLink = (index, field, value) => {
    setHeader((current) => ({
      ...current,
      navLinks: current.navLinks.map((link, linkIndex) =>
        linkIndex === index ? { ...link, [field]: value } : link
      ),
    }));
  };

  const updateQuickLink = (index, field, value) => {
    setFooter((current) => ({
      ...current,
      quickLinks: current.quickLinks.map((link, linkIndex) =>
        linkIndex === index ? { ...link, [field]: value } : link
      ),
    }));
  };

  return (
    <div>
      <p className="text-[13px] font-medium text-[#20B15A]">Header, footer and buttons</p>
      <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Public Navigation Settings</h2>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Header</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-[13px] font-semibold">Brand Name
              <input value={header.brandName} onChange={(event) => setHeader({ ...header, brandName: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="text-[13px] font-semibold">Brand Accent
              <input value={header.brandAccent} onChange={(event) => setHeader({ ...header, brandAccent: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="text-[13px] font-semibold">Header Button Text
              <input value={header.ctaText} onChange={(event) => setHeader({ ...header, ctaText: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="text-[13px] font-semibold">Header Button Link
              <input value={header.ctaHref} onChange={(event) => setHeader({ ...header, ctaHref: event.target.value })} placeholder="/contact" className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
          </div>

          <p className="mt-6 text-[13px] font-bold">Navigation Links</p>
          <div className="mt-3 space-y-3">
            {header.navLinks.map((link, index) => (
              <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1.2fr]">
                <input value={link.label} onChange={(event) => updateNavLink(index, "label", event.target.value)} placeholder="Link text" className="h-[46px] rounded-xl border border-black/10 px-4 text-[13px] outline-none focus:border-[#20B15A]" />
                <input value={link.href} onChange={(event) => updateNavLink(index, "href", event.target.value)} placeholder="/page" className="h-[46px] rounded-xl border border-black/10 px-4 text-[13px] outline-none focus:border-[#20B15A]" />
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Hero Button</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-[13px] font-semibold">Button Text
              <input value={hero.ctaText} onChange={(event) => setHero({ ...hero, ctaText: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="text-[13px] font-semibold">Button Link
              <input value={hero.ctaHref} onChange={(event) => setHero({ ...hero, ctaHref: event.target.value })} placeholder="/contact" className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
          </div>

          <h3 className="mt-8 font-bold">Footer</h3>
          <div className="mt-5 space-y-4">
            <label className="block text-[13px] font-semibold">Brand Name
              <input value={footer.brandName} onChange={(event) => setFooter({ ...footer, brandName: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="block text-[13px] font-semibold">Brand Accent
              <input value={footer.brandAccent} onChange={(event) => setFooter({ ...footer, brandAccent: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="block text-[13px] font-semibold">Description
              <textarea value={footer.description} onChange={(event) => setFooter({ ...footer, description: event.target.value })} rows={3} className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-[13px] font-semibold">Email
                <input value={footer.email} onChange={(event) => setFooter({ ...footer, email: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
              </label>
              <label className="text-[13px] font-semibold">Copyright
                <input value={footer.copyright} onChange={(event) => setFooter({ ...footer, copyright: event.target.value })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
              </label>
            </div>
            <label className="block text-[13px] font-semibold">Address
              <textarea value={footer.location} onChange={(event) => setFooter({ ...footer, location: event.target.value })} rows={3} className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]" />
            </label>
          </div>
        </article>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Footer Quick Links</h3>
          <div className="mt-4 space-y-3">
            {footer.quickLinks.map((link, index) => (
              <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1.2fr]">
                <input value={link.label} onChange={(event) => updateQuickLink(index, "label", event.target.value)} className="h-[46px] rounded-xl border border-black/10 px-4 text-[13px] outline-none focus:border-[#20B15A]" />
                <input value={link.href} onChange={(event) => updateQuickLink(index, "href", event.target.value)} className="h-[46px] rounded-xl border border-black/10 px-4 text-[13px] outline-none focus:border-[#20B15A]" />
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Social Links</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {Object.entries(footer.socialLinks).map(([network, link]) => (
              <label key={network} className="text-[13px] font-semibold capitalize">
                {network}
                <input value={link} onChange={(event) => setFooter({ ...footer, socialLinks: { ...footer.socialLinks, [network]: event.target.value } })} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
              </label>
            ))}
          </div>
        </article>
      </div>

      {saved && (
        <p className={`mt-5 rounded-xl px-4 py-3 text-[13px] font-medium ${saved.includes("updated") ? "bg-[#D7F5DC] text-[#168445]" : "bg-red-50 text-red-700"}`}>
          {saved}
        </p>
      )}
      <button type="button" onClick={saveSettings} disabled={loading} className="mt-6 flex items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white disabled:opacity-60">
        <FiSave /> {loading ? "Saving..." : "Save Navigation Settings"}
      </button>
    </div>
  );
}

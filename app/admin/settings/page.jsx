import { FiSave } from "react-icons/fi";

export default function SettingsPage() {
  return (
    <div>
      <p className="text-[13px] font-medium text-[#20B15A]">Website identity</p>
      <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Settings</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Brand identity</h3>
          <div className="mt-5 space-y-4">
            <label className="block text-[13px] font-semibold">Business name<input defaultValue="Webnova Aura Enterprises" className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" /></label>
            <label className="block text-[13px] font-semibold">Tagline<input defaultValue="Digital agency services and demo concepts" className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" /></label>
            <label className="block text-[13px] font-semibold">Brand color<div className="mt-2 flex gap-2"><input type="color" defaultValue="#20B15A" className="h-[46px] w-[70px] rounded-lg border border-black/10 p-1" /><input defaultValue="#20B15A" className="h-[46px] min-w-0 flex-1 rounded-xl border border-black/10 px-4 font-normal outline-none" /></div></label>
          </div>
        </article>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Contact details</h3>
          <div className="mt-5 space-y-4">
            {[
              ["Email", "demo@example.com"],
              ["Phone", "+92 300 0000000 (DEMO)"],
              ["WhatsApp", "+92 300 0000000"],
              ["Location", "Sample location - Pakistan (DEMO)"],
            ].map(([label, value]) => (
              <label key={label} className="block text-[13px] font-semibold">{label}<input defaultValue={value} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" /></label>
            ))}
          </div>
        </article>
      </div>

      <button className="mt-6 flex items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white"><FiSave /> Save Settings</button>
    </div>
  );
}

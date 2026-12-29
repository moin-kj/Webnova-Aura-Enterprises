import { FiSave } from "react-icons/fi";

export default function SeoPage() {
  return (
    <div>
      <div>
        <p className="text-[13px] font-medium text-[#20B15A]">Search & social</p>
        <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">SEO Settings</h2>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {["Home", "About", "Services", "Portfolio", "Process & FAQ", "Contact"].map((page) => (
          <article key={page} className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{page}</h3>
              <label className="relative h-6 w-11">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="absolute inset-0 rounded-full bg-black/10 peer-checked:bg-[#20B15A]" />
                <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
              </label>
            </div>
            <label className="mt-5 block text-[13px] font-semibold">
              Page Title
              <input defaultValue={`${page} | Webnova Aura Enterprises`} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <label className="mt-4 block text-[13px] font-semibold">
              Meta Description
              <textarea defaultValue="Professional digital agency services and demo portfolio concepts." rows={3} className="mt-2 w-full resize-none rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]" />
            </label>
            <button className="mt-4 flex items-center gap-2 rounded-xl bg-[#20B15A] px-4 py-2.5 text-[12px] font-semibold text-white"><FiSave /> Save</button>
          </article>
        ))}
      </div>
    </div>
  );
}

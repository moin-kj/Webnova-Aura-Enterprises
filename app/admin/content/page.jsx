import { FiSave, FiUpload } from "react-icons/fi";

const fields = [
  ["Hero heading", "Increase Your Customers Loyalty and Satisfaction"],
  ["Hero description", "We help businesses earn more customers, stand out from competitors and make more money."],
  ["About heading", "We help brands grow with purpose"],
];

export default function ContentPage() {
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">Public website</p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Page Content</h2>
        </div>
        <button className="hidden items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white sm:flex">
          <FiSave /> Save Changes
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-5 rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          {fields.map(([label, value]) => (
            <label key={label} className="block text-[13px] font-semibold">
              {label}
              {label.includes("description") ? (
                <textarea defaultValue={value} rows={4} className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3 font-normal outline-none focus:border-[#20B15A]" />
              ) : (
                <input defaultValue={value} className="mt-2 h-[48px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
              )}
            </label>
          ))}
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white sm:hidden">
            <FiSave /> Save Changes
          </button>
        </div>

        <aside className="h-fit rounded-2xl border border-black/[0.05] bg-white p-5">
          <p className="text-[13px] font-semibold">Hero image</p>
          <div className="mt-3 grid h-[180px] place-items-center rounded-xl bg-[#D7F5DC]">
            <FiUpload className="text-[38px] text-[#20B15A]" />
          </div>
          <button className="mt-4 w-full rounded-xl border border-black/10 px-4 py-3 text-[13px] font-semibold">Upload Image</button>
        </aside>
      </div>
    </div>
  );
}

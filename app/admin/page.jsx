import Link from "next/link";
import { FiArrowUpRight, FiMail, FiEye, FiBriefcase } from "react-icons/fi";
import SupabaseStatus from "./SupabaseStatus";

const cards = [
  { label: "New Enquiries", value: "12", change: "+4 this week", icon: FiMail, color: "bg-[#DCFCE7]" },
  { label: "Website Views", value: "2,418", change: "+18.2%", icon: FiEye, color: "bg-[#DBEAFE]" },
  { label: "Services", value: "4", change: "All published", icon: FiBriefcase, color: "bg-[#FEF3C7]" },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">Dashboard overview</p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Good morning, Owner</h2>
        </div>
        <Link href="/admin/content" className="flex w-fit items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white">
          Edit Website <FiArrowUpRight />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, change, icon: Icon, color }) => (
          <article key={label} className="rounded-2xl border border-black/[0.05] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] text-black/50">{label}</p>
                <p className="mt-2 text-[32px] font-bold">{value}</p>
              </div>
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
                <Icon className="text-[21px]" />
              </span>
            </div>
            <p className="mt-5 text-[12px] font-medium text-[#20B15A]">{change}</p>
          </article>
        ))}
        <SupabaseStatus />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Website activity</h3>
              <p className="mt-1 text-[12px] text-black/45">Last 7 days</p>
            </div>
            <span className="rounded-lg bg-[#D7F5DC] px-3 py-2 text-[12px] font-semibold text-[#168445]">This week</span>
          </div>
          <div className="mt-8 flex h-[220px] items-end gap-3 border-b border-black/[0.06] px-2">
            {[42, 58, 48, 72, 62, 88, 76].map((height, index) => (
              <div key={index} className="flex h-full flex-1 items-end">
                <div className="w-full rounded-t-lg bg-[#20B15A]/20 transition-colors hover:bg-[#20B15A]" style={{ height: `${height}%` }} />
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <h3 className="font-bold">Recent enquiries</h3>
          <div className="mt-5 space-y-4">
            {["Sarah Ahmed", "Ali Khan", "Noor Malik"].map((name, index) => (
              <div key={name} className="flex items-center gap-3 border-b border-black/[0.05] pb-4 last:border-0 last:pb-0">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D7F5DC] text-[13px] font-bold">{name[0]}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold">{name}</p>
                  <p className="truncate text-[12px] text-black/45">Website project enquiry</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#20B15A]" />
              </div>
            ))}
          </div>
          <Link href="/admin/enquiries" className="mt-5 inline-flex text-[13px] font-semibold text-[#20B15A]">View all enquiries</Link>
        </article>
      </div>
    </div>
  );
}

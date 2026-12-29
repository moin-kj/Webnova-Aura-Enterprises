"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiBriefcase,
  FiMail,
  FiImage,
  FiDatabase,
} from "react-icons/fi";
import { supabase } from "../../lib/supabase/client";
import SupabaseStatus from "./SupabaseStatus";

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [servicesCount, setServicesCount] = useState(0);
  const [portfolioCount, setPortfolioCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [daysReady, setDaysReady] = useState(false);

  useEffect(() => {
    setDaysReady(true);

    const loadOverview = async () => {
      setLoading(true);

      const [enquiryResult, servicesResult, portfolioResult] =
        await Promise.all([
          supabase
            .from("enquiries")
            .select("id,name,email,status,created_at")
            .order("created_at", { ascending: false }),
          supabase
            .from("site_settings")
            .select("value")
            .eq("key", "services_content")
            .maybeSingle(),
          supabase
            .from("site_settings")
            .select("value")
            .eq("key", "portfolio_content")
            .maybeSingle(),
        ]);

      setEnquiries(enquiryResult.data || []);
      setServicesCount(
        Array.isArray(servicesResult.data?.value?.services)
          ? servicesResult.data.value.services.length
          : 0
      );
      setPortfolioCount(
        Array.isArray(portfolioResult.data?.value?.projects)
          ? portfolioResult.data.value.projects.length
          : 0
      );
      setLoading(false);
    };

    loadOverview();
  }, []);

  const newEnquiries = enquiries.filter(
    (enquiry) => enquiry.status === "New"
  ).length;

  const recentEnquiries = enquiries.slice(0, 5);

  const last7Days = useMemo(() => {
    if (!daysReady) {
      return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
        (label) => ({ label, count: 0 })
      );
    }

    const days = [];

    for (let index = 6; index >= 0; index -= 1) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - index);

      const count = enquiries.filter((enquiry) => {
        const created = new Date(enquiry.created_at);
        created.setHours(0, 0, 0, 0);
        return created.getTime() === date.getTime();
      }).length;

      days.push({
        label: date.toLocaleDateString(undefined, {
          weekday: "short",
        }),
        count,
      });
    }

    return days;
  }, [enquiries]);

  const maxDailyCount = Math.max(
    1,
    ...last7Days.map((day) => day.count)
  );

  const cards = [
    {
      label: "New Enquiries",
      value: loading ? "..." : newEnquiries,
      change: `${enquiries.length} total submissions`,
      icon: FiMail,
      color: "bg-[#DCFCE7]",
    },
    {
      label: "Services",
      value: loading ? "..." : servicesCount,
      change: "From page content",
      icon: FiBriefcase,
      color: "bg-[#FEF3C7]",
    },
    {
      label: "Portfolio Concepts",
      value: loading ? "..." : portfolioCount,
      change: "Demo concepts",
      icon: FiImage,
      color: "bg-[#DBEAFE]",
    },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#20B15A]">
            Dashboard overview
          </p>
          <h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">
            Good morning, Owner
          </h2>
        </div>
        <Link
          href="/admin/content"
          className="flex w-fit items-center gap-2 rounded-xl bg-[#20B15A] px-5 py-3 text-[14px] font-semibold text-white"
        >
          Edit Website <FiArrowUpRight />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, change, icon: Icon, color }) => (
          <article
            key={label}
            className="rounded-2xl border border-black/[0.05] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] text-black/50">{label}</p>
                <p className="mt-2 text-[32px] font-bold">{value}</p>
              </div>
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}
              >
                <Icon className="text-[21px]" />
              </span>
            </div>
            <p className="mt-5 text-[12px] font-medium text-[#20B15A]">
              {change}
            </p>
          </article>
        ))}
        <SupabaseStatus />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Enquiries received</h3>
              <p className="mt-1 text-[12px] text-black/45">
                Last 7 days
              </p>
            </div>
            <span className="flex items-center gap-2 rounded-lg bg-[#D7F5DC] px-3 py-2 text-[12px] font-semibold text-[#168445]">
              <FiDatabase /> Live data
            </span>
          </div>

          <div className="mt-8 flex h-[220px] items-end gap-2 border-b border-black/[0.06] px-2 sm:gap-4">
            {last7Days.map((day) => (
              <div
                key={day.label}
                className="flex h-full flex-1 flex-col justify-end"
                title={`${day.count} enquiries`}
              >
                <span className="mb-2 text-center text-[11px] font-semibold text-black/45">
                  {day.count}
                </span>
                <div
                  className="w-full rounded-t-lg bg-[#20B15A]/25 transition-all duration-300 hover:bg-[#20B15A]"
                  style={{
                    height: `${Math.max(
                      day.count === 0 ? 4 : 12,
                      (day.count / maxDailyCount) * 100
                    )}%`,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-7 gap-2">
            {last7Days.map((day) => (
              <p
                key={day.label}
                className="text-center text-[11px] text-black/45"
              >
                {day.label}
              </p>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-black/[0.05] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Recent enquiries</h3>
            {loading && (
              <span className="text-[11px] text-black/40">Loading...</span>
            )}
          </div>

          <div className="mt-5 space-y-4">
            {!loading && recentEnquiries.length === 0 && (
              <p className="rounded-xl bg-[#F4F7F5] px-4 py-6 text-center text-[13px] text-black/45">
                No enquiries received yet.
              </p>
            )}

            {recentEnquiries.map((enquiry) => (
              <div
                key={enquiry.id}
                className="flex items-center gap-3 border-b border-black/[0.05] pb-4 last:border-0 last:pb-0"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#D7F5DC] text-[13px] font-bold">
                  {enquiry.name?.[0]?.toUpperCase() || "?"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold">
                    {enquiry.name}
                  </p>
                  <p className="truncate text-[12px] text-black/45">
                    {enquiry.status} enquiry
                  </p>
                </div>
                <span
                  className={`h-2 w-2 rounded-full ${
                    enquiry.status === "Closed"
                      ? "bg-black/25"
                      : enquiry.status === "In Progress"
                        ? "bg-[#F59E0B]"
                        : "bg-[#20B15A]"
                  }`}
                />
              </div>
            ))}
          </div>

          <Link
            href="/admin/enquiries"
            className="mt-5 inline-flex text-[13px] font-semibold text-[#20B15A]"
          >
            View all enquiries
          </Link>
        </article>
      </div>
    </div>
  );
}

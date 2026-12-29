"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiDatabase, FiRefreshCw } from "react-icons/fi";

export default function SupabaseStatus() {
  const [status, setStatus] = useState("checking");

  const checkConnection = async () => {
    setStatus("checking");

    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      const response = await fetch(`${url}/auth/v1/health`, {
        headers: { apikey: key },
        cache: "no-store",
      });

      setStatus(response.ok ? "connected" : "unreachable");
    } catch {
      setStatus("unreachable");
    }
  };

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <article className="rounded-2xl border border-black/[0.05] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] text-black/50">Supabase Connection</p>
          <p className="mt-2 flex items-center gap-2 text-[18px] font-bold">
            {status === "connected" && (
              <>
                <FiCheckCircle className="text-[#20B15A]" /> Connected
              </>
            )}
            {status === "checking" && "Checking..."}
            {status === "unreachable" && "Connection unavailable"}
          </p>
        </div>
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#D7F5DC]">
          <FiDatabase className="text-[21px] text-[#20B15A]" />
        </span>
      </div>
      <button
        type="button"
        onClick={checkConnection}
        className="mt-5 flex items-center gap-2 text-[12px] font-semibold text-[#20B15A]"
      >
        <FiRefreshCw className={status === "checking" ? "animate-spin" : ""} />
        Check again
      </button>
    </article>
  );
}

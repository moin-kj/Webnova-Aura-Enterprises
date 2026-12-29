"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "../header";
import Footer from "../footer";
import { supabase } from "../../../lib/supabase/client";

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const [settings, setSettings] = useState({});
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const loadSettings = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key,value");
      if (data) {
        setSettings(
          Object.fromEntries(data.map((item) => [item.key, item.value]))
        );
      }
    };
    loadSettings();
  }, []);

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <Header settings={settings?.header} />
      {children}
      <Footer settings={settings?.footer} />
    </>
  );
}

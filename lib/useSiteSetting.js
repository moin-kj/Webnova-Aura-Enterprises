"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase/client";

export function useSiteSetting(key, defaults) {
  const [value, setValue] = useState(defaults);

  useEffect(() => {
    const loadSetting = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();

      if (data?.value) {
        setValue((current) => ({
          ...current,
          ...data.value,
          navLinks: data.value.navLinks || current.navLinks,
          quickLinks: data.value.quickLinks || current.quickLinks,
          socialLinks: data.value.socialLinks
            ? { ...current.socialLinks, ...data.value.socialLinks }
            : current.socialLinks,
        }));
      }
    };

    loadSetting();
  }, [key]);

  return value;
}

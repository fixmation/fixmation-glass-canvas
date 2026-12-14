import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useBookPublishingVisibility = () => {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadVisibility = async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "book_publishing_enabled")
        .maybeSingle();

      if (!active) return;
      if (error) {
        console.error("Could not load book publishing visibility.", error);
      } else {
        setEnabled(data?.value ?? false);
      }
      setLoading(false);
    };

    void loadVisibility();
    return () => {
      active = false;
    };
  }, []);

  return { enabled, loading };
};

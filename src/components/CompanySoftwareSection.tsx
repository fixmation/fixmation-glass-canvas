import { useEffect, useState } from "react";
import { Building2, Globe2, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";
import CategoryGrid from "@/components/CategoryGrid";
import { supabase } from "@/integrations/supabase/client";

const icons: Record<string, LucideIcon> = {
  globe: Globe2,
  smartphone: Smartphone,
  building: Building2,
};

const initialItems = [
  {
    name: "Web Applications",
    description: "Purpose-built web platforms that help teams serve customers and run operations.",
    icon: Globe2,
    link: "/web-applications",
  },
  {
    name: "Mobile Apps",
    description: "Thoughtful iOS and Android experiences designed around real user needs.",
    icon: Smartphone,
    link: "/mobile-apps",
  },
  {
    name: "Enterprise Software",
    description: "Integrated business systems shaped around your workflows and goals.",
    icon: Building2,
    link: "/enterprise-software",
  },
];

const CompanySoftwareSection = () => {
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    const loadListings = async () => {
      const { data, error } = await supabase
        .from("catalog_items")
        .select("title, description, route_path, icon_key")
        .eq("kind", "software")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .abortSignal(controller.signal);

      window.clearTimeout(timeout);
      if (!active) return;
      if (error) {
        toast.error("Could not load the latest software listings.");
        return;
      }

      if (!data?.length) {
        setItems(initialItems);
        return;
      }

      setItems(
        data.map((item) => ({
          name: item.title,
          description: item.description,
          icon: icons[item.icon_key] ?? Globe2,
          link: item.route_path?.startsWith("/") ? item.route_path : "/contact",
        })),
      );
    };

    void loadListings();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return <CategoryGrid id="solutions" title="Software solutions" items={items} />;
};

export default CompanySoftwareSection;

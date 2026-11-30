import { Sun } from "lucide-react";
import { useT } from "@/lib/i18n";
import { solarSize } from "@/lib/solar-booking";

export function SolarSize({ kw }: { kw: number | null | undefined }) {
  const t = useT();
  const size = solarSize(kw);
  if (!size) return null;
  return <p className="mt-2 flex items-center gap-2 text-base font-bold text-primary"><Sun className="h-5 w-5 shrink-0" />{t("solar.systemSize")}: {size}</p>;
}
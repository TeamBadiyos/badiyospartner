export type SolarCategory = { id: string; slug: string | null };

/** Match the server's Solar skill group, including existing duplicate categories. */
export function expandSolarSkills(approvedIds: string[], categories: SolarCategory[]): string[] {
  const solarIds = categories.filter((c) => c.slug?.startsWith("solar-cleaning")).map((c) => c.id);
  if (!solarIds.some((id) => approvedIds.includes(id))) return approvedIds;
  return [...new Set([...approvedIds, ...solarIds])];
}

export function solarSize(kw: number | null | undefined): string | null {
  return kw != null && Number.isFinite(Number(kw)) && Number(kw) > 0 ? `${Number(kw)} kW` : null;
}

export function isSolarBooking(booking: { solar_system_kw: number | null; service_label: string | null; service_categories?: { slug: string | null } | null }): boolean {
  return solarSize(booking.solar_system_kw) !== null || !!booking.service_categories?.slug?.startsWith("solar-cleaning") || /solar/i.test(booking.service_label ?? "");
}

export function hasSolarPhotos(photos: { kind: string; storage_path: string }[]): boolean {
  return ["before", "after"].every((kind) => photos.some((p) => p.kind === kind && p.storage_path.length > 0));
}

export function solarPhotoStage(photos: { kind: string; storage_path: string }[], completing: boolean): "before" | "after" | null {
  if (!photos.some((p) => p.kind === "before" && p.storage_path.length > 0)) return "before";
  return completing ? "after" : null;
}
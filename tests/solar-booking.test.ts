import { describe, expect, test } from "bun:test";
import { expandSolarSkills, hasSolarPhotos, isSolarBooking, solarSize } from "../src/lib/solar-booking";

describe("Clean Solar booking rules", () => {
  test("Solar-approved experts receive Solar categories, not Car Wash", () => {
    const categories = [{ id: "solar", slug: "solar-cleaning" }, { id: "solar-other", slug: "solar-cleaning-i81b" }, { id: "wash", slug: "car-bike-wash" }];
    expect(expandSolarSkills(["solar-other"], categories)).toEqual(["solar-other", "solar"]);
    expect(expandSolarSkills(["wash"], categories)).toEqual(["wash"]);
  });
  test("cards show actual system size in kW", () => {
    expect(solarSize(7.5)).toBe("7.5 kW");
    expect(solarSize(null)).toBeNull();
  });
  test("completion requires two saved photos: before and after", () => {
    expect(isSolarBooking({ solar_system_kw: null, service_label: "Up to 3 kW", service_categories: { slug: "solar-cleaning-i81b" } })).toBe(true);
    expect(isSolarBooking({ solar_system_kw: null, service_label: "Car Wash" })).toBe(false);
    expect(hasSolarPhotos([{ kind: "before", storage_path: "b/before/1.jpg" }])).toBe(false);
    expect(hasSolarPhotos([{ kind: "before", storage_path: "b/before/1.jpg" }, { kind: "before", storage_path: "b/before/2.jpg" }])).toBe(false);
    expect(hasSolarPhotos([{ kind: "before", storage_path: "b/before/1.jpg" }, { kind: "after", storage_path: "b/after/2.jpg" }])).toBe(true);
  });
});
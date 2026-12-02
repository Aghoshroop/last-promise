import type { LocationOrKingdom } from "./types";

/**
 * Internal fictional geography and kingdoms registry.
 * Strictly fictional worldbuilding — no real-world places or personal events.
 */
export const LOCATIONS_AND_KINGDOMS: LocationOrKingdom[] = [
  {
    id: "primary-realm-slot",
    workingLabel: "Primary Realm (Fictional Name Awaiting Approval)",
    category: "kingdom",
    fictionalGeographyNote:
      "Placeholder slot for the homeland/military setting of Acts I–III. Awaiting approved fictional geography.",
    actAppearances: ["act-i", "act-ii", "act-iii"],
    status: "awaiting-approval",
  },
  {
    id: "distant-coastal-kingdom",
    workingLabel: "Distant Coastal Kingdom (Fictional Name Awaiting Approval)",
    category: "coastal-kingdom",
    fictionalGeographyNote:
      "Destination of the rare five-day journey referenced in Act IV (The Wound Beneath the Armour). Fictional name and coastal topography awaiting approval.",
    actAppearances: ["act-iv"],
    status: "approved-anchor",
  },
];

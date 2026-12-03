import type { LocationOrKingdom } from "./types";

/**
 * Internal fictional geography and kingdoms registry.
 */
export const LOCATIONS_AND_KINGDOMS: LocationOrKingdom[] = [
  {
    id: "elarion-northern-province",
    workingLabel: "Northern Province of Elarion · House of Veyr",
    category: "kingdom",
    fictionalGeographyNote:
      "Mountainous northern province marked by generational war, harsh winters, stone training grounds, and an old cedar pavilion where trainees play the War of Seven Lanterns.",
    actAppearances: ["act-i"],
    status: "approved-anchor",
  },
  {
    id: "southern-province-ashara",
    workingLabel: "Southern Province · House of Ashara",
    category: "region",
    fictionalGeographyNote:
      "Home province of Seren and the House of Ashara, known for archers, stone archways, and stubborn daughters.",
    actAppearances: ["act-i"],
    status: "approved-anchor",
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

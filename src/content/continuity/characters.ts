import type { CharacterProfile, CharacterRelationship } from "./types";

/**
 * Internal character registry grounded in canonical Act I manuscript.
 */
export const CHARACTER_PROFILES: CharacterProfile[] = [
  {
    id: "kael",
    name: "Kael",
    role: "Central Warrior · House of Veyr (Northern Province of Elarion)",
    approvedSummary:
      "Raised in the mountain House of Veyr. Persistent through early training defeats; skilled at the War of Seven Lanterns; initially rejects love and attachment in devotion to the sword.",
    ambitions: "Become a warrior worthy of carrying the crest of the House of Veyr.",
    agencyAndPerspective:
      "Quiet, disciplined, stubborn against failure, guarded in conversation yet deeply affected by Seren's departure and first letters.",
    flaws: "Emotionally guarded, dismissive of attachment, slow to admit what matters to him.",
    status: "approved-anchor",
  },
  {
    id: "seren",
    name: "Seren",
    role: "Central Warrior · House of Ashara (Southern Province)",
    approvedSummary:
      "Daughter of the House of Ashara, a southern family known for excellent archers and stubborn daughters. Travels north for the War of Seven Lanterns, challenges Kael across the board, and initiates written correspondence.",
    ambitions:
      "Decide for herself what respectable means; test herself against worthy opponents without bowing to authority.",
    agencyAndPerspective:
      "Direct, sharp-witted, unapologetic, observant, unafraid of laughter or changing her strategy mid-match.",
    flaws: "Hates being underestimated; argues unnecessarily; refuses to follow instructions unchallenged.",
    status: "approved-anchor",
  },
];

export const CHARACTER_RELATIONSHIPS: CharacterRelationship[] = [
  {
    id: "kael-and-seren",
    participants: ["kael", "seren"],
    evolutionAcrossActs: [
      {
        actSlug: "act-i",
        actTitle: "The Boy Who Belonged to War",
        approvedDirection:
          "First encounter over the War of Seven Lanterns in the cedar pavilion, repeated afternoon matches, Seren's hand-drawn strategy map with margin note, Kael sharing his coded post mark upon her winter departure, and their first letters ending with 'Return safely.'",
        continuityNotes: "Canonical Act I first draft integrated across Chapters I–V.",
      },
      {
        actSlug: "act-ii",
        actTitle: "The Little Kingdom They Built",
        approvedDirection:
          "Friendship, letters, secret meetings, growing affection, and the private world they create.",
        continuityNotes:
          "Chapter VI (draft): Winter letters between Elarion and House Ashara using seven lanterns (challenge), cedar leaf (thought of the other), and crossed-out sentences. Kael's wooden box holds Seren's map, letters, a cedar leaf, and seven lantern drawings. Seren confides her clash with her father's court-strategist plans; Kael shares his doubts with his unnamed childhood companion and affirms her right to be understood. Chapter VII (draft): Seren arrives in the north with the House Ashara delegation; they reunite at the eastern gate, play an improved War of Seven Lanterns match in the cedar pavilion, wander the training grounds and outer market sharing a sweet, and sit comfortably beneath the cedar until the evening bell. Chapter VIII (draft): Seren articulates her ambition to lead her own company rather than remain at court, and Kael sincerely supports her. During a late-afternoon walk, Seren admits she wrote simply so Kael would be the one who knew, and Kael admits checking the post for her letters and noticing the space she leaves; beneath the cedar, Seren gently takes Kael's hand for the first time.",
      },
      {
        actSlug: "act-iii",
        actTitle: "When the Gods Turned Against Us",
        approvedDirection:
          "Conflict, mistakes, misunderstandings, betrayal, separation, and the events that change everything.",
        continuityNotes:
          "Chapter IX (draft): Seren initiates an unhurried afternoon away from fortress expectations at a secluded riverside clearing she knew from an earlier trip. They share bread and dried fruit, skip stones, pause on the old wooden bridge ('Just Seren' / 'Kael'), rest beneath a leaning tree holding hands, and speak of wanting to be people before positions before returning to their separate training duties.",
      },
      {
        actSlug: "act-iv",
        actTitle: "The Wound Beneath the Armour",
        approvedDirection:
          "The aftermath, attempts to rebuild trust, emotional wounds, and a rare five-day journey to a distant coastal kingdom.",
        continuityNotes: "Awaiting Act IV manuscript.",
      },
      {
        actSlug: "act-v",
        actTitle: "The Last Promise",
        approvedDirection:
          "Memories, distance, consequences, and the final emotional resolution.",
        continuityNotes: "Awaiting Act V manuscript.",
      },
    ],
    status: "approved-anchor",
  },
];

import { ILLUSTRATIONS } from "@/content/illustrations";
import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_3_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-9",
    actSlug: "act-iii",
    number: 9,
    romanNumeral: "IX",
    title: "A World Without Witnesses",
    subtitle: "Book III · Act III — Opening Chapter",
    readingMinutes: 5,
    manuscriptStatus: "draft",
    mood: "margin",
    audioTrackId: "world-without-witnesses",
    locationAndTime: "Cedar Path & Secluded Riverside Clearing · Afternoon",
    openingIllustration: ILLUSTRATIONS.ch9RiversideClearing,
    sections: [
      {
        type: "prose",
        id: "ch9-opening-suggestion",
        dropCap: true,
        mood: "margin",
        paragraphs: [
          "Seren was the one who suggested they disappear for an afternoon.",
          "Not disappear in the way soldiers meant it, with horses, disguises, and a route planned for escape.",
          "She meant something considerably less dramatic.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-opening-dialogue",
        mood: "margin",
        exchanges: [
          {
            speaker: "Seren",
            line: "I want to go somewhere nobody knows our names.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch9-wrist-strap",
        mood: "margin",
        paragraphs: ["Kael looked up from fastening the strap around his wrist."],
      },
      {
        type: "dialogue",
        id: "ch9-opening-dialogue-2",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "Is there somewhere like that?" },
          { speaker: "Seren", line: "There must be." },
          { speaker: "Kael", line: "And what would we do there?" },
          { speaker: "Seren", line: "Nothing." },
        ],
      },
      {
        type: "prose",
        id: "ch9-nothing-beat",
        mood: "margin",
        paragraphs: [
          "He considered this with the seriousness of a man being asked to cross an enemy border.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-opening-dialogue-3",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "Nothing?" },
          { speaker: "Seren", line: "Precisely." },
        ],
      },
      {
        type: "prose",
        id: "ch9-path-descent",
        mood: "margin",
        paragraphs: [
          "They left after the morning training ended, taking the narrow path beyond the northern grounds. Seren knew of an old riverside clearing from a journey she had made with her family's delegation. It was far enough from the fortress to escape its noise, but close enough that they could return before evening.",
          "She walked ahead, occasionally turning to make sure he was following.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-path-dialogue",
        mood: "margin",
        exchanges: [
          { speaker: "Seren", line: "You're very quiet." },
          { speaker: "Kael", line: "I am wondering whether this is a trap." },
          {
            speaker: "Seren",
            line: "If it were, I would have chosen a better location.",
          },
          { speaker: "Kael", line: "That is not reassuring." },
        ],
      },
      {
        type: "prose",
        id: "ch9-river-clearing",
        mood: "margin",
        paragraphs: [
          "She laughed.",
          "The path descended through cedar and pine, then opened beside a narrow river. Water moved over smooth stones, catching the sunlight in small, broken pieces. A weathered wooden bridge stood farther downstream. Beyond it, the hills rose into a pale afternoon sky.",
          "There was no training bell. No messenger waiting. No instructor calling their names. Only the river.",
          "Seren set down her cloak and sat on a broad, flat stone.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-clearing-dialogue",
        mood: "margin",
        exchanges: [{ speaker: "Seren", line: "Well?" }],
      },
      {
        type: "prose",
        id: "ch9-kael-looks-around",
        mood: "margin",
        paragraphs: ["Kael looked around."],
      },
      {
        type: "dialogue",
        id: "ch9-clearing-dialogue-2",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "I don't see anything." },
          { speaker: "Seren", line: "That's the point." },
        ],
      },
      {
        type: "prose",
        id: "ch9-bread-and-fruit",
        mood: "margin",
        paragraphs: [
          "He sat beside her. For a while, they watched the water.",
          "Then Seren reached into the small cloth bag she had carried and produced two pieces of bread and a wrapped portion of dried fruit. Kael glanced at the food.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-food-dialogue",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "You planned this." },
          { speaker: "Seren", line: "Of course." },
          { speaker: "Kael", line: "You said we were doing nothing." },
          { speaker: "Seren", line: "Eating is not work." },
          {
            speaker: "Kael",
            line: "I believe that is the first sensible thing you've said today.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch9-food-argument",
        mood: "margin",
        paragraphs: [
          "She handed him a piece of bread.",
          "They ate while arguing about whether the southern provinces made better food than the north. Seren claimed the northern kitchens had mistaken salt for a personality. Kael replied that the southern cooks used so many spices because they were afraid people might taste the actual ingredients.",
          "She threatened to stop sharing her food. He immediately apologised. It was not a particularly convincing apology.",
          "When they had finished, Seren stood and walked towards the riverbank. She crouched, picked up a small flat stone, and threw it across the water. It bounced twice before disappearing. Kael watched.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-stone-skip-dialogue",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "Two." },
          { speaker: "Seren", line: "Two is better than none." },
        ],
      },
      {
        type: "prose",
        id: "ch9-kael-skips-four",
        mood: "margin",
        paragraphs: [
          "He picked up another stone and sent it skipping four times. Seren looked offended.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-stone-skip-dialogue-2",
        mood: "margin",
        exchanges: [
          { speaker: "Seren", line: "Show-off." },
          { speaker: "Kael", line: "You challenged the river." },
          { speaker: "Seren", line: "I did not." },
          { speaker: "Kael", line: "You clearly did." },
        ],
      },
      {
        type: "prose",
        id: "ch9-stone-sinks",
        mood: "margin",
        paragraphs: [
          "She tried again. This time the stone sank immediately. Kael did not laugh. He was learning that some victories were best left unmentioned.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch9-transition-bridge",
        title: "The Old Wooden Bridge",
        mood: "pavilion",
        asset: ILLUSTRATIONS.ch9OldWoodenBridge,
      },
      {
        type: "prose",
        id: "ch9-bridge-walk",
        mood: "pavilion",
        paragraphs: [
          "They wandered along the bank until they reached the old bridge. Its wooden boards creaked beneath their feet. Seren stopped in the middle and rested her hands on the railing.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-bridge-dialogue",
        mood: "pavilion",
        exchanges: [
          {
            speaker: "Seren",
            line: "Do you think people would recognise us here?",
          },
          { speaker: "Kael", line: "Probably not." },
          { speaker: "Seren", line: "Not as House Ashara's daughter?" },
          { speaker: "Kael", line: "Not as a warrior of Veyr." },
        ],
      },
      {
        type: "prose",
        id: "ch9-looks-at-water",
        mood: "pavilion",
        paragraphs: ["She looked towards the water."],
      },
      {
        type: "dialogue",
        id: "ch9-bridge-names",
        mood: "pavilion",
        exchanges: [{ speaker: "Seren", line: "Just Seren?" }],
      },
      {
        type: "prose",
        id: "ch9-stands-beside-her",
        mood: "pavilion",
        paragraphs: ["He stood beside her."],
      },
      {
        type: "dialogue",
        id: "ch9-bridge-names-2",
        mood: "pavilion",
        exchanges: [
          { speaker: "Kael", line: "Just Seren." },
          { speaker: "Seren", line: "And you?" },
          { speaker: "Kael", line: "Kael." },
        ],
      },
      {
        type: "prose",
        id: "ch9-bridge-smile",
        mood: "pavilion",
        paragraphs: [
          "She smiled. It was a small exchange, almost foolish in its simplicity. Yet neither hurried away from it.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch9-transition-leaning-tree",
        title: "Beneath the Leaning Tree",
        mood: "southern",
        asset: ILLUSTRATIONS.ch9UnderTheLeaningTree,
      },
      {
        type: "prose",
        id: "ch9-grass-patch",
        mood: "southern",
        paragraphs: [
          "Back at the clearing, they found a patch of grass beneath a leaning tree. Seren lay back with her hands folded behind her head. Kael sat nearby, looking at the river.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-grass-dialogue",
        mood: "southern",
        exchanges: [
          { speaker: "Seren", line: "You can lie down." },
          { speaker: "Kael", line: "I am comfortable." },
          { speaker: "Seren", line: "You look like you're guarding a fortress." },
          { speaker: "Kael", line: "Someone has to." },
          { speaker: "Seren", line: "From what? The grass?" },
        ],
      },
      {
        type: "prose",
        id: "ch9-watching-clouds",
        mood: "southern",
        paragraphs: [
          "He finally lowered himself beside her. For several minutes, they watched clouds move across the sky. Seren turned her head.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-person-before-position",
        mood: "southern",
        exchanges: [
          { speaker: "Seren", line: "Do you know what I like about this place?" },
          {
            speaker: "Kael",
            line: "That there is no one here to argue with you?",
          },
          {
            speaker: "Seren",
            line: "Wrong. I like that I don't have to explain myself.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch9-kael-looks-at-her",
        mood: "southern",
        paragraphs: ["Kael looked at her."],
      },
      {
        type: "dialogue",
        id: "ch9-person-before-position-2",
        mood: "southern",
        exchanges: [
          {
            speaker: "Seren",
            line: "At home, I'm someone's daughter. Here, I'm expected to become a commander. At the training grounds, I'm a name people have opinions about before I've even spoken.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch9-seren-pauses",
        mood: "southern",
        paragraphs: ["She paused."],
      },
      {
        type: "dialogue",
        id: "ch9-person-before-position-3",
        mood: "southern",
        exchanges: [
          {
            speaker: "Seren",
            line: "I don't mind being those things. I worked for them. But sometimes I want to be a person before I'm a position.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch9-kael-understood",
        mood: "southern",
        paragraphs: ["Kael understood more than he said."],
      },
      {
        type: "dialogue",
        id: "ch9-kael-worthy-reply",
        mood: "southern",
        exchanges: [
          {
            speaker: "Kael",
            line: "I think I have spent so long trying to become someone worthy of my house, that I have forgotten what I would choose if nobody were watching.",
          },
          { speaker: "Seren", line: "Perhaps you should find out." },
          { speaker: "Kael", line: "Perhaps." },
        ],
      },
      {
        type: "prose",
        id: "ch9-hands-resting",
        mood: "southern",
        paragraphs: [
          "She reached for his hand, resting it between them. He let his fingers close around hers. Neither spoke for a while.",
          "The afternoon moved slowly. They talked about small things: the worst meals they had endured, the places they wanted to see, the kind of homes they might one day build. Seren wanted a house with an open courtyard and enough space for a garden. Kael wanted somewhere quiet, with a roof that did not leak.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-architect-banter",
        mood: "southern",
        exchanges: [
          { speaker: "Seren", line: "You have very modest ambitions." },
          { speaker: "Kael", line: "I have realistic ones." },
          { speaker: "Seren", line: "You would be a terrible architect." },
          { speaker: "Kael", line: "You would be an expensive client." },
        ],
      },
      {
        type: "prose",
        id: "ch9-light-softens",
        mood: "southern",
        paragraphs: [
          "She laughed, and he found himself wishing the afternoon would last longer.",
          "Eventually the light began to soften.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-return-dialogue",
        mood: "cedar",
        exchanges: [{ speaker: "Seren", line: "We should return." }],
      },
      {
        type: "prose",
        id: "ch9-squeezes-hand",
        mood: "cedar",
        paragraphs: [
          "Kael nodded, though he did not move immediately. She squeezed his hand.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-come-back-dialogue",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "We can come back." },
          { speaker: "Kael", line: "Will it be the same?" },
          { speaker: "Seren", line: "No. Not exactly." },
        ],
      },
      {
        type: "prose",
        id: "ch9-he-looked-at-her",
        mood: "cedar",
        paragraphs: ["He looked at her."],
      },
      {
        type: "dialogue",
        id: "ch9-still-come-back",
        mood: "cedar",
        exchanges: [{ speaker: "Seren", line: "But we can still come back." }],
      },
      {
        type: "scene-break",
        id: "ch9-break-return",
        motif: "rule",
        label: "Returning to the fortress",
      },
      {
        type: "prose",
        id: "ch9-walk-back-fortress",
        mood: "northern",
        paragraphs: [
          "They gathered their things and began the walk towards the fortress. The path seemed shorter on the way back.",
          "At the edge of the training grounds, the familiar sounds returned: wooden swords, shouted instructions, footsteps against packed earth. Their names would be called again. Their duties would be waiting.",
          "Seren adjusted her cloak.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-edge-training-dialogue",
        mood: "northern",
        exchanges: [
          {
            speaker: "Seren",
            line: "Tomorrow, I have an early training session.",
          },
          { speaker: "Kael", line: "So do I." },
          { speaker: "Seren", line: "Then don't let me distract you." },
          { speaker: "Kael", line: "I wouldn't dream of it." },
        ],
      },
      {
        type: "prose",
        id: "ch9-last-touch",
        mood: "northern",
        paragraphs: [
          "She smiled, knowing perfectly well that he was lying. Before they separated, she touched his hand once more.",
        ],
      },
      {
        type: "dialogue",
        id: "ch9-thank-you-dialogue",
        mood: "northern",
        exchanges: [{ speaker: "Seren", line: "Thank you for coming." }],
      },
      {
        type: "prose",
        id: "ch9-looking-at-path",
        mood: "northern",
        paragraphs: ["Kael looked at the path they had travelled."],
      },
      {
        type: "dialogue",
        id: "ch9-needed-it-too",
        mood: "northern",
        exchanges: [{ speaker: "Kael", line: "I think I needed it too." }],
      },
      {
        type: "prose",
        id: "ch9-closing-fortress",
        mood: "northern",
        paragraphs: [
          "She walked away first. He watched until she disappeared among the buildings, then returned to the training grounds.",
          "Nothing about the fortress had changed. The same voices filled the courtyard. The same banners moved in the wind.",
        ],
      },
    ],
    closingReflection: [
      "But somewhere beyond the cedar path, there was a river that knew neither of their names.",
    ],
    closingLine: "And for a few hours, that had been enough.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-10",
    actSlug: "act-iii",
    number: 10,
    romanNumeral: "X",
    title: "Chapter X — Awaiting Manuscript",
    subtitle: "Act III · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act III (When the Gods Turned Against Us). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act III Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_3_META: ActMeta = {
  id: "act-iii",
  slug: "act-iii",
  number: 3,
  romanNumeral: "III",
  title: "When the Gods Turned Against Us",
  japaneseMotif: "第三幕",
  direction:
    "Conflict, mistakes, misunderstandings, betrayal, separation, and the events that change everything.",
  closingReflection:
    "Act III concludes here before the aftermath of Act IV. Final closing words will be added once the approved manuscript for Act III is complete.",
  manuscriptStatus: "draft",
  chapters: ACT_3_CHAPTERS.map(
    ({
      slug,
      actSlug,
      number,
      romanNumeral,
      title,
      subtitle,
      readingMinutes,
      manuscriptStatus,
    }) => ({
      slug,
      actSlug,
      number,
      romanNumeral,
      title,
      subtitle,
      readingMinutes,
      manuscriptStatus,
    })
  ),
};

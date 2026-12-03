import { ILLUSTRATIONS } from "@/content/illustrations";
import type { ActMeta, ChapterData } from "@/content/types";

export const ACT_2_CHAPTERS: ChapterData[] = [
  {
    slug: "chapter-6",
    actSlug: "act-ii",
    number: 6,
    romanNumeral: "VI",
    title: "The Letters That Outlived the Distance",
    subtitle: "Book II · Act II — The Little Kingdom They Built",
    readingMinutes: 6,
    manuscriptStatus: "draft",
    mood: "northern",
    audioTrackId: "letters-outlived-distance",
    locationAndTime: "Northern Province of Elarion & Southern Province · Winter",
    epigraph: {
      quote:
        "Some distances are measured in miles. Others are measured by how many times a person reaches for a letter that has not yet arrived.",
      attribution: "Book II · Chapter VI",
    },
    openingIllustration: ILLUSTRATIONS.ch6FirstLetter,
    sections: [
      {
        type: "prose",
        id: "ch6-opening-waiting",
        dropCap: true,
        mood: "northern",
        paragraphs: [
          "The first letter arrived three days after Kael had stopped expecting one.",
          "He was returning from the training grounds when a messenger stopped him near the eastern gate.",
        ],
      },
      {
        type: "dialogue",
        id: "ch6-messenger-dialogue-1",
        mood: "northern",
        exchanges: [{ line: "Kael of House Veyr?" }],
      },
      {
        type: "prose",
        id: "ch6-messenger-envelope",
        mood: "northern",
        paragraphs: [
          "Kael turned.",
          "The messenger held out a narrow envelope.",
          "Seven tiny lanterns were drawn across its corner.",
          "Kael recognised the handwriting before he recognised how quickly his hand had moved to take it.",
        ],
      },
      {
        type: "dialogue",
        id: "ch6-messenger-dialogue-2",
        mood: "northern",
        exchanges: [
          { line: "From the south," },
          { line: "I can see that." },
        ],
      },
      {
        type: "prose",
        id: "ch6-messenger-wait",
        mood: "northern",
        paragraphs: ["The messenger waited."],
      },
      {
        type: "dialogue",
        id: "ch6-messenger-dialogue-3",
        mood: "northern",
        exchanges: [
          { line: "Is there something else?" },
          { line: "No, my lord." },
          { line: "Then why are you still standing there?" },
        ],
      },
      {
        type: "prose",
        id: "ch6-pavilion-open",
        mood: "pavilion",
        paragraphs: [
          "The boy hurried away.",
          "Kael carried the letter to the cedar pavilion before opening it.",
          "He had received countless messages before. None had ever made him forget that his fingers were cold.",
        ],
      },
      {
        type: "parchment-note",
        id: "ch6-seren-first-letter",
        heading: "From the South · Marked With Seven Tiny Lanterns",
        sealLabel: "Seren · House Ashara",
        lines: [
          "To the boy who apparently believes silence is a respectable personality,",
          "I have discovered something terrible. The southern kitchens cannot make tea properly. I have complained twice. The cook has informed me that if I continue, I may prepare it myself. I am considering declaring war.",
          "My father still believes I would make an excellent court strategist. I have informed him that a strategist should occasionally be allowed to hold a sword. He disagrees. I disagree more loudly.",
          "Have you continued training, or have you finally admitted that the War of Seven Lanterns is the greatest achievement your northern province has to offer? I am still counting my second victory.",
          "And before you write something unnecessarily serious, yes, I am eating properly. Are you?",
        ],
        signature: "— Seren",
        postscript:
          "P.S. I expect a reply. Do not make me send another messenger just to discover that you have forgotten how to write.",
      },
      {
        type: "prose",
        id: "ch6-kael-reads-first",
        mood: "margin",
        paragraphs: [
          "Kael read it twice.",
          "On the third reading, he began smiling. He stopped immediately, although nobody was there to see him.",
          "That evening, he sat at his desk for nearly an hour. He wrote three different beginnings. The first sounded like a report. The second sounded like a command. The third was simply her name.",
          "Finally, he wrote:",
        ],
      },
      {
        type: "parchment-note",
        id: "ch6-kael-first-reply",
        heading: "Reply From the Northern House",
        sealLabel: "Kael · House Veyr",
        lines: [
          "To the girl preparing to wage war against a teapot,",
          "The northern kitchens are functioning normally. Our tea has not declared independence.",
          "Training continues. I have also discovered that your second victory was largely due to your excessive talking. I will allow you to believe otherwise.",
          "The pavilion is still standing. The board is still there. Your terrible map remains inside the wooden box.",
          "The snow has begun. The cedar looks different now. You would probably complain that everything is too quiet.",
          "I am eating properly. Do not start another argument about it. Return safely.",
        ],
        signature: "— Kael",
      },
      {
        type: "prose",
        id: "ch6-seven-lanterns-corner",
        mood: "margin",
        paragraphs: [
          "He added seven tiny lanterns to the corner. He considered removing them. He didn't.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch6-transition-traditions",
        title: "The Language Between Them",
        mood: "margin",
        asset: ILLUSTRATIONS.ch6LettersApart,
      },
      {
        type: "prose",
        id: "ch6-traditions-prose",
        mood: "margin",
        paragraphs: [
          "Winter passed slowly. The letters did not.",
          "They developed little traditions. Seven lanterns meant a challenge. A cedar leaf meant that something had reminded one of them of the other. A crossed-out sentence meant that the writer had changed their mind.",
          "Seren once sent him a drawing of a sword with flowers growing from its hilt. Kael returned a drawing of a sword sharp enough to cut the flowers. She sent it back with the flowers restored. He kept that one, too.",
          "One afternoon, Seren wrote:",
        ],
      },
      {
        type: "parchment-note",
        id: "ch6-stubborn-boy-note",
        heading: "Afternoon Exchange",
        lines: [
          "Today I saw a little boy trying to carry a sword twice his size. He fell three times and got up four. He reminded me of someone.",
        ],
      },
      {
        type: "prose",
        id: "ch6-kael-replied-label",
        mood: "margin",
        paragraphs: ["Kael replied:"],
      },
      {
        type: "dialogue",
        id: "ch6-stubborn-exchange",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "Was he stubborn?" },
          { speaker: "Seren", line: "Very." },
          {
            speaker: "Kael",
            line: "Then he must have been unpleasant company.",
          },
          { speaker: "Seren", line: "He was. I think you would have liked him." },
        ],
      },
      {
        type: "prose",
        id: "ch6-jokes-reflection",
        mood: "margin",
        paragraphs: [
          "Kael read that last line longer than the others.",
          "Neither had learned to say everything directly. So they placed their feelings between jokes, folded them into ordinary questions, and trusted the other person to find them.",
        ],
      },
      {
        type: "scene-break",
        id: "ch6-break-expectations",
        motif: "petal",
        label: "The things they told no one",
      },
      {
        type: "prose",
        id: "ch6-seren-argument-setup",
        mood: "southern",
        paragraphs: [
          "Not every letter was cheerful.",
          "One evening, Seren argued with her father about the future he had already chosen for her. A position at court. A respectable life. A future shaped by House Ashara's expectations.",
          "She sat by her window and wrote:",
        ],
      },
      {
        type: "parchment-note",
        id: "ch6-seren-honest-letter",
        heading: "Written Beside the Southern Window",
        sealLabel: "Seren",
        lines: [
          "Kael,",
          "Do you ever feel that everyone has already decided who you are supposed to become? Sometimes I think people look at me and see only the things they want me to be. A daughter. A strategist. A respectable woman of Ashara.",
          "I know they care about me. But caring for someone and understanding them are not always the same thing. I wonder whether you understand that.",
        ],
        signature: "— Seren",
      },
      {
        type: "prose",
        id: "ch6-kael-companion-setup",
        mood: "training",
        paragraphs: [
          "In the north, Kael was struggling with his own expectations.",
          "His closest companion found him sitting alone after a difficult training session.",
        ],
      },
      {
        type: "dialogue",
        id: "ch6-companion-talk",
        mood: "training",
        exchanges: [
          {
            line: "You have been staring at that same patch of ground for ten minutes.",
          },
          { line: "I'm thinking." },
          { line: "About the ground?" },
        ],
      },
      {
        type: "prose",
        id: "ch6-kael-ignored",
        mood: "training",
        paragraphs: ["Kael ignored him."],
      },
      {
        type: "dialogue",
        id: "ch6-companion-talk-2",
        mood: "training",
        exchanges: [
          { line: "Is it the girl?" },
          { line: "No." },
          { line: "That was quick." },
        ],
      },
      {
        type: "prose",
        id: "ch6-kael-asked-beat",
        mood: "training",
        paragraphs: ["Kael finally asked:"],
      },
      {
        type: "dialogue",
        id: "ch6-companion-talk-3",
        mood: "training",
        exchanges: [
          {
            line: "Do you ever feel that the life people have planned for you is not necessarily the one you would choose?",
          },
        ],
      },
      {
        type: "prose",
        id: "ch6-companion-softened",
        mood: "training",
        paragraphs: ["His companion's expression softened."],
      },
      {
        type: "dialogue",
        id: "ch6-companion-talk-4",
        mood: "training",
        exchanges: [
          { line: "Often." },
          { line: "And what do you do?" },
          {
            line: "First, I complain. Then I remember that a life is not a sword handed to you by your father. You still have to decide how to hold it.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch6-kael-night-reply-setup",
        mood: "northern",
        paragraphs: ["That night, Kael received Seren's letter. He replied:"],
      },
      {
        type: "parchment-note",
        id: "ch6-kael-honest-reply",
        heading: "Sent South That Night",
        sealLabel: "Kael",
        lines: [
          "Seren,",
          "I do not know what your future should look like. But I know you are not someone who should have to spend her life becoming a person she does not recognise. Do not let anyone convince you that being understood is too much to ask.",
        ],
        signature: "— Kael",
      },
      {
        type: "prose",
        id: "ch6-seren-pillow",
        mood: "southern",
        paragraphs: [
          "When Seren read it, she did not laugh. She folded the paper carefully and placed it beneath her pillow.",
          "It was not a grand declaration. But someone had heard her without trying to correct her. And that was enough.",
        ],
      },
      {
        type: "scene-break",
        id: "ch6-break-delayed",
        motif: "rule",
        label: "The delayed letter",
      },
      {
        type: "prose",
        id: "ch6-delayed-setup",
        mood: "northern",
        paragraphs: [
          "There came a morning when no letter arrived. Then another. Then a third.",
          "Kael told himself that the travelling post was delayed by the weather. His companion eventually caught him looking towards the eastern road.",
        ],
      },
      {
        type: "dialogue",
        id: "ch6-delayed-dialogue-1",
        mood: "northern",
        exchanges: [
          { line: "Expecting someone?" },
          { line: "No." },
          { line: "You're looking at the road." },
          { line: "It's a road. People use it." },
          { line: "Remarkable discovery." },
        ],
      },
      {
        type: "prose",
        id: "ch6-back-to-board",
        mood: "pavilion",
        paragraphs: ["Kael returned to the game board."],
      },
      {
        type: "dialogue",
        id: "ch6-delayed-dialogue-2",
        mood: "pavilion",
        exchanges: [
          { line: "You could simply admit that you miss her," },
          { line: "I don't." },
          {
            line: "Then I suppose you won't mind if I ask the messenger to stop bringing letters from the south.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch6-kael-looked-up",
        mood: "pavilion",
        paragraphs: ["Kael looked up."],
      },
      {
        type: "dialogue",
        id: "ch6-delayed-dialogue-3",
        mood: "pavilion",
        exchanges: [{ line: "Don't." }],
      },
      {
        type: "prose",
        id: "ch6-delayed-arrival",
        mood: "pavilion",
        paragraphs: [
          "His companion laughed.",
          "The letter finally arrived the following afternoon. The southern roads had been damaged by heavy rain. Seren had written:",
        ],
      },
      {
        type: "parchment-note",
        id: "ch6-seren-delayed-letter",
        heading: "Delayed by Southern Rain",
        sealLabel: "Seren · Seven Lanterns",
        lines: [
          "To the boy who has probably accused the weather of stealing his letters,",
          "I am alive. The roads are terrible. My father's household has become convinced that I am incapable of remaining indoors for more than an hour. They may be correct.",
          "I have been thinking about the pavilion. About our games. About how you always pretend to be annoyed when I arrive, despite never leaving before I do.",
          "Letters are rather unfair things. They allow us to speak, but they do not allow us to laugh at the same time.",
          "I miss arguing with you. There. I have written it. You may now spend the next week feeling victorious.",
          "I hope the cedar is still standing. And I hope you are still there.",
        ],
        signature: "— Seren",
        postscript:
          "P.S. I have something to tell you. It is not something I want to write.",
      },
      {
        type: "prose",
        id: "ch6-kael-read-last",
        mood: "cedar",
        paragraphs: ["Kael read the last line twice. Then he wrote a reply."],
      },
      {
        type: "parchment-note",
        id: "ch6-kael-come-tell-me",
        heading: "Dispatched North to South",
        lines: ["Then come and tell me."],
      },
      {
        type: "scene-transition",
        id: "ch6-transition-empty-place",
        title: "A Place at the Table",
        mood: "cedar",
        asset: ILLUSTRATIONS.ch6EmptyPavilion,
      },
      {
        type: "prose",
        id: "ch6-closing-narrative",
        mood: "cedar",
        paragraphs: [
          "The answer came sooner than expected. It contained only a date. Seren would be returning north with the next delegation travelling to Elarion.",
          "Kael placed her letter inside the wooden game-piece box, beside her old map. The box now contained things that had no place in any inventory: a folded map, a few letters, a cedar leaf, seven little drawings of lanterns.",
          "The following afternoon, Kael stood beneath the cedar pavilion. The board was ready. Seven lanterns on each side.",
          "He looked at the empty space across from him. He did not know what Seren wanted to tell him. He only knew that he wanted to hear it from her. And somewhere in the southern province, Seren was preparing to travel north.",
          "Kael closed the wooden box.",
          "Then, for reasons he would never explain to his companion, he left the pavilion door open. Just in case.",
        ],
      },
    ],
    closingReflection: [
      "Kael had once believed that distance was a matter of geography. A mountain range. A river. A road that took too many days to cross. He knew better now.",
      "Distance was the space between receiving a letter and being able to answer it. It was the disappointment of seeing a messenger arrive without the handwriting you had begun to recognise. And sometimes, distance was simply an empty place across a wooden board.",
      "But letters had a strange way of surviving things. They travelled through rain. They crossed mountains. They carried jokes, complaints, questions and words their writers could not yet say aloud.",
      "And slowly, without either of them noticing when it began, the distance between two kingdoms became the place where two people learned to know each other.",
    ],
    closingLine: "Kael left the pavilion door open. Just in case.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-7",
    actSlug: "act-ii",
    number: 7,
    romanNumeral: "VII",
    title: "Chapter VII — Awaiting Manuscript",
    subtitle: "Act II · Subsequent Chapter Slot",
    manuscriptStatus: "awaiting-manuscript",
    introduction:
      "Reserved subsequent chapter within Act II (The Little Kingdom They Built). Awaiting approved manuscript.",
    sections: [],
    closingLine: "End of Act II Manuscript Slots — Awaiting Approved Manuscript.",
    isFinalInAct: true,
  },
];

export const ACT_2_META: ActMeta = {
  id: "act-ii",
  slug: "act-ii",
  number: 2,
  romanNumeral: "II",
  title: "The Little Kingdom They Built",
  japaneseMotif: "第二幕",
  direction:
    "Friendship, letters, secret meetings, growing affection, and the private world they create.",
  epigraph:
    "Some distances are measured in miles. Others are measured by how many times a person reaches for a letter that has not yet arrived.",
  epigraphAttribution: "Book II · Act II",
  closingReflection:
    "Act II concludes here before the turning point of Act III. Final closing words will be added once the approved manuscript for Act II is complete.",
  manuscriptStatus: "draft",
  chapters: ACT_2_CHAPTERS.map(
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

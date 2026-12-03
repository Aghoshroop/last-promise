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
    title: "The Hours We Stole from Time",
    subtitle: "Book II · Act II — The Little Kingdom They Built",
    readingMinutes: 5,
    manuscriptStatus: "draft",
    mood: "northern",
    audioTrackId: "hours-stole-from-time",
    locationAndTime: "Northern Fortress Courtyard & Cedar Pavilion · Morning to Dusk",
    openingIllustration: ILLUSTRATIONS.ch7Reunion,
    sections: [
      {
        type: "prose",
        id: "ch7-opening-gate",
        dropCap: true,
        mood: "northern",
        paragraphs: [
          "The southern delegation arrived on a clear morning when the first spring thaw had begun to soften the frost along the courtyard stones.",
          "Kael had known the date for several days. He had also known, with absolute certainty, that he would not wait at the eastern gate.",
          "He was simply passing by it. Along the sunlit wall. At the exact hour the delegation was expected.",
          "His companion, carrying two wooden practice staves under one arm, noticed at once.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-companion-tease",
        mood: "northern",
        exchanges: [
          { line: "Interesting." },
          { speaker: "Kael", line: "What?" },
          {
            line: "Nothing. I was just admiring how coincidental your morning has become.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch7-delegation-enters",
        mood: "northern",
        paragraphs: [
          "Kael ignored him and kept his eyes on the archway.",
          "The heavy timber doors swung inward. Horses, pack mules, attendants, travelling guards in travel-stained cloaks and several elders of House Ashara moved steadily through the courtyard in a clatter of hooves and harnesses.",
          "Then Kael saw her.",
          "Seren swung down from her bay mare with an easy, practised motion, pulled off her leather riding gloves and looked around the unfamiliar stone walls.",
          "For a moment, across the noise of grooms and shouted orders, their eyes met.",
          "She smiled. Not the sharp, triumphant smile she used when winning an argument. Something quieter, as though the sight of him standing stubbornly beside the wall had settled something she had been carrying all the way from the south.",
          "Kael crossed the courtyard.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-reunion-dialogue",
        mood: "northern",
        exchanges: [
          { speaker: "Kael", line: "You took your time." },
          { speaker: "Seren", line: "I travelled across two provinces." },
          { speaker: "Kael", line: "Still." },
          { speaker: "Seren", line: "Did you miss me?" },
          { speaker: "Kael", line: "No." },
          { speaker: "Seren", line: "Then I suppose I can return south." },
        ],
      },
      {
        type: "prose",
        id: "ch7-seren-turns",
        mood: "northern",
        paragraphs: ["She turned slightly, tucking her gloves into her belt."],
      },
      {
        type: "dialogue",
        id: "ch7-reunion-closing-line",
        mood: "northern",
        exchanges: [{ speaker: "Kael", line: "You're not going anywhere." }],
      },
      {
        type: "prose",
        id: "ch7-reunion-laughter",
        mood: "northern",
        paragraphs: [
          "Seren laughed—the same bright, unapologetic sound that had once startled half the northern training yard—and suddenly the months between them seemed considerably shorter.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch7-scene-ii-board",
        title: "The Board Remembers",
        mood: "pavilion",
        asset: ILLUSTRATIONS.ch7SevenLanternsAgain,
      },
      {
        type: "prose",
        id: "ch7-pavilion-return",
        mood: "pavilion",
        paragraphs: [
          "They found their way to the cedar pavilion that afternoon, away from the formality of welcoming halls and elders.",
          "The wooden board was still there on the low table, its corners warmed by slanted mountain light. The seven lanterns were arranged along each edge exactly as Kael had left them.",
          "Seren knelt onto the straw mat and inspected the carved pieces with her fingertips.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-board-dialogue-1",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "You kept it." },
          { speaker: "Kael", line: "It belongs to the pavilion." },
          { speaker: "Seren", line: "Of course." },
        ],
      },
      {
        type: "prose",
        id: "ch7-map-question-beat",
        mood: "pavilion",
        paragraphs: ["She looked up at him, one eyebrow raised."],
      },
      {
        type: "dialogue",
        id: "ch7-board-dialogue-2",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "You kept my map, too?" },
          { speaker: "Kael", line: "Possibly." },
          { speaker: "Seren", line: "Possibly?" },
          { speaker: "Kael", line: "It was useful." },
        ],
      },
      {
        type: "prose",
        id: "ch7-seren-smiled",
        mood: "pavilion",
        paragraphs: ["Seren smiled, pleased enough not to press further."],
      },
      {
        type: "dialogue",
        id: "ch7-board-dialogue-3",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "I knew you liked it." },
          { speaker: "Kael", line: "Don't become unbearable." },
          { speaker: "Seren", line: "Too late." },
        ],
      },
      {
        type: "prose",
        id: "ch7-game-start",
        mood: "pavilion",
        paragraphs: [
          "They began their game. Seren moved her forward flank first without consulting the board for more than two seconds. Kael immediately frowned.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-game-dialogue",
        mood: "pavilion",
        exchanges: [
          { speaker: "Kael", line: "That's a terrible move." },
          { speaker: "Seren", line: "You haven't even thought about it." },
          { speaker: "Kael", line: "I don't need to." },
          { speaker: "Seren", line: "Then you won't mind losing." },
        ],
      },
      {
        type: "prose",
        id: "ch7-game-trap",
        mood: "pavilion",
        paragraphs: [
          "The game continued through shifting shadows under the cedar eaves. Mid-match, she deliberately sacrificed a carved rider in a move that seemed entirely foolish. Kael countered cleanly—and noticed three turns too late that the gap she had left open led straight behind his seventh lantern.",
          "He stared at the board, resting his chin against one hand. Seren leaned back onto her palms.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-game-concession",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "Still think my strategy is terrible?" },
          {
            speaker: "Kael",
            direction: "sighing",
            line: "Unfortunately, you've improved.",
          },
          { speaker: "Seren", line: "Say it properly." },
          { speaker: "Kael", line: "No." },
          { speaker: "Seren", line: "Kael." },
          { speaker: "Kael", line: "You're a better opponent than before." },
        ],
      },
      {
        type: "prose",
        id: "ch7-seren-accepts",
        mood: "pavilion",
        paragraphs: ["Seren tilted her head, weighing the concession."],
      },
      {
        type: "dialogue",
        id: "ch7-game-end-line",
        mood: "pavilion",
        exchanges: [{ speaker: "Seren", line: "I'll accept it." }],
      },
      {
        type: "scene-break",
        id: "ch7-break-market",
        motif: "petal",
        label: "An afternoon without a plan",
      },
      {
        type: "prose",
        id: "ch7-wandering-prose",
        mood: "southern",
        paragraphs: [
          "They left the pavilion after packing the pieces away. Neither had decided where to go.",
          "They wandered along the edge of the outer training grounds, argued vigorously about the overly salted broth being served at the delegation's quarters, and drifted down toward a small timber-roofed market outside the lower fortress gate.",
          "At a corner stall smelling of roasted grain and honey, Seren bought a warm folded sweet wrapped in dried leaf. Kael watched her take the first bite.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-sweet-dialogue",
        mood: "southern",
        exchanges: [
          { speaker: "Seren", line: "What?" },
          { speaker: "Kael", line: "Nothing." },
          { speaker: "Seren", line: "You're staring." },
          {
            speaker: "Kael",
            line: "I'm wondering how someone can be so particular about tea and still eat that.",
          },
          { speaker: "Seren", line: "It's perfectly good." },
          { speaker: "Kael", line: "It looks dangerous." },
          { speaker: "Seren", line: "Would you like some?" },
          { speaker: "Kael", line: "No." },
        ],
      },
      {
        type: "prose",
        id: "ch7-sweet-bite",
        mood: "southern",
        paragraphs: [
          "She held it out toward him anyway until refusing became more trouble than agreeing. Kael broke off a corner and took a small bite. Seren waited with expectant amusement.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-sweet-verdict",
        mood: "southern",
        exchanges: [{ speaker: "Seren", line: "Well?" }],
      },
      {
        type: "prose",
        id: "ch7-kael-looked-away",
        mood: "southern",
        paragraphs: ["He looked away toward the stalls."],
      },
      {
        type: "dialogue",
        id: "ch7-sweet-acceptable",
        mood: "southern",
        exchanges: [{ speaker: "Kael", line: "It's acceptable." }],
      },
      {
        type: "prose",
        id: "ch7-walking-prose",
        mood: "southern",
        paragraphs: [
          "She laughed under her breath.",
          "They continued walking up the cobbled incline. They talked about winter training drills, small absurdities inside their respective households, the mud along the southern roads and whether northern clouds ever moved properly. Nothing particularly important. And somehow, neither wanted the conversation to end.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch7-scene-iv-cedar",
        title: "The Things That Changed",
        mood: "margin",
        asset: ILLUSTRATIONS.ch7AfternoonTogether,
      },
      {
        type: "prose",
        id: "ch7-afternoon-softens",
        mood: "margin",
        paragraphs: [
          "Later, they returned to sit on the wooden edge of the pavilion beneath the cedar, a handful of stray game pieces resting between them on the planks. The late-afternoon light had begun to soften into pale gold.",
          "Seren looked back toward the quiet table.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-quiet-dialogue-1",
        mood: "margin",
        exchanges: [
          { speaker: "Seren", line: "Do you know what I found strange?" },
          { speaker: "Kael", line: "What?" },
          {
            speaker: "Seren",
            line: "After writing to someone for so long, you begin to imagine how everything will feel when you finally see them again.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch7-kael-listened",
        mood: "margin",
        paragraphs: ["Kael listened without interrupting."],
      },
      {
        type: "dialogue",
        id: "ch7-quiet-dialogue-2",
        mood: "margin",
        exchanges: [
          {
            speaker: "Seren",
            line: "And then they arrive, and you realise you don't actually need to imagine it.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch7-cedar-leaf-beat",
        mood: "margin",
        paragraphs: [
          "She reached down and picked up a dry fallen cedar leaf from the boards.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-quiet-dialogue-3",
        mood: "margin",
        exchanges: [{ speaker: "Seren", line: "I missed this place." }],
      },
      {
        type: "prose",
        id: "ch7-kael-looks-pavilion",
        mood: "margin",
        paragraphs: ["Kael looked towards the empty pavilion table."],
      },
      {
        type: "dialogue",
        id: "ch7-quiet-dialogue-4",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "So did I." },
          { speaker: "Seren", line: "The place?" },
          { speaker: "Kael", line: "No." },
        ],
      },
      {
        type: "prose",
        id: "ch7-familiar-quiet",
        mood: "margin",
        paragraphs: [
          "She smiled softly, turning the cedar leaf between her fingers. Neither said anything for a while. For two people who had spent months filling pages across two provinces, the quiet did not feel uncomfortable. It felt familiar.",
        ],
      },
      {
        type: "scene-break",
        id: "ch7-break-evening-bell",
        motif: "seal",
        label: "Just a little longer",
      },
      {
        type: "prose",
        id: "ch7-evening-bell",
        mood: "cedar",
        paragraphs: [
          "The deep evening bell eventually sounded from the upper watchtower of the fortress. Seren stood and brushed stray cedar needles from her cloak.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-evening-goodbye",
        mood: "cedar",
        exchanges: [{ speaker: "Seren", line: "I should return." }],
      },
      {
        type: "prose",
        id: "ch7-she-turns-back",
        mood: "cedar",
        paragraphs: [
          "Kael nodded. He did not ask her to stay.",
          "She took a few steps down the path before turning back.",
        ],
      },
      {
        type: "dialogue",
        id: "ch7-tomorrow-dialogue",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "Tomorrow?" },
          { speaker: "Kael", line: "Tomorrow." },
          { speaker: "Seren", line: "Don't be late." },
          { speaker: "Kael", line: "I was here before you arrived today." },
          { speaker: "Seren", line: "Exactly. Don't make a habit of it." },
        ],
      },
      {
        type: "prose",
        id: "ch7-closing-ordinary-afternoon",
        mood: "cedar",
        paragraphs: [
          "She walked away, laughing softly into the dusk air. Kael remained beneath the cedar until the edge of her cloak disappeared beyond the courtyard wall.",
          "The afternoon had been ordinary. There had been no grand celebration, no battlefield victory, no extraordinary promise. Only a game, a shared sweet, several unnecessary arguments and a conversation that had lasted longer than either intended.",
          "Yet when Kael returned to the fortress stone steps, he found himself already thinking about tomorrow.",
        ],
      },
    ],
    closingReflection: [
      "Once, he had measured his days by training schedules and the progress of his sword.",
      "Now, somewhere between one afternoon and the next, he had begun measuring them by the possibility of seeing her again.",
      "And that frightened him a little. Not because it was unpleasant.",
    ],
    closingLine: "Because he had begun to care how much it mattered.",
    isFinalInAct: false,
  },
  {
    slug: "chapter-8",
    actSlug: "act-ii",
    number: 8,
    romanNumeral: "VIII",
    title: "The First Truth Neither Could Hide",
    subtitle: "Book II · Act II — The Little Kingdom They Built",
    readingMinutes: 6,
    manuscriptStatus: "draft",
    mood: "pavilion",
    audioTrackId: "first-truth-neither-could-hide",
    locationAndTime: "The Cedar Pavilion & Stone Path · Morning to Dusk",
    openingIllustration: ILLUSTRATIONS.ch8CedarConversation,
    sections: [
      {
        type: "prose",
        id: "ch8-morning-argument",
        dropCap: true,
        mood: "pavilion",
        paragraphs: [
          "The morning began with an argument.",
          "It was, by now, almost a tradition.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-lantern-argument",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "You moved my lantern." },
        ],
      },
      {
        type: "prose",
        id: "ch8-board-glance",
        mood: "pavilion",
        paragraphs: ["Kael looked at the wooden board between them."],
      },
      {
        type: "dialogue",
        id: "ch8-lantern-argument-2",
        mood: "pavilion",
        exchanges: [
          { speaker: "Kael", line: "I moved nothing." },
          { speaker: "Seren", line: "You moved the eastern lantern." },
          { speaker: "Kael", line: "It was in the way." },
          { speaker: "Seren", line: "It was exactly where I put it." },
          {
            speaker: "Kael",
            line: "Then perhaps you put it in the wrong place.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-seren-laughs-morning",
        mood: "pavilion",
        paragraphs: ["Seren stared at him for a moment before laughing."],
      },
      {
        type: "dialogue",
        id: "ch8-lantern-argument-3",
        mood: "pavilion",
        exchanges: [
          {
            speaker: "Seren",
            line: "You have become remarkably difficult since I last saw you.",
          },
          { speaker: "Kael", line: "I was difficult before." },
          {
            speaker: "Seren",
            line: "Yes. But now you have confidence to accompany it.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-pavilion-quiet",
        mood: "pavilion",
        paragraphs: [
          "The cedar pavilion was quiet except for their voices and the occasional rustle of leaves overhead. The seven-lantern board lay between them, its little wooden armies arranged for another battle neither seemed particularly interested in finishing.",
          "Seren leaned forward and studied the board.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-ambition-setup",
        mood: "pavilion",
        exchanges: [
          {
            speaker: "Seren",
            line: "You know, I have been thinking about something.",
          },
          { speaker: "Kael", line: "That sounds dangerous." },
          { speaker: "Seren", line: "It usually is." },
        ],
      },
      {
        type: "prose",
        id: "ch8-moves-before-ambition",
        mood: "pavilion",
        paragraphs: [
          "She moved one of her pieces. Kael followed with his own.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-ambition-declaration",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", line: "I want to lead my own company one day." },
        ],
      },
      {
        type: "prose",
        id: "ch8-kael-hand-pauses",
        mood: "pavilion",
        paragraphs: ["His hand paused above the board."],
      },
      {
        type: "dialogue",
        id: "ch8-ambition-elaboration",
        mood: "pavilion",
        exchanges: [
          {
            speaker: "Seren",
            line: "Not advise someone else's decisions. Not sit behind a commander and explain what he should have noticed. I want to make the decisions myself. I want the people under my command to know that I will stand beside them, not simply send them where I am unwilling to go.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-kael-considers",
        mood: "pavilion",
        paragraphs: ["Kael considered her words."],
      },
      {
        type: "dialogue",
        id: "ch8-ambition-response",
        mood: "pavilion",
        exchanges: [
          { speaker: "Kael", line: "That sounds like you." },
          { speaker: "Seren", line: "Is that approval?" },
          { speaker: "Kael", line: "It is an observation." },
          { speaker: "Seren", line: "You are terrible at compliments." },
          { speaker: "Kael", line: "I have never claimed otherwise." },
        ],
      },
      {
        type: "prose",
        id: "ch8-seren-serious-smile",
        mood: "pavilion",
        paragraphs: [
          "She smiled, but there was something serious beneath it.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-father-expectations",
        mood: "pavilion",
        exchanges: [
          {
            speaker: "Seren",
            line: "My father thinks I should remain at court. He says I could influence more people from there.",
          },
          { speaker: "Kael", line: "And what do you think?" },
          {
            speaker: "Seren",
            line: "I think I have spent enough of my life being told where I would be most useful.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-board-silence",
        mood: "pavilion",
        paragraphs: [
          "Kael looked at the board again.",
          "For a while, neither spoke.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-hope-you-get-it",
        mood: "pavilion",
        exchanges: [
          { speaker: "Kael", line: "I hope you get it." },
          { speaker: "Seren", line: "You do?" },
          { speaker: "Kael", line: "Why wouldn't I?" },
          {
            speaker: "Seren",
            line: "Most people would tell me it is difficult. That the world does not make room for women who refuse to stay where they are placed.",
          },
          {
            speaker: "Kael",
            line: "Most people aren't very good at understanding what you want.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-simple-certainty",
        mood: "pavilion",
        paragraphs: [
          "She looked at him.",
          "He had said it without ceremony. No grand declaration, no attempt to impress her. Just a simple certainty.",
          "And somehow, that made it matter more.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-you-have-changed",
        mood: "pavilion",
        exchanges: [
          { speaker: "Seren", direction: "quietly", line: "You have changed." },
          { speaker: "Kael", line: "Have I?" },
          {
            speaker: "Seren",
            line: "You used to answer everything with a sword.",
          },
          { speaker: "Kael", line: "I still can." },
          { speaker: "Seren", line: "Unfortunately, I know." },
        ],
      },
      {
        type: "prose",
        id: "ch8-game-end-to-walk",
        mood: "pavilion",
        paragraphs: [
          "He smiled.",
          "They returned to the game. Seren won, though Kael insisted that the final move had been a questionable interpretation of the rules.",
          "She left him arguing with an empty board while she walked towards the old stone steps beyond the pavilion.",
          "He followed.",
        ],
      },
      {
        type: "scene-transition",
        id: "ch8-transition-walk",
        title: "Along the Stone Path",
        mood: "margin",
        asset: ILLUSTRATIONS.ch8AfternoonWalk,
      },
      {
        type: "prose",
        id: "ch8-walk-opening",
        mood: "margin",
        paragraphs: [
          "The afternoon had grown gentle. Sunlight rested across the training grounds, and the distant sound of practice swords reached them in uneven bursts. They walked without choosing a destination.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-another-life-dialogue",
        mood: "margin",
        exchanges: [
          {
            speaker: "Seren",
            line: "Do you ever wonder what you would be doing if you had never become a warrior?",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-kael-takes-time",
        mood: "margin",
        paragraphs: ["Kael took his time answering."],
      },
      {
        type: "dialogue",
        id: "ch8-another-life-2",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "I never really imagined another life." },
          { speaker: "Seren", line: "That isn't an answer." },
          { speaker: "Kael", line: "It is the only one I have." },
          { speaker: "Seren", line: "Then imagine one." },
        ],
      },
      {
        type: "prose",
        id: "ch8-glance-mountains",
        mood: "margin",
        paragraphs: ["He glanced at her."],
      },
      {
        type: "dialogue",
        id: "ch8-another-life-3",
        mood: "margin",
        exchanges: [
          { speaker: "Kael", line: "You ask difficult questions." },
          { speaker: "Seren", line: "I have been told." },
        ],
      },
      {
        type: "prose",
        id: "ch8-looked-towards-mountains",
        mood: "margin",
        paragraphs: ["He looked towards the mountains."],
      },
      {
        type: "dialogue",
        id: "ch8-build-a-house",
        mood: "margin",
        exchanges: [
          {
            speaker: "Kael",
            line: "Perhaps I would have built something. A house, maybe. Somewhere quiet.",
          },
          { speaker: "Seren", line: "You? Building a house?" },
          {
            speaker: "Kael",
            line: "I can hold a sword. I can probably hold a hammer.",
          },
          { speaker: "Seren", line: "I would pay to see that." },
          { speaker: "Kael", line: "I would charge you for watching." },
        ],
      },
      {
        type: "prose",
        id: "ch8-laughter-fades",
        mood: "margin",
        paragraphs: [
          "She laughed.",
          "Then the laughter faded naturally, leaving something quieter between them.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-seren-confession",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "Kael?" },
          { speaker: "Kael", line: "Yes?" },
          {
            speaker: "Seren",
            line: "When I was in the south, I kept thinking about what I would tell you when I returned.",
          },
          {
            speaker: "Seren",
            line: "Not important things. Sometimes it was something ridiculous. A meal I hated. A horse that refused to move. Something my father said that made me want to throw a cup across the room.",
          },
          { speaker: "Kael", line: "That would have been an expensive letter." },
          { speaker: "Seren", line: "I considered it." },
        ],
      },
      {
        type: "prose",
        id: "ch8-did-not-look-away",
        mood: "cedar",
        paragraphs: ["He smiled, but she did not look away."],
      },
      {
        type: "dialogue",
        id: "ch8-seren-confession-2",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Seren",
            line: "And then I realised that I wasn't writing because I had news. I was writing because I wanted you to be the person who knew it.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-wind-cedar",
        mood: "cedar",
        paragraphs: [
          "Kael said nothing.",
          "Seren looked down at the path.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-seren-confession-3",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "I don't know when that happened." },
        ],
      },
      {
        type: "prose",
        id: "ch8-kael-remembers-box",
        mood: "cedar",
        paragraphs: [
          "The wind moved through the cedar branches above them.",
          "Kael remembered the letters folded inside his wooden box. The small lanterns drawn in their corners. The map she had given him. The afternoons he had begun waiting for without admitting it.",
          "He had spent months pretending that these were ordinary things.",
          "They no longer felt ordinary.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-kael-confession",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Kael",
            line: "When your letters stopped arriving for a while, I kept checking the post.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-seren-looked-up",
        mood: "cedar",
        paragraphs: ["Seren looked up."],
      },
      {
        type: "dialogue",
        id: "ch8-kael-confession-2",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Kael",
            line: "I told myself it was because I was expecting a message about the delegation.",
          },
          { speaker: "Seren", line: "Were you?" },
          { speaker: "Kael", line: "No." },
        ],
      },
      {
        type: "prose",
        id: "ch8-uncertain-smile",
        mood: "cedar",
        paragraphs: ["Her smile was small, almost uncertain."],
      },
      {
        type: "dialogue",
        id: "ch8-kael-confession-3",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Kael",
            line: "And when I saw you at the eastern gate, I forgot what I had planned to say.",
          },
          { speaker: "Seren", line: "You said I took my time." },
          { speaker: "Kael", line: "I had planned something better." },
          { speaker: "Seren", line: "I'm glad you didn't say it." },
        ],
      },
      {
        type: "prose",
        id: "ch8-he-laughed-softly",
        mood: "cedar",
        paragraphs: [
          "He laughed softly.",
          "For a moment, neither of them tried to make the conversation easier.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-kael-truth",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Kael",
            line: "I don't know what this is. I don't know what to call it. But when something happens, you're the person I want to tell. And when you're not here, I notice the space you've left.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-seren-listened",
        mood: "cedar",
        paragraphs: ["Seren listened without interrupting."],
      },
      {
        type: "dialogue",
        id: "ch8-kael-truth-2",
        mood: "cedar",
        exchanges: [
          {
            speaker: "Kael",
            line: "I think that I have been trying not to understand it.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-bell-rings",
        mood: "cedar",
        paragraphs: ["She stepped a little closer."],
      },
      {
        type: "dialogue",
        id: "ch8-seren-too",
        mood: "cedar",
        exchanges: [{ speaker: "Seren", line: "I think I have too." }],
      },
      {
        type: "prose",
        id: "ch8-no-declaration",
        mood: "cedar",
        paragraphs: [
          "There was no sudden embrace. No declaration made beneath a perfect sky. The world did not stop moving for them.",
          "Somewhere behind the training grounds, a bell rang.",
          "Seren looked towards it, then back at him.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-bell-dialogue",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "We should return." },
          { speaker: "Kael", line: "In a moment." },
        ],
      },
      {
        type: "scene-transition",
        id: "ch8-transition-hand",
        title: "Beneath the Cedar",
        mood: "cedar",
        asset: ILLUSTRATIONS.ch8UnderTheCedar,
      },
      {
        type: "prose",
        id: "ch8-hands-joined",
        mood: "cedar",
        paragraphs: [
          "She nodded.",
          "They stood together beneath the cedar, close enough that their shoulders almost touched.",
          "Then Seren reached for his hand.",
          "Not dramatically. Not as though she were asking permission to change their lives.",
          "Simply because she wanted to.",
          "Kael looked down at their hands, then at her.",
          "He did not pull away.",
          "For the first time, neither of them tried to turn the moment into a joke.",
          "The walk back was quieter than the walk out. But it was not an uncomfortable silence. Something had been spoken, and neither needed to take it back.",
          "At the pavilion, Seren collected her cloak.",
        ],
      },
      {
        type: "dialogue",
        id: "ch8-farewell-dialogue",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "Tomorrow?" },
          { speaker: "Kael", line: "Tomorrow." },
        ],
      },
      {
        type: "prose",
        id: "ch8-paused-at-steps",
        mood: "cedar",
        paragraphs: ["She paused at the steps."],
      },
      {
        type: "dialogue",
        id: "ch8-farewell-dialogue-2",
        mood: "cedar",
        exchanges: [
          { speaker: "Seren", line: "And Kael?" },
          { speaker: "Kael", line: "Yes?" },
          {
            speaker: "Seren",
            line: "Don't spend the whole evening pretending this conversation never happened.",
          },
        ],
      },
      {
        type: "prose",
        id: "ch8-he-smiled-farewell",
        mood: "cedar",
        paragraphs: ["He smiled."],
      },
      {
        type: "dialogue",
        id: "ch8-farewell-dialogue-3",
        mood: "cedar",
        exchanges: [{ speaker: "Kael", line: "I wouldn't dare." }],
      },
      {
        type: "prose",
        id: "ch8-closing-paragraphs",
        mood: "cedar",
        paragraphs: [
          "She gave him a look that suggested she knew better, then disappeared along the path.",
          "Kael remained beneath the cedar.",
          "He had once believed that a warrior's greatest strength was the ability to leave everything behind when duty called.",
        ],
      },
    ],
    closingReflection: [
      "Now he was beginning to understand that there were things he did not want to leave behind.",
    ],
    closingLine: "And for once, he did not try to convince himself otherwise.",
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

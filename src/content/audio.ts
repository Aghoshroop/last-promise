import type { AudioTrackMeta } from "./types";

export const AUDIO_TRACKS: AudioTrackMeta[] = [
  {
    id: "northern-childhood",
    title: "Northern Childhood",
    subtitle: "Chapter I · The Boy Who Made a Promise to the Sword",
    moodDescription:
      "Soft shakuhachi-inspired flute, sparse strings, and cold mountain stillness",
    src: "/audio/novel/northern-childhood.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "southern-spirit",
    title: "The Girl Who Refused to Bow",
    subtitle: "Chapter II · House of Ashara",
    moodDescription:
      "Delicate koto-inspired plucked strings and warm, curious southern flute",
    src: "/audio/novel/southern-spirit.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "seven-lanterns",
    title: "War of Seven Lanterns",
    subtitle: "Chapter III · A Game Neither Intended to Lose",
    moodDescription:
      "Measured low traditional percussion, focused plucked interplay, and deep strings",
    src: "/audio/novel/seven-lanterns.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "margin-afternoons",
    title: "Name in the Margin",
    subtitle: "Chapter IV · The Name Written in the Margin",
    moodDescription:
      "Quiet late-afternoon strings and warm unhurried plucked resonance",
    src: "/audio/novel/margin-afternoons.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "cedar-letter",
    title: "Beneath the Cedar",
    subtitle: "Chapter V · The Message Beneath the Cedar",
    moodDescription:
      "Slow emotional strings, solitary flute motif, and quiet anticipation",
    src: "/audio/novel/cedar-letter.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "letters-outlived-distance",
    title: "Letters That Outlived the Distance",
    subtitle: "Act II · Chapter VI",
    moodDescription:
      "Gentle plucked strings, sparse flute, and warm, slightly melancholic atmospheric texture",
    src: "/audio/novel/letters-outlived-distance.mp3",
    durationLabel: "0:34 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "hours-stole-from-time",
    title: "The Hours We Stole from Time",
    subtitle: "Act II · Chapter VII",
    moodDescription:
      "Warm plucked strings, light flute, gentle rhythmic movement, and subtle hopeful atmosphere",
    src: "/audio/novel/hours-stole-from-time.mp3",
    durationLabel: "0:32 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "first-truth-neither-could-hide",
    title: "The First Truth Neither Could Hide",
    subtitle: "Act II · Chapter VIII",
    moodDescription:
      "Intimate, warm, quietly emotional plucked strings, soft felt-piano texture, and restrained flute",
    src: "/audio/novel/first-truth-neither-could-hide.mp3",
    durationLabel: "0:36 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
  {
    id: "world-without-witnesses",
    title: "A World Without Witnesses",
    subtitle: "Act III · Chapter IX",
    moodDescription:
      "Peaceful, reflective acoustic plucked strings, gentle flute, and soft riverside breeze",
    src: "/audio/novel/world-without-witnesses.mp3",
    durationLabel: "0:35 loop",
    sourceAttribution:
      "Original instrumental synthesis composed for The Last Promise of Two Warriors",
    license: "Original Project Asset (All Rights Reserved to Author)",
  },
];

export const AMBIENT_WIND_TRACK: AudioTrackMeta = {
  id: "ambient-cedar-wind",
  title: "Mountain Cedar Wind",
  subtitle: "Optional Environmental Layer",
  moodDescription: "Soft filtered mountain wind beneath cedar boughs",
  src: "/audio/novel/ambient-cedar-wind.mp3",
  durationLabel: "0:32 loop",
  sourceAttribution:
    "Original ambient synthesis composed for The Last Promise of Two Warriors",
  license: "Original Project Asset (All Rights Reserved to Author)",
};

export function getAudioTrackById(id?: string): AudioTrackMeta {
  return (
    AUDIO_TRACKS.find((track) => track.id === id) ?? AUDIO_TRACKS[0]
  );
}

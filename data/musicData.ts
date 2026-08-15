export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
}

export const BG_TRACKS: Track[] = [
  {
    id: "m1",
    title: "Track 01 — Cyber Ambient",
    artist: "PPTS Soundscapes",
    src: "/bg-music/m1.mp3",
  },
  {
    id: "m2",
    title: "Track 02 — Synth Chill",
    artist: "PPTS Soundscapes",
    src: "/bg-music/m2.mp3",
  },
  {
    id: "m3",
    title: "Track 03 — Deep Focus",
    artist: "PPTS Soundscapes",
    src: "/bg-music/m3.mp3",
  },
];

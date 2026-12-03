"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AMBIENT_WIND_TRACK,
  AUDIO_TRACKS,
  getAudioTrackById,
} from "@/content/audio";
import type { AudioTrackMeta } from "@/content/types";

export type PlaybackStatus = "stopped" | "playing" | "paused" | "blocked";

interface AtmosphericAudioContextValue {
  currentTrack: AudioTrackMeta;
  suggestedTrackId: string | null;
  setSuggestedTrackId: (trackId: string | null) => void;
  playbackStatus: PlaybackStatus;
  volume: number;
  muted: boolean;
  ambientEnabled: boolean;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  togglePlay: () => Promise<void>;
  selectTrack: (trackId: string, startPlaying?: boolean) => Promise<void>;
  setVolume: (value: number) => void;
  toggleMute: () => void;
  toggleAmbient: () => Promise<void>;
  silenceAll: () => void;
}

const AtmosphericAudioContext =
  createContext<AtmosphericAudioContextValue | null>(null);

const AUDIO_PREFS_KEY = "last-promise-audio-prefs";

interface StoredAudioPrefs {
  volume?: number;
  muted?: boolean;
  ambientEnabled?: boolean;
}

export function AtmosphericAudioProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [selectedTrackId, setSelectedTrackId] =
    useState<string>("northern-childhood");
  const [suggestedTrackId, setSuggestedTrackIdState] = useState<string | null>(
    null
  );
  const [playbackStatus, setPlaybackStatus] =
    useState<PlaybackStatus>("stopped");
  const [volume, setVolumeState] = useState<number>(0.45);
  const [muted, setMuted] = useState<boolean>(false);
  const [ambientEnabled, setAmbientEnabled] = useState<boolean>(false);
  const [panelOpen, setPanelOpen] = useState<boolean>(false);

  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  // Load persisted volume/mute/ambient preferences (never auto-plays)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredAudioPrefs;
        if (typeof parsed.volume === "number") {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setVolumeState(Math.min(1, Math.max(0, parsed.volume)));
        }
        if (typeof parsed.muted === "boolean") {
          setMuted(parsed.muted);
        }
        if (typeof parsed.ambientEnabled === "boolean") {
          setAmbientEnabled(parsed.ambientEnabled);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const persistPrefs = useCallback(
    (next: { volume?: number; muted?: boolean; ambientEnabled?: boolean }) => {
      try {
        const payload: StoredAudioPrefs = {
          volume: next.volume ?? volume,
          muted: next.muted ?? muted,
          ambientEnabled: next.ambientEnabled ?? ambientEnabled,
        };
        window.localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage restrictions
      }
    },
    [volume, muted, ambientEnabled]
  );

  // Sync volume & mute to active audio elements
  useEffect(() => {
    if (musicAudioRef.current) {
      musicAudioRef.current.volume = muted ? 0 : volume;
      musicAudioRef.current.muted = muted;
    }
    if (ambientAudioRef.current) {
      ambientAudioRef.current.volume = muted ? 0 : Math.min(1, volume * 0.55);
      ambientAudioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const ensureMusicElement = useCallback(
    (track: AudioTrackMeta) => {
      if (!musicAudioRef.current) {
        const audio = new Audio();
        audio.loop = true;
        audio.preload = "none";
        audio.volume = muted ? 0 : volume;
        audio.muted = muted;
        musicAudioRef.current = audio;
      }
      const el = musicAudioRef.current;
      if (!el.src.endsWith(track.src)) {
        el.src = track.src;
      }
      return el;
    },
    [muted, volume]
  );

  const ensureAmbientElement = useCallback(() => {
    if (!ambientAudioRef.current) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = "none";
      audio.src = AMBIENT_WIND_TRACK.src;
      audio.volume = muted ? 0 : Math.min(1, volume * 0.55);
      audio.muted = muted;
      ambientAudioRef.current = audio;
    }
    return ambientAudioRef.current;
  }, [muted, volume]);

  const setSuggestedTrackId = useCallback(
    (trackId: string | null) => {
      setSuggestedTrackIdState(trackId);
      // Only align track automatically when playback is stopped (never interrupts active playback)
      if (trackId && playbackStatus === "stopped") {
        setSelectedTrackId(trackId);
      }
    },
    [playbackStatus]
  );

  const togglePlay = useCallback(async () => {
    const track = getAudioTrackById(selectedTrackId);
    const el = ensureMusicElement(track);

    if (playbackStatus === "playing") {
      el.pause();
      ambientAudioRef.current?.pause();
      setPlaybackStatus("paused");
      return;
    }

    try {
      await el.play();
      if (ambientEnabled) {
        const amb = ensureAmbientElement();
        await amb.play().catch(() => {});
      }
      setPlaybackStatus("playing");
    } catch {
      setPlaybackStatus("blocked");
    }
  }, [
    selectedTrackId,
    playbackStatus,
    ambientEnabled,
    ensureMusicElement,
    ensureAmbientElement,
  ]);

  const selectTrack = useCallback(
    async (trackId: string, startPlaying = true) => {
      const track = getAudioTrackById(trackId);
      setSelectedTrackId(track.id);

      const wasPlaying = playbackStatus === "playing";
      if (musicAudioRef.current) {
        musicAudioRef.current.pause();
      }

      if (startPlaying || wasPlaying) {
        const el = ensureMusicElement(track);
        try {
          el.currentTime = 0;
          await el.play();
          setPlaybackStatus("playing");
        } catch {
          setPlaybackStatus("blocked");
        }
      }
    },
    [playbackStatus, ensureMusicElement]
  );

  const setVolume = useCallback(
    (value: number) => {
      const clamped = Math.min(1, Math.max(0, value));
      setVolumeState(clamped);
      if (clamped > 0 && muted) {
        setMuted(false);
        persistPrefs({ volume: clamped, muted: false });
      } else {
        persistPrefs({ volume: clamped });
      }
    },
    [muted, persistPrefs]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      persistPrefs({ muted: next });
      return next;
    });
  }, [persistPrefs]);

  const toggleAmbient = useCallback(async () => {
    const next = !ambientEnabled;
    setAmbientEnabled(next);
    persistPrefs({ ambientEnabled: next });

    if (next && playbackStatus === "playing") {
      const amb = ensureAmbientElement();
      await amb.play().catch(() => {});
    } else if (!next && ambientAudioRef.current) {
      ambientAudioRef.current.pause();
    }
  }, [ambientEnabled, playbackStatus, ensureAmbientElement, persistPrefs]);

  const silenceAll = useCallback(() => {
    if (musicAudioRef.current) {
      musicAudioRef.current.pause();
      musicAudioRef.current.currentTime = 0;
    }
    if (ambientAudioRef.current) {
      ambientAudioRef.current.pause();
      ambientAudioRef.current.currentTime = 0;
    }
    setAmbientEnabled(false);
    setPlaybackStatus("stopped");
    persistPrefs({ ambientEnabled: false });
  }, [persistPrefs]);

  // Clean up only when provider unmounts (app close)
  useEffect(() => {
    return () => {
      musicAudioRef.current?.pause();
      ambientAudioRef.current?.pause();
    };
  }, []);

  const currentTrack = getAudioTrackById(selectedTrackId);

  return (
    <AtmosphericAudioContext.Provider
      value={{
        currentTrack,
        suggestedTrackId,
        setSuggestedTrackId,
        playbackStatus,
        volume,
        muted,
        ambientEnabled,
        panelOpen,
        setPanelOpen,
        togglePlay,
        selectTrack,
        setVolume,
        toggleMute,
        toggleAmbient,
        silenceAll,
      }}
    >
      {children}
    </AtmosphericAudioContext.Provider>
  );
}

export function useAtmosphericAudio() {
  const ctx = useContext(AtmosphericAudioContext);
  if (!ctx) {
    return {
      currentTrack: AUDIO_TRACKS[0],
      suggestedTrackId: null,
      setSuggestedTrackId: () => {},
      playbackStatus: "stopped" as PlaybackStatus,
      volume: 0.45,
      muted: false,
      ambientEnabled: false,
      panelOpen: false,
      setPanelOpen: () => {},
      togglePlay: async () => {},
      selectTrack: async () => {},
      setVolume: () => {},
      toggleMute: () => {},
      toggleAmbient: async () => {},
      silenceAll: () => {},
    };
  }
  return ctx;
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { CINEMA_EASE, MOTION_DURATION } from "@/components/motion/primitives";
import { useAtmosphericAudio } from "@/components/novel/AtmosphericAudioContext";
import { AMBIENT_WIND_TRACK, AUDIO_TRACKS } from "@/content/audio";

/**
 * Unobtrusive, reader-initiated audio player control.
 * - On desktop (md+): discreet bottom-right margin pill + panel
 * - On mobile (< md): triggered cleanly from the masthead Sound button (zero floating overlap over prose)
 */
export function AtmosphericAudioPlayer() {
  const prefersReduced = useReducedMotion();
  const {
    currentTrack,
    suggestedTrackId,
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
  } = useAtmosphericAudio();

  const isPlaying = playbackStatus === "playing";
  const hasSuggestedSwitch =
    suggestedTrackId && suggestedTrackId !== currentTrack.id;

  useEffect(() => {
    if (!panelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanelOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [panelOpen, setPanelOpen]);

  const statusLabel =
    playbackStatus === "playing"
      ? muted
        ? "Muted"
        : "Playing"
      : playbackStatus === "paused"
        ? "Paused"
        : playbackStatus === "blocked"
          ? "Tap Play"
          : "Silent";

  return (
    <div className="fixed right-3 top-[62px] z-40 md:top-auto md:right-6 md:bottom-6">
      {/* Compact Desktop Margin Pill (hidden on mobile; mobile uses masthead button) */}
      <div className="hidden items-center gap-1.5 rounded-sm border border-antique-gold/35 bg-ink-deep/95 p-1 shadow-xl md:flex">
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={
            isPlaying
              ? `Pause soundtrack: ${currentTrack.title}`
              : `Play soundtrack: ${currentTrack.title}`
          }
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-ink-soft px-2.5 text-antique-gold transition-colors hover:bg-ink-elevated active:bg-ink-elevated"
        >
          {isPlaying ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <rect x="5" y="4" width="3.5" height="12" rx="0.5" />
              <rect x="11.5" y="4" width="3.5" height="12" rx="0.5" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M6 4.25L15.5 10L6 15.75V4.25Z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => setPanelOpen(!panelOpen)}
          aria-expanded={panelOpen}
          aria-controls="atmospheric-audio-panel"
          className="flex min-h-[44px] max-w-[210px] flex-col items-start justify-center rounded-sm px-2.5 py-1 text-left transition-colors hover:bg-ink-soft active:bg-ink-soft"
        >
          <span className="max-w-full truncate font-ui text-[10px] font-medium uppercase tracking-[0.16em] text-antique-gold">
            Sound · {statusLabel}
          </span>
          <span className="max-w-full truncate font-prose text-xs text-ivory">
            {currentTrack.title}
          </span>
        </button>
      </div>

      {/* Expandable Audio Control Panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.section
            id="atmospheric-audio-panel"
            role="dialog"
            aria-label="Atmospheric audio controls"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: MOTION_DURATION.nav, ease: CINEMA_EASE }}
            className="w-[min(92vw,340px)] rounded-sm border border-antique-gold/35 bg-ink-deep p-4 shadow-2xl md:absolute md:right-0 md:bottom-[58px]"
          >
            <div className="flex items-start justify-between gap-2 border-b border-ivory/10 pb-3">
              <div className="min-w-0">
                <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-antique-gold">
                  Score · {statusLabel}
                </p>
                <p className="truncate font-display text-lg font-medium text-ivory">
                  {currentTrack.title}
                </p>
                <p className="mt-0.5 font-ui text-[11px] leading-snug text-muted-text">
                  {currentTrack.moodDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close audio controls"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm border border-ivory/15 bg-ink-soft font-ui text-xs text-ivory hover:border-antique-gold/50"
              >
                ✕
              </button>
            </div>

            {hasSuggestedSwitch && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-sm border border-antique-gold/30 bg-crimson/15 px-3 py-2">
                <span className="font-ui text-[11px] text-parchment">
                  Chapter theme available
                </span>
                <button
                  type="button"
                  onClick={() => void selectTrack(suggestedTrackId, true)}
                  className="min-h-[36px] rounded-sm border border-antique-gold/50 bg-ink-soft px-2.5 py-1 font-ui text-[10px] uppercase tracking-[0.14em] text-ivory hover:bg-ink-elevated"
                >
                  Switch
                </button>
              </div>
            )}

            {/* Playback & Mute Controls */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void togglePlay()}
                className="min-h-[44px] rounded-sm border border-antique-gold/60 bg-crimson/85 px-3 py-2 font-ui text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-crimson-bright"
              >
                {isPlaying ? "Pause Score" : "Play Score"}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-pressed={muted}
                className="min-h-[44px] rounded-sm border border-ivory/15 bg-ink-soft px-3 py-2 font-ui text-xs font-medium tracking-wide text-parchment transition-colors hover:border-antique-gold/45"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>

            {/* Volume Slider */}
            <div className="mt-3">
              <div className="flex items-center justify-between font-ui text-[11px] text-muted-text">
                <label htmlFor="novel-audio-volume">Volume</label>
                <span>{muted ? "0%" : `${Math.round(volume * 100)}%`}</span>
              </div>
              <div className="flex min-h-[44px] items-center">
                <input
                  id="novel-audio-volume"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => setVolume(Number(e.target.value) / 100)}
                  className="h-2 w-full cursor-pointer accent-antique-gold"
                />
              </div>
            </div>

            {/* Optional Ambient Wind Toggle */}
            <button
              type="button"
              onClick={() => void toggleAmbient()}
              aria-pressed={ambientEnabled}
              className={`mt-1 flex min-h-[44px] w-full items-center justify-between rounded-sm border px-3 py-2 text-left font-ui text-xs transition-colors ${
                ambientEnabled
                  ? "border-antique-gold/55 bg-ink-elevated text-ivory"
                  : "border-ivory/12 bg-ink-soft/60 text-muted-text hover:text-ivory"
              }`}
            >
              <span>{AMBIENT_WIND_TRACK.title}</span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-antique-gold">
                {ambientEnabled ? "On" : "Off"}
              </span>
            </button>

            {/* Track List */}
            <div className="mt-3 border-t border-ivory/10 pt-3">
              <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.18em] text-muted-text">
                Chronicle Instrumental Themes
              </p>
              <ul className="max-h-40 space-y-1 overflow-y-auto pr-1">
                {AUDIO_TRACKS.map((track) => {
                  const active = track.id === currentTrack.id;
                  return (
                    <li key={track.id}>
                      <button
                        type="button"
                        onClick={() => void selectTrack(track.id, true)}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left font-ui text-xs transition-colors ${
                          active
                            ? "border border-antique-gold/45 bg-crimson/20 text-ivory"
                            : "text-muted-text hover:bg-ink-soft hover:text-ivory"
                        }`}
                      >
                        <span className="truncate">{track.title}</span>
                        <span className="shrink-0 text-[10px] text-antique-gold">
                          {active && isPlaying ? "Playing" : track.durationLabel}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Turn All Sound Off + Licensing */}
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-ivory/10 pt-3">
              <p className="font-ui text-[10px] leading-tight text-muted-text">
                {currentTrack.sourceAttribution}
              </p>
              <button
                type="button"
                onClick={silenceAll}
                className="min-h-[44px] shrink-0 rounded-sm border border-ivory/15 px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.14em] text-rose hover:border-crimson hover:text-ivory"
              >
                Turn Off
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}

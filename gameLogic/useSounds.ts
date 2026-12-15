import type { AudioPlayer } from "expo-audio";
import { createAudioPlayer } from "expo-audio";
import { useEffect, useRef, useState } from "react";

import failSoundFile from "@/assets/sounds/fail.mp3";
import keySound from "@/assets/sounds/key.mp3";
import shuffleSound from "@/assets/sounds/shuffle.mp3";
import successChime from "@/assets/sounds/success-chime.mp3";
import trumpetsSound from "@/assets/sounds/trumpets.mp3";
import warningSoundFile from "@/assets/sounds/warning.mp3";
import { useAppStore } from "@/store";

export const useSounds = () => {
  // 🎮 Game sounds
  const flipSound = useRef<AudioPlayer | null>(null);
  const successSound = useRef<AudioPlayer | null>(null);
  const warningSound = useRef<AudioPlayer | null>(null);
  const keyPressSound = useRef<AudioPlayer | null>(null);
  // 🏁 Game Over sounds
  const trumpetSound = useRef<AudioPlayer | null>(null);
  const failSound = useRef<AudioPlayer | null>(null);

  const [isGameLoaded, setIsGameLoaded] = useState(false);
  const [isGameOverLoaded, setIsGameOverLoaded] = useState(false);

  const keyboardSoundEnabled = useAppStore(
    (state) => state.keyboardSoundEnabled,
  );

  /* =========================
     GAME SOUNDS
  ========================== */

  const loadGameSounds = () => {
    try {
      flipSound.current = createAudioPlayer(shuffleSound);
      successSound.current = createAudioPlayer(successChime);
      warningSound.current = createAudioPlayer(warningSoundFile);
      keyPressSound.current = createAudioPlayer(keySound);
      setIsGameLoaded(true);
    } catch (e) {
      console.log("Error loading game sounds:", e);
    }
  };

  const unloadGameSounds = () => {
    flipSound.current?.remove();
    flipSound.current = null;
    successSound.current?.remove();
    successSound.current = null;
    warningSound.current?.remove();
    warningSound.current = null;
    keyPressSound.current?.remove();
    keyPressSound.current = null;
    setIsGameLoaded(false);
  };

  /* =========================
     GAME OVER SOUNDS
  ========================== */

  const loadGameOverSounds = () => {
    try {
      trumpetSound.current = createAudioPlayer(trumpetsSound);
      failSound.current = createAudioPlayer(failSoundFile);
      setIsGameOverLoaded(true);
    } catch (e) {
      console.log("Error loading game over sounds:", e);
    }
  };

  const unloadGameOverSounds = () => {
    trumpetSound.current?.remove();
    trumpetSound.current = null;
    failSound.current?.remove();
    failSound.current = null;
    setIsGameOverLoaded(false);
  };

  /* =========================
     SAFE PLAY
  ========================== */

  const safePlay = async (sound: AudioPlayer | null, isLoaded: boolean) => {
    if (!sound || !isLoaded || !keyboardSoundEnabled) return;
    try {
      await sound.seekTo(0);
      sound.play();
    } catch (e) {
      console.log("Sound playback error:", e);
    }
  };

  const playFlip = () => safePlay(flipSound.current, isGameLoaded);
  const playSuccess = () => safePlay(successSound.current, isGameLoaded);
  const playWarning = () => safePlay(warningSound.current, isGameLoaded);
  const playKeyPress = () => safePlay(keyPressSound.current, isGameLoaded);
  const playTrumpet = () => safePlay(trumpetSound.current, isGameOverLoaded);
  const playFail = () => safePlay(failSound.current, isGameOverLoaded);

  useEffect(() => {
    return () => {
      unloadGameSounds();
      unloadGameOverSounds();
    };
  }, []);

  return {
    // game
    loadGameSounds,
    unloadGameSounds,
    playFlip,
    playSuccess,
    playWarning,
    isGameLoaded,

    // game over
    loadGameOverSounds,
    unloadGameOverSounds,
    playTrumpet,
    playFail,
    isGameOverLoaded,
    playKeyPress,
  };
};

import type { AudioPlayer } from "expo-audio";
import { createAudioPlayer } from "expo-audio";
import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import bgSoundFile from "@/assets/sounds/bg.mp3";
import buttonSoundFile from "@/assets/sounds/button.mp3";

type AudioContextType = {
  play: () => void;
  stop: () => void;
  setVolume: (value: number) => void;
  isPlaying: boolean;
  playButtonSound: () => Promise<void>;
};

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const bgSound = useRef<AudioPlayer | null>(null);
  const buttonSound = useRef<AudioPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const bg = createAudioPlayer(bgSoundFile);
    bg.loop = true;
    bg.volume = 0.5;

    const btn = createAudioPlayer(buttonSoundFile);
    btn.volume = 1.0;

    bgSound.current = bg;
    buttonSound.current = btn;

    return () => {
      bg.remove();
      btn.remove();
    };
  }, []);

  const play = () => {
    if (!bgSound.current || bgSound.current.playing) return;
    bgSound.current.play();
    setIsPlaying(true);
  };

  const stop = () => {
    if (!bgSound.current || !bgSound.current.playing) return;
    bgSound.current.pause();
    setIsPlaying(false);
  };

  const setVolume = (value: number) => {
    if (!bgSound.current) return;
    bgSound.current.volume = value;
  };

  const playButtonSound = async () => {
    if (!buttonSound.current) return;
    try {
      await buttonSound.current.seekTo(0);
      buttonSound.current.play();
    } catch (e) {
      console.log("Button sound error:", e);
    }
  };

  return (
    <AudioContext.Provider
      value={{ play, stop, setVolume, isPlaying, playButtonSound }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used inside AudioProvider");
  }
  return context;
};

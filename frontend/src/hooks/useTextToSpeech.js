import { useState, useCallback, useRef, useEffect } from 'react';
import api from '../api/axios';

const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef(new Audio());
  const [error, setError] = useState(null);

  useEffect(() => {
    const audio = audioRef.current;
    
    const handleStart = () => setIsSpeaking(true);
    const handleEnd = () => setIsSpeaking(false);
    const handleError = (e) => {
      console.error('Audio playback error:', e);
      setIsSpeaking(false);
      setError('Failed to play audio');
    };

    audio.addEventListener('play', handleStart);
    audio.addEventListener('ended', handleEnd);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('play', handleStart);
      audio.removeEventListener('ended', handleEnd);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const speak = useCallback(
    async (text, voice = 'alloy') => {
      if (!text) return;

      try {
        setIsSpeaking(true);
        setError(null);

        // Fetch audio from backend
        const response = await api.post('/tts', 
          { text, voice }, 
          { responseType: 'blob' }
        );

        const audioBlob = response.data;
        const audioUrl = URL.createObjectURL(audioBlob);

        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.src = audioUrl;
          await audioRef.current.play();
        }
      } catch (err) {
        console.error('TTS Hook Error:', err);
        setError(err.response?.data?.message || 'Failed to generate speech');
        setIsSpeaking(false);
      }
    },
    []
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    isSupported: true, // OpenAI TTS is handled backend, so effectively always supported if internet exists
    error,
  };
};

export default useTextToSpeech;

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface VoiceNarrationProps {
  text: string;
  className?: string;
}

export const VoiceNarration: React.FC<VoiceNarrationProps> = ({ text, className = "" }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { language, t } = useLanguage();

  useEffect(() => {
    // Cancel any ongoing speech when component unmounts or text changes
    return () => {
      speechSynthesis.cancel();
      setIsPlaying(false);
    };
  }, [text]);

  const handleVoiceNarration = async () => {
    if (isPlaying) {
      // Stop narration
      speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);

    try {
      // Cancel any existing speech
      speechSynthesis.cancel();

      // Wait for voices to load
      let voices = speechSynthesis.getVoices();
      if (voices.length === 0) {
        await new Promise(resolve => {
          speechSynthesis.addEventListener('voiceschanged', resolve, { once: true });
        });
        voices = speechSynthesis.getVoices();
      }

      // Find appropriate voice for the language
      let selectedVoice = null;
      
      // Language-specific voice selection
      switch (language) {
        case 'hi':
          selectedVoice = voices.find(voice => 
            voice.lang.includes('hi-IN') || voice.lang.includes('hi')
          );
          break;
        case 'ta':
          selectedVoice = voices.find(voice => 
            voice.lang.includes('ta-IN') || voice.lang.includes('ta')
          );
          break;
        case 'or':
          selectedVoice = voices.find(voice => 
            voice.lang.includes('or-IN') || voice.lang.includes('or')
          );
          break;
        default:
          selectedVoice = voices.find(voice => 
            voice.lang.includes('en-US') || voice.lang.includes('en')
          );
      }

      // Fallback to any available voice
      if (!selectedVoice && voices.length > 0) {
        selectedVoice = voices[0];
      }

      const utterance = new SpeechSynthesisUtterance(text);
      
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      utterance.onstart = () => {
        setIsPlaying(true);
        setIsLoading(false);
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setIsLoading(false);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setIsLoading(false);
      };

      speechSynthesis.speak(utterance);

    } catch (error) {
      console.error('Voice narration failed:', error);
      setIsPlaying(false);
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleVoiceNarration}
      variant={isPlaying ? "default" : "outline"}
      size="sm"
      className={`${isPlaying ? "bg-gradient-heritage" : ""} ${className}`}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
      ) : isPlaying ? (
        <VolumeX className="h-4 w-4 mr-2" />
      ) : (
        <Volume2 className="h-4 w-4 mr-2" />
      )}
      {isLoading ? t('common.loading') : isPlaying ? t('site.stopAudio') : t('site.listen')}
    </Button>
  );
};
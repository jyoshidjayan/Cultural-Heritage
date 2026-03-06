import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const FeedbackWidget = () => {
  const { t } = useLanguage();
  
  const handleFeedbackClick = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSeJPxNzV-KD7O-YOhXbbEdWegdFD3ysieDzbFor3bKjhTh15g/viewform?usp=header', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleFeedbackClick}
        className="rounded-full p-4 bg-gradient-heritage hover:shadow-heritage shadow-lg"
        size="icon"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="sr-only">{t('common.feedback')}</span>
      </Button>
    </div>
  );
};
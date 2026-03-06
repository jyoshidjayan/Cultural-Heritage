import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border/50 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {t('footer.about')}
          </h3>
          <p className="text-muted-foreground">
            {t('footer.contact')}
          </p>
        </div>
      </div>
    </footer>
  );
};
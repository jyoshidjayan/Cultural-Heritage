import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Globe, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSelector } from "@/components/LanguageSelector";
import { HeraldSlideshow } from "@/components/HeraldSlideshow";
import { Footer } from "@/components/Footer";
import { FeedbackWidget } from "@/components/FeedbackWidget";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { IndiaMap } from "@/components/IndiaMap";

const Home = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-marble">
      {/* Header */}
      <header className="relative z-10 p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-heritage rounded-xl flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-heritage bg-clip-text text-transparent">
              Cultural Heritage of India
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2"
          >
            <LanguageSelector />
            <ThemeToggle />
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 pb-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-7xl font-bold mb-6 bg-gradient-heritage bg-clip-text text-transparent leading-tight">
            {t('home.title')}
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            {t('home.subtitle')}
          </p>
          
          <Link to="/explore">
            <Button 
              size="lg" 
              className="bg-gradient-heritage hover:shadow-heritage text-lg px-8 py-4 rounded-xl group transition-heritage"
            >
              {t('home.exploreAR')}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <HeraldSlideshow />
        </motion.div>

        {/* Interactive Map */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-heritage bg-clip-text text-transparent">
              Explore Heritage Sites
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover India's magnificent heritage sites on this interactive map. Click on any marker to explore detailed information about each site.
            </p>
          </div>
          <IndiaMap />
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <Card className="group hover:shadow-heritage transition-heritage border-border/50">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-royal rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Globe className="h-8 w-8 text-white" />
              </div>
               <h3 className="text-xl font-semibold mb-4 text-foreground">{t('home.360Tours')}</h3>
               <p className="text-muted-foreground leading-relaxed">
                 {t('home.360ToursDesc')}
               </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-royal transition-heritage border-border/50">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-sunset rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Camera className="h-8 w-8 text-white" />
              </div>
               <h3 className="text-xl font-semibold mb-4 text-foreground">{t('home.3DModels')}</h3>
               <p className="text-muted-foreground leading-relaxed">
                 {t('home.3DModelsDesc')}
               </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-heritage transition-heritage border-border/50">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-heritage rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
               <h3 className="text-xl font-semibold mb-4 text-foreground">{t('home.historicalContext')}</h3>
               <p className="text-muted-foreground leading-relaxed">
                 {t('home.historicalContextDesc')}
               </p>
            </CardContent>
          </Card>
        </motion.div>

      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
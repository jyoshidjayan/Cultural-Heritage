import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, Info, Star, Maximize, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Scene3D } from "@/components/Scene3D";
import { ARViewer } from "@/components/ARViewer";
import { VoiceNarration } from "@/components/VoiceNarration";
import { FullscreenViewer } from "@/components/FullscreenViewer";
import { getHeritageSiteById } from "@/data/heritageSites";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMemo } from "react";

const SiteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const site = getHeritageSiteById(id || "");

  // Get site descriptions in current language
  const siteDescription = useMemo(() => {
    const key = `sites.${site?.id?.replace('-', '')}.description` as keyof typeof t;
    const translated = t(key);
    return translated !== key ? translated : site?.fullDescription || "";
  }, [site, t, language]);

  // Get site title in current language  
  const siteTitle = useMemo(() => {
    const key = `sites.${site?.id?.replace('-', '')}.title` as keyof typeof t;
    const translated = t(key);
    return translated !== key ? translated : site?.name || "";
  }, [site, t, language]);

  useEffect(() => {
    if (!site) {
      toast({
        title: "Heritage Site Not Found",
        description: "The requested heritage site could not be found.",
        variant: "destructive",
      });
    }
  }, [site, toast]);

  // Get model component for fullscreen
  const getModelComponent = (siteId: string) => {
    // Import the actual 3D scene component from Scene3D
    const Scene3DComponent = () => <Scene3D site={site} />;
    return Scene3DComponent;
  };

  if (!site) {
    return (
      <div className="min-h-screen bg-gradient-marble flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Heritage Site Not Found</h1>
          <Link to="/explore">
            <Button>Back to Exploration</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-marble">
      {/* Header */}
      <header className="relative z-10 p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link to="/explore">
              <Button variant="outline" size="icon" className="border-border bg-card hover:bg-muted">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="text-xl md:text-2xl font-bold text-foreground truncate max-w-[55vw] md:max-w-none">
              {siteTitle}
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pb-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden mb-8 shadow-heritage">
            <img
              src={site.image}
              alt={site.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 md:left-6 md:right-auto text-white">
              <h2 className="text-2xl md:text-4xl font-bold mb-2 bg-gradient-heritage bg-clip-text text-transparent break-words max-w-[90%]">
                {siteTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/90">
                <div className="flex items-center min-w-0">
                  <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm md:text-base truncate max-w-[65vw] md:max-w-none">{site.location}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="text-sm md:text-base">{site.period}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3D Model Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <Card className="border-border/50 shadow-soft">
            <CardContent className="p-4 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg md:text-2xl font-bold text-foreground">Interactive 3D Model</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => setIsFullscreenOpen(true)}
                    variant="outline"
                    size="sm"
                  >
                    <Maximize className="h-4 w-4 mr-2" />
                    {t('site.fullscreen')}
                  </Button>
                  <Badge variant="secondary" className="bg-gradient-heritage text-primary-foreground">
                    <Star className="h-4 w-4 mr-1" />
                    360° Exploration
                  </Badge>
                </div>
              </div>
              <Scene3D site={site} />
              <ARViewer site={site} />
              <p className="text-xs md:text-sm text-muted-foreground mt-4 text-center">
                Click and drag to rotate • Scroll to zoom • Right-click to pan
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="border-border/50 shadow-soft">
              <CardContent className="p-4 md:p-8">
                <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-foreground flex items-center">
                <Info className="h-6 w-6 mr-2 text-primary" />
                {t('site.historicalOverview')}
              </h3>
                  <VoiceNarration text={siteDescription} />
                </div>
                
                <p className="text-foreground leading-relaxed text-base md:text-lg break-words">
                  {siteDescription}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-4 md:space-y-6"
          >
            {/* Quick Facts */}
            <Card className="border-border/50 shadow-soft">
              <CardContent className="p-4 md:p-6">
                <h4 className="text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4">{t('site.quickFacts')}</h4>
                <div className="space-y-3">
                  {site.facts.map((fact, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground leading-relaxed break-words">{fact}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Location Info */}
            <Card className="border-border/50 shadow-soft">
              <CardContent className="p-4 md:p-6">
                <h4 className="text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4">{t('site.locationDetails')}</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-foreground">Address</p>
                    <p className="text-sm text-muted-foreground break-words">{site.location}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-foreground">{t('site.period')}</p>
                    <p className="text-sm text-muted-foreground">{site.period}</p>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-foreground">Coordinates</p>
                    <p className="text-xs text-muted-foreground break-all">
                      {site.coordinates.lat}°N, {site.coordinates.lng}°E
                    </p>
                  </div>
                  <Separator />
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => window.open(`https://maps.google.com/?q=${site.coordinates.lat},${site.coordinates.lng}`)}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {t('site.viewOnMap')}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Explore More */}
            <Card className="border-border/50 shadow-soft bg-gradient-heritage">
              <CardContent className="p-4 md:p-6 text-center">
                <h4 className="text-lg md:text-xl font-bold text-primary-foreground mb-2 md:mb-3">
                  {t('site.exploreMore')}
                </h4>
                <p className="text-primary-foreground/90 text-sm mb-3 md:mb-4">
                  Discover other magnificent heritage sites across India
                </p>
                <Link to="/explore">
                  <Button variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">
                    View All Sites
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        
        {/* Fullscreen Viewer */}
        <FullscreenViewer
          site={site}
          ModelComponent={getModelComponent(site.id)}
          isOpen={isFullscreenOpen}
          onClose={() => setIsFullscreenOpen(false)}
        />
      </main>
    </div>
  );
};

export default SiteDetail;
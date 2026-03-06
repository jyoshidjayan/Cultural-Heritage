import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heritageSites } from "@/data/heritageSites";
import { useNavigate } from "react-router-dom";

export const HeraldSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heritageSites.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heritageSites.length) % heritageSites.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heritageSites.length);
  };

  const handleImageClick = () => {
    navigate(`/site/${heritageSites[currentIndex].id}`);
  };

  return (
    <div className="relative h-[55vh] md:h-[70vh] overflow-hidden rounded-2xl shadow-heritage">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={heritageSites[currentIndex].image}
            alt={heritageSites[currentIndex].name}
            className="w-full h-full object-cover cursor-pointer"
            onClick={handleImageClick}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <motion.div
          key={`content-${currentIndex}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-heritage bg-clip-text text-transparent">
            {heritageSites[currentIndex].name}
          </h2>
          <p className="text-xl opacity-90 mb-1">{heritageSites[currentIndex].location}</p>
          <p className="text-lg opacity-75 mb-4">{heritageSites[currentIndex].period}</p>
          <p className="text-base max-w-2xl opacity-80 leading-relaxed">
            {heritageSites[currentIndex].shortDescription}
          </p>
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="outline"
        size="icon"
        onClick={goToPrevious}
        className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 bg-white/15 border-white/25 hover:bg-white/25 text-white rounded-full p-3 md:p-2 shadow-lg"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        onClick={goToNext}
        className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 bg-white/15 border-white/25 hover:bg-white/25 text-white rounded-full p-3 md:p-2 shadow-lg"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {heritageSites.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? "bg-white shadow-lg scale-110" 
                : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
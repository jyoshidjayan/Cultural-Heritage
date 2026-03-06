import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { heritageSites } from '@/data/heritageSites';
import { MapPin } from 'lucide-react';

const MAPBOX_TOKEN = 'key'


export const IndiaMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [78.9629, 20.5937], // Center of India
      zoom: 4.5,
      pitch: 0,
    });

    // Add markers for heritage sites
    heritageSites.forEach((site) => {
      // Create a custom marker element
      const markerElement = document.createElement('div');
      markerElement.className = 'heritage-marker';
      markerElement.style.cssText = `
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, #8B4513, #D2691E);
        border: 2px solid white;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
      `;
      
      // Add icon
      const icon = document.createElement('div');
      icon.innerHTML = '🏛️';
      icon.style.fontSize = '12px';
      markerElement.appendChild(icon);

      // Add hover effects
      markerElement.addEventListener('mouseenter', () => {
        markerElement.style.transform = 'scale(1.2)';
        markerElement.style.boxShadow = '0 4px 12px rgba(0,0,0,0.4)';
      });
      
      markerElement.addEventListener('mouseleave', () => {
        markerElement.style.transform = 'scale(1)';
        markerElement.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)';
      });

      // Create marker and add click event
      const marker = new mapboxgl.Marker(markerElement)
        .setLngLat([site.coordinates.lng, site.coordinates.lat])
        .addTo(map.current!);

      markerElement.addEventListener('click', () => {
        navigate(`/site/${site.id}`);
      });

      // Add popup on hover
      const popup = new mapboxgl.Popup({
        offset: 25,
        closeButton: false,
        closeOnClick: false,
      }).setHTML(`
        <div class="p-2">
          <h3 class="font-bold text-sm">${site.name}</h3>
          <p class="text-xs text-gray-600">${site.location}</p>
        </div>
      `);

      markerElement.addEventListener('mouseenter', () => {
        marker.setPopup(popup).getPopup().addTo(map.current!);
      });
      
      markerElement.addEventListener('mouseleave', () => {
        popup.remove();
      });
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    return () => {
      map.current?.remove();
    };
  }, [navigate]);

  return (
    <div className="relative w-full h-96 rounded-xl overflow-hidden border border-border/50">
      <div ref={mapContainer} className="w-full h-full" />
      <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border border-border/50">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-medium">Heritage Sites of India</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Click on any marker to explore
        </p>
      </div>
    </div>
  );
};
'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState, useRef } from 'react';

// Dynamic import with no SSR because Globe.gl requires window
const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });

const PLACES = [
  { lat: 19.0760, lng: 72.8777, label: 'Mumbai, India', type: 'hub' },
  { lat: 13.0827, lng: 80.2707, label: 'Chennai, India', type: 'hub' },
  { lat: 25.2048, lng: 55.2708, label: 'Dubai, UAE', type: 'hub' },
  { lat: 1.3521, lng: 103.8198, label: 'Singapore', type: 'hub' },
  { lat: 51.5072, lng: -0.1276, label: 'London, UK', type: 'hub' },
  { lat: 40.7128, lng: -74.0060, label: 'New York, USA', type: 'hub' },
  { lat: 35.6762, lng: 139.6503, label: 'Tokyo, Japan', type: 'hub' },
  { lat: 22.3193, lng: 114.1694, label: 'Hong Kong', type: 'hub' },
];

export default function PremiumGlobe() {
  const globeRef = useRef<any>(null);
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });

  useEffect(() => {
    setMounted(true);
    
    // Function to calculate ideal globe size based on screen width
    const handleResize = () => {
      const w = window.innerWidth;
      let newSize = 600;
      
      if (w < 480) newSize = 350;
      else if (w < 768) newSize = 450;
      else if (w < 1024) newSize = 500;
      else newSize = 600;
      
      setDimensions({ width: newSize, height: newSize });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!mounted) {
    return <div className="w-full h-full min-h-[350px]" />;
  }

  return (
    <div className="relative flex items-center justify-center cursor-move" style={{ width: dimensions.width, height: dimensions.height, maxWidth: '100%' }}>
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)"
        atmosphereColor="#00e5c3"
        atmosphereAltitude={0.15}
        
        // Render luxury HTML tooltips for cities
        htmlElementsData={PLACES}
        htmlElement={(d: any) => {
          const el = document.createElement('div');
          
          el.innerHTML = `
            <div class="luxury-marker-container">
              <div class="luxury-marker-dot"></div>
              <div class="luxury-marker-label">
                <div class="glass-bg">
                  <b>${d.label}</b>
                  <div class="subtitle">Global Trade Hub</div>
                </div>
              </div>
            </div>
          `;
          
          el.style.color = '#fff';
          el.style.pointerEvents = 'auto';
          el.style.cursor = 'pointer';
          
          return el;
        }}
        htmlAltitude={0.05} // Slightly above the surface
        
        // Shipping Routes
        arcsData={[
          { startLat: 19.076, startLng: 72.877, endLat: 25.204, endLng: 55.270, color: '#00e5c3' },
          { startLat: 19.076, startLng: 72.877, endLat: 1.352, endLng: 103.819, color: '#00e5c3' },
          { startLat: 25.204, startLng: 55.270, endLat: 51.507, endLng: -0.127, color: '#ff9f1c' },
          { startLat: 51.507, startLng: -0.127, endLat: 40.712, endLng: -74.006, color: '#00e5c3' },
          { startLat: 1.352, startLng: 103.819, endLat: 22.319, endLng: 114.169, color: '#ff9f1c' },
        ]}
        arcColor="color"
        arcDashLength={0.4}
        arcDashGap={2}
        arcDashInitialGap={() => Math.random() * 5}
        arcDashAnimateTime={2000}

        onGlobeReady={() => {
          if (globeRef.current) {
            globeRef.current.pointOfView({ lat: 20, lng: 70, altitude: 2.2 }, 2000);
            
            const controls = globeRef.current.controls();
            if (controls) {
              controls.autoRotate = true;
              controls.autoRotateSpeed = 0.8;
              controls.enableZoom = false;
            }
          }
        }}
      />
      <style dangerouslySetInnerHTML={{__html: `
        .luxury-marker-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
        }
        
        .luxury-marker-dot {
          width: 8px;
          height: 8px;
          background: #00e5c3;
          border-radius: 50%;
          box-shadow: 0 0 15px 4px rgba(0, 229, 195, 0.6);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .luxury-marker-container:hover .luxury-marker-dot {
          transform: scale(1.5);
          box-shadow: 0 0 20px 6px rgba(0, 229, 195, 0.8);
        }

        .luxury-marker-label {
          position: absolute;
          left: 20px;
          opacity: 0;
          pointer-events: none;
          transform: translateX(-10px) translateY(-50%);
          top: 50%;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 10;
        }
        
        .luxury-marker-container:hover .luxury-marker-label {
          opacity: 1;
          transform: translateX(0) translateY(-50%);
        }

        .luxury-marker-label .glass-bg {
          background: rgba(2, 8, 16, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(0, 229, 195, 0.3);
          border-radius: 8px;
          padding: 8px 14px;
          white-space: nowrap;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }

        .luxury-marker-label b {
          display: block;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        
        .luxury-marker-label .subtitle {
          color: #00e5c3;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 2px;
          font-weight: 600;
        }
      `}} />
    </div>
  );
}


import React, { useState } from 'react';
import { PlanetData } from './types';
import { PLANETS, SUN } from './constants';
import SolarSystemView from './components/SolarSystemView';
import PlanetDetails from './components/PlanetDetails';

const App: React.FC = () => {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [animationEnabled, setAnimationEnabled] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [scaleMode, setScaleMode] = useState(false);

  const navigationItems = [SUN, ...PLANETS];

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-right" dir="rtl">
        <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(30,58,138,0.3)] text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-24 h-24 bg-yellow-500 rounded-full shadow-[0_0_40px_rgba(234,179,8,0.4)] animate-pulse"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            מסע במערכת השמש
          </h1>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            שלום חוקרים צעירים! מוכנים לצאת למסע בין כוכבים? 
            בסימולטור הזה תוכלו לחקור את כוכבי הלכת, להבין את הגדלים העצומים שלהם ולשאול את ה-AI כל שאלה.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={() => setShowWelcome(false)}
              className="group relative inline-flex items-center justify-center px-12 py-5 font-bold text-white transition-all duration-200 bg-blue-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-blue-500 text-2xl shadow-xl hover:scale-105"
            >
              בואו נתחיל! 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative bg-slate-950 text-slate-100 overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40 p-4 md:p-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-start">
          <div className="pointer-events-auto">
            <h1 className="text-xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
              מערכת השמש שלנו
            </h1>
            <button 
              onClick={() => setShowWelcome(true)} 
              className="mt-1 text-slate-400 text-xs hover:text-white transition-colors"
            >
              חזרה למסך הפתיחה
            </button>
          </div>
          
          <div className="flex flex-col gap-2 pointer-events-auto items-end">
            <button 
              onClick={() => setAnimationEnabled(!animationEnabled)}
              className="px-4 py-2 bg-slate-900/80 backdrop-blur border border-slate-700 rounded-full text-[10px] md:text-xs hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <div className={`w-2 h-2 rounded-full ${animationEnabled ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
              {animationEnabled ? 'הפסק תנועה' : 'הפעל תנועה'}
            </button>
            <button 
              onClick={() => setScaleMode(!scaleMode)}
              className={`px-4 py-2 backdrop-blur border rounded-full text-[10px] md:text-xs transition-all flex items-center gap-2 ${scaleMode ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-slate-900/80 border-slate-700 text-slate-300'}`}
            >
              {scaleMode ? '📏 קנה מידה: ריאליסטי (יחסי)' : '📐 קנה מידה: תצוגה נוחה'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Simulation Area */}
      <main className="w-full h-screen">
        <SolarSystemView 
          selectedPlanetId={selectedPlanet?.id || null} 
          onPlanetSelect={setSelectedPlanet}
          animationEnabled={animationEnabled}
          scaleMode={scaleMode}
        />
      </main>

      {/* Quick Navigation Footer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-6xl px-4 pointer-events-none">
        <div className="flex justify-start md:justify-center gap-3 overflow-x-auto py-4 px-6 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-700/50 pointer-events-auto scrollbar-hide shadow-2xl">
          {navigationItems.map((planet) => (
            <button
              key={planet.id}
              onClick={() => setSelectedPlanet(planet)}
              className={`shrink-0 flex flex-col items-center group transition-all duration-300 ${selectedPlanet?.id === planet.id ? 'scale-110 opacity-100 ring-2 ring-white/20 rounded-lg p-1' : 'opacity-60 hover:opacity-100'}`}
            >
              <div 
                className={`w-8 h-8 md:w-10 md:h-10 rounded-full mb-1 border-2 border-transparent group-hover:border-white transition-all shadow-lg`}
                style={{ 
                  backgroundColor: planet.color,
                  boxShadow: selectedPlanet?.id === planet.id ? `0 0 15px ${planet.color}80` : ''
                }}
              />
              <span className="text-[10px] md:text-xs font-bold whitespace-nowrap">{planet.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Detail Overlay */}
      {selectedPlanet && (
        <PlanetDetails 
          planet={selectedPlanet} 
          onClose={() => setSelectedPlanet(null)} 
          onNavigate={(p) => setSelectedPlanet(p)}
        />
      )}
    </div>
  );
};

export default App;

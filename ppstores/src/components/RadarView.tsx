import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, Compass, ShieldAlert, Heart, Activity, Thermometer, 
  Battery, Signal, Zap, AlertTriangle, RefreshCw, Volume2, VolumeX, LocateFixed, ArrowUpRight
} from 'lucide-react';
import { DogProfile, Language } from '../types';
import { translations } from '../data/translations';

interface RadarViewProps {
  dog: DogProfile;
  currentLang: Language;
  onUpdateDog: (updatedDog: DogProfile) => void;
  onTriggerEmergency: () => void;
}

export const RadarView: React.FC<RadarViewProps> = ({
  dog,
  currentLang,
  onUpdateDog,
  onTriggerEmergency
}) => {
  const t = translations[currentLang];
  const [unit, setUnit] = useState<'m' | 'yd'>('m');
  const [autoRoam, setAutoRoam] = useState(true);
  const [audioAlertEnabled, setAudioAlertEnabled] = useState(true);
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Convert distance based on unit
  const distanceValue = unit === 'm' ? dog.location.distanceMeters : Math.round(dog.location.distanceMeters * 1.09361);
  const unitLabel = unit === 'm' ? t.meters : t.yards;

  // Auto-roaming telemetry simulation loop
  useEffect(() => {
    if (!autoRoam) return;

    const interval = setInterval(() => {
      onUpdateDog({
        ...dog,
        location: {
          ...dog.location,
          distanceMeters: Math.max(2, Math.min(dog.geoFenceRadius + 40, dog.location.distanceMeters + (Math.random() * 4 - 2))),
          bearingDegrees: (dog.location.bearingDegrees + Math.floor(Math.random() * 10 - 5) + 360) % 360
        },
        telemetry: {
          ...dog.telemetry,
          heartRate: Math.max(60, Math.min(160, dog.telemetry.heartRate + Math.floor(Math.random() * 5 - 2))),
          hrv: Math.max(40, Math.min(90, dog.telemetry.hrv + Math.floor(Math.random() * 4 - 2))),
          respiratoryRate: Math.max(15, Math.min(38, dog.telemetry.respiratoryRate + Math.floor(Math.random() * 3 - 1))),
          timestamp: new Date().toISOString()
        }
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [dog, autoRoam, onUpdateDog]);

  // Canvas ECG / HRV Waveform Animation
  useEffect(() => {
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;

    const render = () => {
      step += 0.08;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Grid Lines
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 15) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw ECG / HRV Waveform
      ctx.beginPath();
      ctx.lineWidth = 2.5;
      
      let waveColor = '#10b981'; // Green for chill
      if (dog.telemetry.stressLevel === 'excited') waveColor = '#f59e0b';
      if (dog.telemetry.stressLevel === 'stressed' || dog.geoFenceBreached) waveColor = '#ef4444';

      ctx.strokeStyle = waveColor;
      ctx.shadowColor = waveColor;
      ctx.shadowBlur = 8;

      const midY = canvas.height / 2;
      ctx.moveTo(0, midY);

      for (let x = 0; x < canvas.width; x++) {
        const freq = (x * 0.05) + step;
        let y = midY + Math.sin(freq) * 4;

        // Simulate QRS Heartbeat Spikes periodically
        const beatCycle = (x + step * 40) % 120;
        if (beatCycle > 50 && beatCycle < 56) {
          y -= (beatCycle - 50) * 8;
        } else if (beatCycle >= 56 && beatCycle < 62) {
          y += (62 - beatCycle) * 12;
        }

        ctx.lineTo(x, y);
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [dog.telemetry.stressLevel, dog.telemetry.heartRate, dog.geoFenceBreached]);

  // Handle Manual Breach Simulation
  const handleToggleBreach = () => {
    const newBreachState = !dog.geoFenceBreached;
    onUpdateDog({
      ...dog,
      geoFenceBreached: newBreachState,
      location: {
        ...dog.location,
        distanceMeters: newBreachState ? dog.geoFenceRadius + 25 : 12
      },
      telemetry: {
        ...dog.telemetry,
        heartRate: newBreachState ? 148 : 78,
        stressIndex: newBreachState ? 88 : 18,
        stressLevel: newBreachState ? 'stressed' : 'chill'
      }
    });
  };

  // Determine Mood Ring Color
  const getMoodBadge = () => {
    if (dog.telemetry.stressLevel === 'stressed' || dog.geoFenceBreached) {
      return {
        bg: 'bg-rose-950/80 border-rose-500/80 text-rose-300 shadow-rose-900/50',
        dot: 'bg-rose-500 animate-ping',
        text: t.moodStressed,
        sub: t.dogAlert
      };
    }
    if (dog.telemetry.stressLevel === 'excited') {
      return {
        bg: 'bg-amber-950/80 border-amber-500/80 text-amber-300 shadow-amber-900/50',
        dot: 'bg-amber-400',
        text: t.moodExcited,
        sub: t.dogActive
      };
    }
    return {
      bg: 'bg-emerald-950/80 border-emerald-500/80 text-emerald-300 shadow-emerald-900/50',
      dot: 'bg-emerald-400',
      text: t.moodChill,
      sub: t.dogRelaxed
    };
  };

  const mood = getMoodBadge();

  return (
    <div className="space-y-6">
      
      {/* Geo-Fence Emergency Alert Banner if Breached */}
      {dog.geoFenceBreached && (
        <div className="bg-gradient-to-r from-rose-900/90 via-red-900/90 to-rose-950/90 border-2 border-rose-500 rounded-2xl p-4 text-white shadow-2xl shadow-rose-900/60 animate-pulse flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-rose-600 rounded-xl shadow-lg">
              <ShieldAlert className="w-8 h-8 text-white animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black tracking-wider text-lg uppercase text-rose-200">
                  {t.geoFenceBreach}
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 text-xs font-bold border border-rose-700">
                  CRITICAL
                </span>
              </div>
              <p className="text-sm text-rose-100 font-medium mt-0.5">
                {dog.name} is {Math.round(dog.location.distanceMeters - dog.geoFenceRadius)}m outside the {dog.geoFenceRadius}m safety perimeter!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onTriggerEmergency}
              className="px-4 py-2.5 rounded-xl bg-white text-rose-950 font-extrabold text-sm hover:bg-rose-100 transition shadow-lg shadow-rose-950/40 flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-rose-600 fill-rose-600" />
              <span>AI EMERGENCY TRIAGE</span>
            </button>
            <button
              onClick={handleToggleBreach}
              className="px-3 py-2.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-700 text-rose-200 font-semibold text-xs"
            >
              {t.resetLocation}
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Live Circular Radar (Left) + HRV / Telemetry Monitor (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT 7 COLS: CIRCULAR RADAR UI */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-xl flex flex-col justify-between">
          
          {/* Radar Header Controls */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-cyan-400" />
                <h2 className="font-extrabold text-slate-100 tracking-wide text-base">
                  {t.radarTitle}
                </h2>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Hardware Collar ID: <code className="text-cyan-400">{dog.collarId}</code>
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Unit Toggle */}
              <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex text-xs font-bold text-slate-300">
                <button
                  onClick={() => setUnit('m')}
                  className={`px-2.5 py-1 rounded-lg transition ${unit === 'm' ? 'bg-cyan-500 text-slate-950 shadow' : 'hover:text-white'}`}
                >
                  METERS
                </button>
                <button
                  onClick={() => setUnit('yd')}
                  className={`px-2.5 py-1 rounded-lg transition ${unit === 'yd' ? 'bg-cyan-500 text-slate-950 shadow' : 'hover:text-white'}`}
                >
                  YARDS
                </button>
              </div>

              {/* Mute/Sound Toggle */}
              <button
                onClick={() => setAudioAlertEnabled(!audioAlertEnabled)}
                className={`p-2 rounded-xl border transition ${
                  audioAlertEnabled ? 'bg-slate-800 text-cyan-400 border-slate-700' : 'bg-slate-800/50 text-slate-500 border-slate-800'
                }`}
                title="Toggle Radar Audio Chimes"
              >
                {audioAlertEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* CIRCULAR RADAR DISPLAY */}
          <div className="relative w-full aspect-square max-w-[380px] mx-auto my-4 flex items-center justify-center">
            
            {/* Concentric Radar Rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/20 bg-slate-950/60 shadow-inner" />
            <div className="absolute inset-8 rounded-full border border-cyan-500/20" />
            <div className="absolute inset-20 rounded-full border border-cyan-500/20" />
            <div className="absolute inset-32 rounded-full border border-cyan-500/10" />

            {/* Radar Crosshairs */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-[1px] bg-cyan-500/20" />
              <div className="h-full w-[1px] bg-cyan-500/20" />
            </div>

            {/* Sweeping Radar Scanner Line */}
            <div className="absolute inset-0 rounded-full pointer-events-none overflow-hidden animate-[spin_4s_linear_infinite]">
              <div className="w-1/2 h-1/2 bg-gradient-to-br from-cyan-500/30 via-cyan-500/5 to-transparent origin-bottom-right" />
            </div>

            {/* Owner Center Point */}
            <div className="relative z-10 w-6 h-6 rounded-full bg-indigo-500 border-2 border-white flex items-center justify-center shadow-lg shadow-indigo-500/50" title="You (Owner)">
              <LocateFixed className="w-3.5 h-3.5 text-white" />
            </div>

            {/* Dog Position Marker */}
            {(() => {
              // Calculate radar plot position based on distance and bearing
              const radiusPercent = Math.min(42, (dog.location.distanceMeters / (dog.geoFenceRadius * 1.2)) * 40);
              const rad = (dog.location.bearingDegrees - 90) * (Math.PI / 180);
              const xPercent = 50 + radiusPercent * Math.cos(rad);
              const yPercent = 50 + radiusPercent * Math.sin(rad);

              return (
                <div
                  className="absolute z-20 transition-all duration-700 flex flex-col items-center group cursor-pointer"
                  style={{ left: `${xPercent}%`, top: `${yPercent}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className="relative">
                    <span className={`absolute -inset-2 rounded-full opacity-75 animate-ping ${
                      dog.geoFenceBreached ? 'bg-rose-500' : 'bg-cyan-400'
                    }`} />
                    <img
                      src={dog.avatar}
                      alt={dog.name}
                      className={`w-10 h-10 rounded-full object-cover border-2 shadow-xl ${
                        dog.geoFenceBreached ? 'border-rose-500 ring-4 ring-rose-500/40' : 'border-cyan-400 ring-2 ring-cyan-400/30'
                      }`}
                    />
                    <div 
                      className="absolute -top-2 -right-2 bg-slate-900 border border-cyan-400 rounded-full p-0.5 text-cyan-400"
                      style={{ transform: `rotate(${dog.location.bearingDegrees}deg)` }}
                    >
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Hover Tag */}
                  <div className="mt-1 bg-slate-900/90 border border-slate-700 text-slate-100 text-[10px] font-bold px-2 py-0.5 rounded-full shadow backdrop-blur whitespace-nowrap">
                    {dog.name} • {distanceValue} {unitLabel}
                  </div>
                </div>
              );
            })()}

            {/* Geo-Fence Boundary Circle Overlay */}
            <div 
              className={`absolute rounded-full border-2 border-dashed pointer-events-none transition-all duration-500 ${
                dog.geoFenceBreached ? 'border-rose-500 bg-rose-950/10' : 'border-emerald-500/60 bg-emerald-950/5'
              }`}
              style={{ inset: '10%' }}
            />
          </div>

          {/* Radar Telemetry Bar Below Circle */}
          <div className="grid grid-cols-3 gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 text-center mt-2">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">{t.distance}</span>
              <span className="font-black text-lg text-cyan-400">{distanceValue} <span className="text-xs text-slate-400">{unitLabel}</span></span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">{t.bearing}</span>
              <span className="font-black text-lg text-indigo-400">{dog.location.bearingDegrees}°</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">{t.signalStrength}</span>
              <span className="font-black text-lg text-emerald-400">{dog.telemetry.rssi} <span className="text-xs text-slate-400">dBm</span></span>
            </div>
          </div>

          {/* Geo-Fence Radius Slider & Simulation Controls */}
          <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                {t.setRadius}: <span className="text-cyan-400 font-extrabold">{dog.geoFenceRadius}m</span>
              </span>
              <span className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                dog.geoFenceBreached ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              }`}>
                {dog.geoFenceBreached ? t.geoFenceBreach : t.geoFenceSafe}
              </span>
            </div>

            <input
              type="range"
              min="30"
              max="300"
              step="10"
              value={dog.geoFenceRadius}
              onChange={(e) => onUpdateDog({ ...dog, geoFenceRadius: Number(e.target.value) })}
              className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                onClick={handleToggleBreach}
                className={`flex-1 py-2 px-3 rounded-xl font-bold text-xs border transition flex items-center justify-center gap-1.5 ${
                  dog.geoFenceBreached
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700 hover:bg-emerald-900'
                    : 'bg-rose-950/80 text-rose-300 border-rose-700 hover:bg-rose-900'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{dog.geoFenceBreached ? t.resetLocation : t.triggerSimBreach}</span>
              </button>

              <button
                onClick={() => setAutoRoam(!autoRoam)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                  autoRoam ? 'bg-indigo-950/80 text-indigo-300 border-indigo-700' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${autoRoam ? 'animate-spin' : ''}`} />
                <span>{autoRoam ? 'Roam ON' : 'Roam OFF'}</span>
              </button>
            </div>
          </div>

        </div>


        {/* RIGHT 5 COLS: ECG/HRV WAVEFORM & VITAL TELEMETRY */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Mood Ring Status Card */}
          <div className={`p-5 rounded-3xl border shadow-xl backdrop-blur-xl transition-all duration-300 ${mood.bg}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full ${mood.dot}`} />
                <h3 className="font-extrabold text-base tracking-wide uppercase">
                  {t.stressIndex}: {mood.text}
                </h3>
              </div>
              <span className="text-2xl font-black">{dog.telemetry.stressIndex}<span className="text-xs font-normal">/100</span></span>
            </div>
            <p className="text-xs font-medium mt-1 opacity-90">{mood.sub}</p>
          </div>

          {/* ECG / HRV Waveform Canvas Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl relative overflow-hidden backdrop-blur-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <h3 className="font-extrabold text-sm text-slate-200 uppercase tracking-wider">
                  {t.hrvWaveform}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">
                HRV: {dog.telemetry.hrv} ms
              </span>
            </div>

            {/* Waveform Canvas */}
            <div className="relative bg-slate-950 rounded-2xl p-2 border border-slate-800/80 overflow-hidden">
              <canvas
                ref={waveformCanvasRef}
                width={360}
                height={100}
                className="w-full h-24 block rounded-xl"
              />
            </div>

            {/* Live Vital Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              
              {/* Heart Rate */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Heart Rate</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xl font-black text-rose-400">{dog.telemetry.heartRate}</span>
                    <span className="text-[10px] text-slate-400 font-bold">{t.bpm}</span>
                  </div>
                </div>
                <Heart className="w-6 h-6 text-rose-500 animate-pulse fill-rose-500/20" />
              </div>

              {/* Respiratory Rate */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{t.respRate}</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xl font-black text-cyan-400">{dog.telemetry.respiratoryRate}</span>
                    <span className="text-[10px] text-slate-400 font-bold">{t.breathsMin}</span>
                  </div>
                </div>
                <Activity className="w-6 h-6 text-cyan-400" />
              </div>

            </div>
          </div>

          {/* Hardware Status: Battery, Signal & Temp */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-xl">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">
              Smart Tag Telemetry & Battery
            </h4>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <Battery className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 uppercase font-bold block">{t.collarBattery}</span>
                <span className="font-extrabold text-sm text-slate-200">{dog.telemetry.batteryLevel}%</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <Signal className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 uppercase font-bold block">BLE Signal</span>
                <span className="font-extrabold text-sm text-slate-200">{dog.telemetry.rssi} dBm</span>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <Thermometer className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Body Temp</span>
                <span className="font-extrabold text-sm text-slate-200">{dog.telemetry.bodyTemp}°C</span>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

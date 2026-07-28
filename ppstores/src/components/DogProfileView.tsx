import React, { useState } from 'react';
import { 
  Heart, Activity, Syringe, Plus, Calendar, ShieldCheck, 
  Dog, QrCode, Cpu, UserCheck, TrendingUp, LogOut, User as UserIcon
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { DogProfile, Language, User } from '../types';
import { translations } from '../data/translations';
import { generateHistoricalData } from '../data/mockDogs';

interface DogProfileViewProps {
  dog: DogProfile;
  currentLang: Language;
  currentUser: User | null;
  onLogout: () => void;
  onUpdateDog: (updatedDog: DogProfile) => void;
}

export const DogProfileView: React.FC<DogProfileViewProps> = ({
  dog,
  currentLang,
  currentUser,
  onLogout,
  onUpdateDog
}) => {
  const t = translations[currentLang];
  const [weeklyData] = useState(() => generateHistoricalData());
  const [isAddVaccineOpen, setIsAddVaccineOpen] = useState(false);
  const [vacTitle, setVacTitle] = useState('');
  const [vacDate, setVacDate] = useState('');
  const [vacNextDate, setVacNextDate] = useState('');
  const [vacClinic, setVacClinic] = useState('');

  const handleAddVaccine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vacTitle) return;

    const newVaccine = {
      id: `vac-${Date.now()}`,
      title: vacTitle,
      date: vacDate || new Date().toISOString().split('T')[0],
      nextDueDate: vacNextDate || '2027-01-01',
      vetClinic: vacClinic || 'Metropolitan Pet Hospital'
    };

    onUpdateDog({
      ...dog,
      vaccinations: [...dog.vaccinations, newVaccine]
    });

    setVacTitle('');
    setVacClinic('');
    setIsAddVaccineOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Client Profile Account Bar */}
      {currentUser && (
        <div className="bg-[#21120B]/95 border border-[#3E2314] rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-500/60 shadow-lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-amber-50 text-base">{currentUser.name}</h3>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800/60">
                  {currentUser.role === 'admin' ? 'Admin Portal Officer' : 'Verified Owner'}
                </span>
              </div>
              <p className="text-xs text-amber-200/60 font-medium">{currentUser.email}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-950 to-amber-950 hover:from-rose-900 hover:to-amber-900 border border-rose-800/70 text-rose-200 hover:text-white font-extrabold text-xs transition flex items-center justify-center gap-2 shadow-lg active:scale-95"
          >
            <LogOut className="w-4 h-4 text-rose-400" />
            <span>Sign Out of Portal</span>
          </button>
        </div>
      )}

      {/* Top Banner: Dog Profile Info */}
      <div className="bg-[#21120B]/90 border border-[#3E2314] rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-6">
          
          <img
            src={dog.avatar}
            alt={dog.name}
            className="w-28 h-28 rounded-3xl object-cover ring-4 ring-amber-500/40 shadow-xl"
          />

          <div className="flex-1 space-y-2 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h1 className="text-2xl font-black text-amber-50">{dog.name}</h1>
              <span className="px-3 py-1 rounded-full bg-[#3D2314] border border-amber-800/60 text-amber-300 font-extrabold text-xs">
                {dog.breed}
              </span>
            </div>

            <p className="text-amber-200/70 text-xs font-medium">
              {dog.age} years old • {dog.weight} kg • Microchip ID: <code className="text-amber-300">{dog.microchipId}</code>
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2 text-xs font-semibold text-amber-100/80">
              <div className="flex items-center gap-1.5 bg-[#180E09] px-3 py-1.5 rounded-xl border border-[#3E2314]">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>Collar: {dog.collarId}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#180E09] px-3 py-1.5 rounded-xl border border-[#3E2314]">
                <QrCode className="w-3.5 h-3.5 text-orange-400" />
                <span>Scannable Tag Active</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Health Baseline Target Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{t.restingHr}</span>
            <span className="text-2xl font-black text-rose-400 mt-1 block">{dog.healthBaseline.restingHr} <span className="text-xs text-slate-400">BPM</span></span>
          </div>
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500/20" />
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{t.targetHrv}</span>
            <span className="text-2xl font-black text-emerald-400 mt-1 block">{dog.healthBaseline.targetHrv} <span className="text-xs text-slate-400">ms</span></span>
          </div>
          <Activity className="w-8 h-8 text-emerald-400" />
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Resp Rate</span>
            <span className="text-2xl font-black text-cyan-400 mt-1 block">{dog.healthBaseline.respRate} <span className="text-xs text-slate-400">breaths/m</span></span>
          </div>
          <TrendingUp className="w-8 h-8 text-cyan-400" />
        </div>

      </div>

      {/* 7-DAY TELEMETRY HISTORICAL CHARTS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h2 className="font-extrabold text-slate-100 text-base">{t.weeklyTrends}</h2>
          </div>
          <span className="text-xs text-slate-400 font-medium">Synced via CanisCore BLE Collar</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          
          {/* Heart Rate & HRV Line Chart */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 mb-3">Heart Rate (BPM) vs HRV (ms)</h4>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="heartRate" stroke="#f43f5e" strokeWidth={2.5} name="Heart Rate (BPM)" />
                  <Line type="monotone" dataKey="hrv" stroke="#10b981" strokeWidth={2.5} name="HRV (ms)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Daily Activity Minutes Bar Chart */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 mb-3">Daily Active Exercise Minutes</h4>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                  <Bar dataKey="activityMinutes" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Active Minutes" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>

      {/* PET PASSPORT: VACCINATION RECORDS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Syringe className="w-5 h-5 text-indigo-400" />
            <h2 className="font-extrabold text-slate-100 text-base">{t.vaccinations}</h2>
          </div>

          <button
            onClick={() => setIsAddVaccineOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition flex items-center gap-1.5 shadow-lg shadow-indigo-600/20"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addVaccine}</span>
          </button>
        </div>

        {/* Vaccination Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Vaccine Title</th>
                <th className="py-3 px-4">Administered Date</th>
                <th className="py-3 px-4">Next Due Date</th>
                <th className="py-3 px-4">Veterinary Clinic</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {dog.vaccinations.map((vac) => (
                <tr key={vac.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-4 font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>{vac.title}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{vac.date}</td>
                  <td className="py-3.5 px-4 font-bold text-cyan-400">{vac.nextDueDate}</td>
                  <td className="py-3.5 px-4 text-slate-400">{vac.vetClinic}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px] font-extrabold border border-emerald-800">
                      VALID
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Vaccine Modal */}
      {isAddVaccineOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4 text-slate-100">
            <button
              onClick={() => setIsAddVaccineOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              ✕
            </button>

            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Syringe className="w-4 h-4 text-indigo-400" />
              <span>Add Vaccine Record to Pet Passport</span>
            </h3>

            <form onSubmit={handleAddVaccine} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Vaccine Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rabies 3-Year / Lyme Disease"
                  value={vacTitle}
                  onChange={(e) => setVacTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Date Given</label>
                  <input
                    type="date"
                    value={vacDate}
                    onChange={(e) => setVacDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Next Due Date</label>
                  <input
                    type="date"
                    value={vacNextDate}
                    onChange={(e) => setVacNextDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Veterinary Clinic</label>
                <input
                  type="text"
                  placeholder="e.g. Central Veterinary Center"
                  value={vacClinic}
                  onChange={(e) => setVacClinic(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30"
              >
                Save to Passport
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

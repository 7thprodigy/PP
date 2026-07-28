import { DogProfile } from '../types';

export const initialDogs: DogProfile[] = [
  {
    id: 'dog-max',
    name: 'Max',
    breed: 'German Shepherd',
    age: 3,
    weight: 34.5,
    avatar: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=600',
    collarId: 'BT_CANIS_CORE_8921',
    microchipId: '985141002341998',
    healthBaseline: {
      restingHr: 72,
      respRate: 20,
      targetHrv: 68
    },
    location: {
      lat: 40.7128,
      lng: -74.006,
      distanceMeters: 14.2,
      bearingDegrees: 42
    },
    geoFenceRadius: 100,
    geoFenceBreached: false,
    telemetry: {
      heartRate: 78,
      hrv: 65,
      respiratoryRate: 21,
      stressIndex: 18,
      stressLevel: 'chill',
      batteryLevel: 92,
      rssi: -58,
      bodyTemp: 38.6,
      activity: 'Walking',
      timestamp: new Date().toISOString()
    },
    vaccinations: [
      {
        id: 'vac-1',
        title: 'Rabies 3-Year Vaccine',
        date: '2025-04-12',
        nextDueDate: '2028-04-12',
        vetClinic: 'Metropolitan Veterinary Center'
      },
      {
        id: 'vac-2',
        title: 'DHPP Core Combination',
        date: '2026-01-10',
        nextDueDate: '2027-01-10',
        vetClinic: 'City Central Pet Hospital'
      },
      {
        id: 'vac-3',
        title: 'Bordetella (Kennel Cough)',
        date: '2026-03-15',
        nextDueDate: '2026-09-15',
        vetClinic: 'Metropolitan Veterinary Center'
      }
    ]
  },
  {
    id: 'dog-bella',
    name: 'Bella',
    breed: 'French Bulldog',
    age: 2,
    weight: 11.2,
    avatar: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600',
    collarId: 'BT_CANIS_CORE_3310',
    microchipId: '985141009842100',
    healthBaseline: {
      restingHr: 85,
      respRate: 24,
      targetHrv: 55
    },
    location: {
      lat: 40.7135,
      lng: -74.0048,
      distanceMeters: 38.5,
      bearingDegrees: 128
    },
    geoFenceRadius: 80,
    geoFenceBreached: false,
    telemetry: {
      heartRate: 92,
      hrv: 58,
      respiratoryRate: 26,
      stressIndex: 32,
      stressLevel: 'excited',
      batteryLevel: 84,
      rssi: -64,
      bodyTemp: 38.9,
      activity: 'Running',
      timestamp: new Date().toISOString()
    },
    vaccinations: [
      {
        id: 'vac-b1',
        title: 'Rabies Annual Booster',
        date: '2025-09-01',
        nextDueDate: '2026-09-01',
        vetClinic: 'SoHo Small Animal Clinic'
      },
      {
        id: 'vac-b2',
        title: 'Lyme Disease Vaccine',
        date: '2026-02-14',
        nextDueDate: '2027-02-14',
        vetClinic: 'SoHo Small Animal Clinic'
      }
    ]
  },
  {
    id: 'dog-rocky',
    name: 'Rocky',
    breed: 'Golden Retriever',
    age: 4,
    weight: 31.0,
    avatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600',
    collarId: 'BT_CANIS_CORE_4409',
    microchipId: '985141007712903',
    healthBaseline: {
      restingHr: 68,
      respRate: 18,
      targetHrv: 75
    },
    location: {
      lat: 40.7112,
      lng: -74.0089,
      distanceMeters: 85.0,
      bearingDegrees: 215
    },
    geoFenceRadius: 150,
    geoFenceBreached: false,
    telemetry: {
      heartRate: 70,
      hrv: 72,
      respiratoryRate: 19,
      stressIndex: 12,
      stressLevel: 'chill',
      batteryLevel: 98,
      rssi: -52,
      bodyTemp: 38.4,
      activity: 'Resting',
      timestamp: new Date().toISOString()
    },
    vaccinations: [
      {
        id: 'vac-r1',
        title: 'Leptospirosis 2-Way',
        date: '2025-11-20',
        nextDueDate: '2026-11-20',
        vetClinic: 'East River Companion Vet'
      }
    ]
  }
];

export const generateHistoricalData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    heartRate: Math.floor(68 + Math.random() * 25),
    hrv: Math.floor(55 + Math.random() * 20),
    respiratory: Math.floor(18 + Math.random() * 8),
    activityMinutes: Math.floor(45 + Math.random() * 90)
  }));
};

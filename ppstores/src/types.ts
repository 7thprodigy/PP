export type Language = 'en' | 'ru' | 'es';
export type Currency = 'USD' | 'RUB' | 'EUR';

export interface CurrencyPrices {
  USD: number;
  RUB: number;
  EUR: number;
}

export interface MultiLangString {
  en: string;
  ru: string;
  es: string;
}

export interface Product {
  id: string;
  name: MultiLangString;
  category: 'leashes' | 'tags' | 'apparel' | 'grooming';
  price: CurrencyPrices;
  stock: number;
  isExotic: boolean;
  rating: number;
  reviewsCount: number;
  description: MultiLangString;
  image: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    pricePaid: number;
  }[];
  currency: Currency;
  totalAmount: number;
  status: 'pending' | 'shipped' | 'delivered';
  trackingNumber?: string;
  shippingAddress: string;
}

export interface HealthTelemetry {
  heartRate: number; // bpm
  hrv: number; // ms
  respiratoryRate: number; // breaths/min
  stressIndex: number; // 0-100
  stressLevel: 'chill' | 'excited' | 'stressed';
  batteryLevel: number; // %
  rssi: number; // dBm signal
  bodyTemp: number; // °C
  activity: 'Resting' | 'Walking' | 'Running' | 'Overheating Risk';
  timestamp: string;
}

export interface DogProfile {
  id: string;
  name: string;
  breed: string;
  age: number; // years
  weight: number; // kg
  avatar: string;
  collarId: string;
  microchipId: string;
  healthBaseline: {
    restingHr: number;
    respRate: number;
    targetHrv: number;
  };
  location: {
    lat: number;
    lng: number;
    distanceMeters: number;
    bearingDegrees: number;
  };
  geoFenceRadius: number; // meters
  geoFenceBreached: boolean;
  telemetry: HealthTelemetry;
  vaccinations: {
    id: string;
    title: string;
    date: string;
    nextDueDate: string;
    vetClinic: string;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'owner' | 'admin' | 'vet';
  petName?: string;
  joinedDate: string;
}

export interface VetClinic {
  id: string;
  name: string;
  distanceKm: number;
  phone: string;
  address: string;
  isOpen247: boolean;
  rating: number;
  lat: number;
  lng: number;
}

export interface MassAlert {
  id: string;
  timestamp: string;
  title: MultiLangString;
  message: MultiLangString;
  affectedRegion: string;
  elevatedDogCount: number;
  severity: 'warning' | 'critical' | 'info';
}

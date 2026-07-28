import { VetClinic } from '../types';

export const nearbyVets: VetClinic[] = [
  {
    id: 'vet-1',
    name: '24/7 Metropolitan Emergency Veterinary Trauma Center',
    distanceKm: 1.2,
    phone: '+1 (555) 911-PETS',
    address: '452 West 42nd St, Medical District',
    isOpen247: true,
    rating: 4.9,
    lat: 40.7180,
    lng: -74.0010
  },
  {
    id: 'vet-2',
    name: 'Central City Animal Emergency Hospital & ICU',
    distanceKm: 2.8,
    phone: '+1 (555) 888-VETS',
    address: '890 Broadway Ave, Suite 100',
    isOpen247: true,
    rating: 4.8,
    lat: 40.7250,
    lng: -73.9920
  },
  {
    id: 'vet-3',
    name: 'Downtown Canine Specialty & Critical Care',
    distanceKm: 3.5,
    phone: '+1 (555) 321-7387',
    address: '112 Hudson St, Riverside Park',
    isOpen247: true,
    rating: 4.7,
    lat: 40.7090,
    lng: -74.0120
  }
];

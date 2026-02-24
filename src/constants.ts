import type { Doctor, Service } from './types.ts';

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    specialty: 'General Practitioner',
    image: 'https://picsum.photos/seed/doc1/300/300',
    description: 'Over 15 years of experience in family medicine and preventive care.',
    availability: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 'dr-jones',
    name: 'Dr. Michael Jones',
    specialty: 'Pediatrics',
    image: 'https://picsum.photos/seed/doc2/300/300',
    description: 'Specialized in child healthcare from infancy through adolescence.',
    availability: ['Tue', 'Thu', 'Sat']
  },
  {
    id: 'dr-lee',
    name: 'Dr. Emily Lee',
    specialty: 'Cardiology',
    image: 'https://picsum.photos/seed/doc3/300/300',
    description: 'Expert in diagnosing and treating heart conditions and cardiovascular diseases.',
    availability: ['Mon', 'Tue', 'Thu']
  },
  {
    id: 'dr-patel',
    name: 'Dr. Raj Patel',
    specialty: 'Orthopedics',
    image: 'https://picsum.photos/seed/doc4/300/300',
    description: 'Focusing on injuries and diseases of your body\'s musculoskeletal system.',
    availability: ['Wed', 'Fri']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'serv-1',
    title: 'Primary Care',
    description: 'Comprehensive healthcare services for patients of all ages.',
    iconName: 'Stethoscope'
  },
  {
    id: 'serv-2',
    title: 'Emergency Care',
    description: '24/7 emergency services for critical and life-threatening conditions.',
    iconName: 'Ambulance'
  },
  {
    id: 'serv-3',
    title: 'Laboratory',
    description: 'Advanced diagnostic testing and quick results.',
    iconName: 'FlaskConical'
  },
  {
    id: 'serv-4',
    title: 'Pediatrics',
    description: 'Specialized care for infants, children, and adolescents.',
    iconName: 'Baby'
  },
  {
    id: 'serv-5',
    title: 'Cardiology',
    description: 'Heart health screenings, diagnostics, and treatment plans.',
    iconName: 'HeartPulse'
  },
  {
    id: 'serv-6',
    title: 'Telemedicine',
    description: 'Virtual consultations from the comfort of your home.',
    iconName: 'MonitorSmartphone'
  }
];
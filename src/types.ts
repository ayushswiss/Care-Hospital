export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  description: string;
  availability: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AppointmentData {
  patientName: string;
  email: string;
  phone: string;
  date: string;
  doctorId: string;
  reason: string;
}
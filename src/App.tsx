import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Doctors } from './components/Doctors';
import { AppointmentForm } from './components/AppointmentForm';
import { AIAssistant } from './components/AIAssistant';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <Doctors />
        <AppointmentForm />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
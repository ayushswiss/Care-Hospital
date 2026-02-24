import React from 'react';
import { CalendarCheck, Phone } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToAppointment = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[85vh]">
      <div className="absolute top-0 w-full h-full bg-center bg-cover" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80')"
      }}>
        <span id="blackOverlay" className="w-full h-full absolute opacity-50 bg-blue-900"></span>
      </div>
      <div className="container relative mx-auto">
        <div className="items-center flex flex-wrap">
          <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
            <div className="pr-12">
              <h1 className="text-white font-bold text-5xl leading-tight drop-shadow-lg">
                Your Health, <br/>Our Priority.
              </h1>
              <p className="mt-4 text-lg text-blue-100 drop-shadow-md">
                Experience world-class healthcare with a personal touch. CarePulse General Hospital combines advanced technology with compassionate care to ensure you receive the best treatment possible.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button onClick={scrollToAppointment}>
                  <CalendarCheck className="w-5 h-5" />
                  Book Appointment
                </Button>
                <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white">
                  <Phone className="w-5 h-5" />
                  Emergency: 911
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden h-16" style={{ transform: "translateZ(0)" }}>
        <svg className="absolute bottom-0 overflow-hidden" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" version="1.1" viewBox="0 0 2560 100" x="0" y="0">
          <polygon className="text-slate-50 fill-current" points="2560 0 2560 100 0 100"></polygon>
        </svg>
      </div>
    </section>
  );
};
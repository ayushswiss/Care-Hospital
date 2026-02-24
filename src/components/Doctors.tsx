import React from 'react';
import { DOCTORS } from '../constants';
import { Clock } from 'lucide-react';

export const Doctors: React.FC = () => {
  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Meet Our Specialists</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Our team of dedicated doctors brings years of experience and compassion to provide you with top-quality medical care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doctor) => (
            <div key={doctor.id} className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
              <div className="h-64 overflow-hidden">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900">{doctor.name}</h3>
                <span className="text-sm text-blue-600 font-medium mb-3 block">{doctor.specialty}</span>
                <p className="text-slate-500 text-sm mb-4 flex-1">{doctor.description}</p>
                
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center text-slate-500 text-xs font-medium">
                    <Clock className="w-3 h-3 mr-1" />
                    Available: {doctor.availability.join(', ')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
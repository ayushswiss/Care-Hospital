import React from 'react';
import { SERVICES } from '../constants';
import { Stethoscope, Ambulance, FlaskConical, Baby, HeartPulse, MonitorSmartphone } from 'lucide-react';

const IconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Stethoscope,
  Ambulance,
  FlaskConical,
  Baby,
  HeartPulse,
  MonitorSmartphone
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Our Medical Services</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            We offer a wide range of comprehensive healthcare services to ensure that you and your family receive the best care possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = IconMap[service.iconName] || Stethoscope;
            
            return (
              <div key={service.id} className="bg-white rounded-xl shadow-sm p-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md border border-slate-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <IconComponent className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
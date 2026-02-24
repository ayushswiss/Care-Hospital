import React from 'react';
import { HeartPulse, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">CarePulse</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Dedicated to providing compassionate, high-quality healthcare to our community. Your wellness is our mission.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#hero" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#doctors" className="hover:text-blue-400 transition-colors">Our Doctors</a></li>
              <li><a href="#appointment" className="hover:text-blue-400 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Departments</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Cardiology</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Pediatrics</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Neurology</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Emergency</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li>123 Healthcare Ave, Medical District, NY 10001</li>
              <li>contact@carepulse.com</li>
              <li>+1 (555) 123-4567</li>
              <li className="text-xs text-slate-500 mt-4">
                Emergency? Call 911 immediately.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} CarePulse Hospital. All rights reserved. This is a demo application.
        </div>
      </div>
    </footer>
  );
};
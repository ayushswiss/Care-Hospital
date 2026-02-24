
import React, { useState } from 'react';
import { DOCTORS } from '../constants';
import { Button } from './Button';
import type { AppointmentData } from '../types';
import { Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { sendAppointmentEmail } from '../services/emailService';

export const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentData>({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    doctorId: '',
    reason: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // Find doctor name for better email formatting
      const selectedDoctor = DOCTORS.find(d => d.id === formData.doctorId);
      const doctorName = selectedDoctor ? selectedDoctor.name : 'No Specific Doctor';

      await sendAppointmentEmail(formData, doctorName);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('We encountered an issue sending your request. Please try again or call us directly.');
    }
  };

  if (status === 'success') {
    return (
      <section id="appointment" className="py-20 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4 max-w-lg">
          <div className="bg-white text-slate-800 p-10 rounded-2xl shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-center mb-6">
              <CheckCircle2 className="w-20 h-20 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Appointment Requested!</h3>
            <p className="text-slate-600 mb-8">
              Thank you, {formData.patientName}. We have sent a request for Dr. {DOCTORS.find(d => d.id === formData.doctorId)?.name || 'the next available doctor'}.
              <br/><br/>
              A confirmation email has been sent to <strong>{formData.email}</strong>.
              Our staff will contact you shortly at {formData.phone} to finalize the time.
            </p>
            <Button onClick={() => {
              setStatus('idle');
              setFormData({
                patientName: '',
                email: '',
                phone: '',
                date: '',
                doctorId: '',
                reason: ''
              });
            }} variant="outline">Book Another</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Info Side */}
          <div className="md:w-1/3 bg-blue-600 p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-6">Book an Appointment</h3>
              <p className="mb-6 text-blue-100">
                Ready to prioritize your health? Fill out the form to request a visit with one of our specialists.
              </p>
              <ul className="space-y-4 text-sm text-blue-100">
                <li className="flex items-start">
                  <span className="mr-2">✓</span> Comprehensive Exams
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span> Expert Specialists
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span> Minimal Wait Times
                </li>
              </ul>
            </div>
            <div className="mt-10">
              <p className="text-xs text-blue-200">For medical emergencies, please call 911 immediately.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="md:w-2/3 p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === 'error' && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2 text-sm">
                  <AlertCircle className="w-5 h-5" />
                  {errorMessage}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="patientName"
                    required
                    value={formData.patientName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Select Doctor (Optional)</label>
                <select
                  name="doctorId"
                  value={formData.doctorId}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">No Preference / First Available</option>
                  {DOCTORS.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name} - {doc.specialty}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reason for Visit</label>
                <textarea
                  name="reason"
                  rows={3}
                  required
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Briefly describe your symptoms or reason for appointment..."
                ></textarea>
              </div>

              <Button type="submit" className="w-full" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    Request Appointment <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

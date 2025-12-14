import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

export const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { services, addBooking } = useStore();
  const preSelectedService = searchParams.get('service');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    serviceId: preSelectedService || (services[0]?.id || ''),
    notes: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      clientName: formData.name,
      email: formData.email,
      date: formData.date,
      serviceId: formData.serviceId,
      status: 'pending' as const,
      notes: formData.notes
    };
    addBooking(newBooking);
    setIsSubmitted(true);
    setTimeout(() => {
        // In a real app, this would be an email trigger
        console.log('Booking email sent');
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-950 px-4">
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center max-w-md w-full">
          <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Request Received!</h2>
          <p className="text-slate-400 mb-8">
            Thanks {formData.name}, we've received your booking request for <strong>{formData.date}</strong>. We'll send a confirmation email to {formData.email} shortly.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-brand-600 text-white py-3 rounded-lg font-semibold hover:bg-brand-500"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
          
          {/* Sidebar */}
          <div className="col-span-1 md:col-span-2 bg-slate-950 p-8 border-r border-slate-800">
            <h2 className="text-xl font-bold text-white mb-6">Consultation Details</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-brand-500 shrink-0" />
                <div>
                  <h3 className="text-white font-medium">Duration</h3>
                  <p className="text-slate-400 text-sm">45 Minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="h-6 w-6 text-brand-500 shrink-0" />
                <div>
                  <h3 className="text-white font-medium">Availability</h3>
                  <p className="text-slate-400 text-sm">Mon - Fri, 9am - 5pm EST</p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-800">
                <h3 className="text-white font-medium mb-2">What to expect:</h3>
                <ul className="text-sm text-slate-400 list-disc pl-4 space-y-2">
                    <li>Workflow analysis</li>
                    <li>Tool recommendations</li>
                    <li>ROI estimation</li>
                    <li>Q&A session</li>
                </ul>
            </div>
          </div>

          {/* Form */}
          <div className="col-span-1 md:col-span-3 p-8">
            <h1 className="text-2xl font-bold text-white mb-2">Book a Session</h1>
            <p className="text-slate-400 mb-8">Fill out the form below to schedule your call.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Service Interest</label>
                <select 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  value={formData.serviceId}
                  onChange={e => setFormData({...formData, serviceId: e.target.value})}
                  required
                >
                  <option value="" disabled>Select a service...</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.title} ({s.price})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                    <input 
                        type="text"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                        required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input 
                        type="email"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                        required
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Date</label>
                <input 
                  type="date"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  required
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Project Details (Optional)</label>
                <textarea 
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-500 focus:outline-none h-32"
                  placeholder="Tell us about your automation goals..."
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-brand-900/50"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

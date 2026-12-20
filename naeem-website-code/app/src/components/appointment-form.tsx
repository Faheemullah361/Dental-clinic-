'use client';

import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { whatsappUrl } from '@/lib/seo';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `*New Appointment Request*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Preferred Date:* ${formData.date}%0A*Message:* ${formData.message || 'N/A'}`;

    window.open(`${whatsappUrl}?text=${whatsappMessage}`, '_blank');
    toast.success('Opening WhatsApp to send your appointment request!');
    setFormData({ name: '', email: '', phone: '', date: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-dental-lg">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="appointment-name" className="text-sm font-medium text-gray-700">
            Full Name
          </label>
          <Input
            id="appointment-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-12 rounded-xl border-gray-200 focus:border-dental-blue focus:ring-dental-blue/20"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="appointment-email" className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <Input
            id="appointment-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-12 rounded-xl border-gray-200 focus:border-dental-blue focus:ring-dental-blue/20"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="appointment-phone" className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <Input
            id="appointment-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+92 3123980694"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="h-12 rounded-xl border-gray-200 focus:border-dental-blue focus:ring-dental-blue/20"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="appointment-date" className="text-sm font-medium text-gray-700">
            Preferred Date
          </label>
          <Input
            id="appointment-date"
            name="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="h-12 rounded-xl border-gray-200 focus:border-dental-blue focus:ring-dental-blue/20"
            required
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="appointment-message" className="text-sm font-medium text-gray-700">
            Message
          </label>
          <Textarea
            id="appointment-message"
            name="message"
            placeholder="Tell us about your dental concerns..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="min-h-[120px] rounded-xl border-gray-200 focus:border-dental-blue focus:ring-dental-blue/20 resize-none"
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full mt-8 bg-dental-blue hover:bg-dental-dark text-white py-6 rounded-xl text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-dental-xl"
      >
        <Calendar className="mr-2 w-5 h-5" />
        Request Appointment
      </Button>
    </form>
  );
}

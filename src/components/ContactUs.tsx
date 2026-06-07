/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        guests: '2',
        message: ''
      });
    }, 1500);
  };

  // Kothey Cart Coordinates or fake address representation
  const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7015.991243360075!2d77.51017346981918!3d28.44954837369546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc1006237c2b9%3A0x43015c2dbd74a2ae!2sP3%20Friday%20market%20park!5e0!3m2!1sen!2sin!4v1780863020150!5m2!1sen!2sin";

  return (
    <section 
      id="contact" 
      className="py-24 bg-[#1F2A44] text-[#F5E6C8] relative overflow-hidden"
    >
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-maroon/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      {/* Frame boundary layout */}
      <div className="absolute top-4 left-4 right-4 bottom-4 border border-gold/10 pointer-events-none sm:top-6 sm:left-6 sm:right-6 sm:bottom-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-cinzel text-xs font-bold text-gold tracking-widest uppercase block mb-3">
            Contact & Placement
          </span>
          <h2 className="text-3xl sm:text-4xl font-cinzel font-bold tracking-wide text-white mb-2">
            JOIN US IN KOTHEY CART
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Columns 1: Contact Details & Map Embed */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-cinzel text-lg font-bold text-white tracking-widest uppercase mb-6">
                Restaurant Info
              </h3>
              
              <div className="space-y-5">
                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-navy-dark shrink-0">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block font-semibold text-white font-cinzel text-xs uppercase tracking-wider">Address</span>
                    <p className="font-sans text-sm text-[#F5E6C8]/85 mt-1 leading-relaxed">
                      Sector P3, Block C-506, Phi III, Greater Noida, Uttar Pradesh 201315
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-navy-dark shrink-0">
                    <Phone className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block font-semibold text-white font-cinzel text-xs uppercase tracking-wider">Phone Calls</span>
                    <a href="tel:+97712345678" className="block font-sans text-sm text-gold hover:underline mt-1">
                      +91 9631518900 / +91 9905295060
                    </a>
                  </div>
                </div>

                {/* Email Support */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-navy-dark shrink-0">
                    <Mail className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block font-semibold text-white font-cinzel text-xs uppercase tracking-wider">Inquiries</span>
                    <a href="mailto:namaste@kotheycart.com" className="block font-sans text-sm text-gold hover:underline mt-1">
                      0anandkr@gmail.com
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-navy-dark shrink-0">
                    <Clock className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <span className="block font-semibold text-white font-cinzel text-xs uppercase tracking-wider">Opening Hours</span>
                    <p className="font-sans text-sm text-[#F5E6C8]/85 mt-1">
                      Daily: 11:00 AM – 10:00 PM <span className="block text-[10px] text-gold/80 italic mt-0.5">(Holidays: 12:00 PM – 9:00 PM)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Call to Action Hook */}
            <div className="p-5 rounded border border-gold/25 bg-navy-dark relative shadow-xl">
              <h4 className="font-cinzel text-xs font-black text-white uppercase tracking-widest mb-2">
                Need Instantly Fast Delivery?
              </h4>
              <p className="font-sans text-xs text-[#F5E6C8]/85 mb-4 leading-relaxed">
                Connect directly on WhatsApp. We facilitate direct parcel deliveries and bulk order reservations at your doorstep!
              </p>
              
              <a 
                href="https://wa.me/919631518900?text=Namaste%20Kothey%20Cart!%20I%20would%20like%20to%20order%20some%20delicious%20Momos."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-green-600 hover:bg-green-700 text-white font-cinzel text-xs font-bold uppercase tracking-wider border border-white/20 transition-all hover:scale-102 cursor-pointer shadow-lg w-full justify-center"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Map Frame Embed */}
            <div className="rounded overflow-hidden border border-gold/30 shadow-2xl relative">
              <iframe
                title="Kothey Cart Restaurant Location Map"
                src={MAPS_EMBED_URL}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="brightness-[0.85] contrast-[1.1] grayscale-[20%]"
              />
            </div>
          </div>

          {/* Columns 2: Booking Form Card */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-[#121A2B] rounded border-2 border-gold/45 shadow-2xl relative">
              <h3 className="font-cinzel text-lg font-bold text-white tracking-widest uppercase mb-2">
                Table & Parcel Reservation
              </h3>
              <p className="font-sans text-xs text-[#F5E6C8]/75 mb-6">
                Pre-book your table or schedule custom takeaway meals to avoid physical queue times. Fill your specifications below.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs uppercase font-cinzel tracking-wider text-gold font-bold mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#1F2A44] border border-gold/30 text-white font-sans text-sm px-4 py-3 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      placeholder="e.g. Anand thakur"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs uppercase font-cinzel tracking-wider text-gold font-bold mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#1F2A44] border border-gold/30 text-white font-sans text-sm px-4 py-3 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      placeholder="e.g. ajitkeemail@gmail.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone field */}
                  <div>
                    <label className="block text-xs uppercase font-cinzel tracking-wider text-gold font-bold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#1F2A44] border border-gold/30 text-white font-sans text-sm px-4 py-3 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      placeholder="e.g. +91 9631518900"
                    />
                  </div>

                  {/* Guests list select */}
                  <div>
                    <label className="block text-xs uppercase font-cinzel tracking-wider text-gold font-bold mb-1.5">
                      Number of Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full bg-[#1F2A44] border border-gold/30 text-white font-sans text-sm px-4 py-3 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="4">4 Persons</option>
                      <option value="6">6+ Persons Group</option>
                    </select>
                  </div>
                </div>

                {/* Message detail */}
                <div>
                  <label className="block text-xs uppercase font-cinzel tracking-wider text-gold font-bold mb-1.5">
                    Your Message / Dietary Notes *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#1F2A44] border border-gold/30 text-white font-sans text-sm px-4 py-3 rounded focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
                    placeholder="Tell us about food specifications, allergies or preferred pickup timing..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full font-cinzel font-bold text-xs uppercase tracking-widest text-center text-white bg-maroon hover:bg-maroon-dark active:scale-[0.98] py-4 rounded border border-gold/50 cursor-pointer shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Delivering reservation...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Booking Form Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            id="success-booking-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#121A2B] p-8 max-w-md w-full rounded border-2 border-gold shadow-2xl relative overflow-hidden"
            >
              {/* Gold Ornament lines */}
              <div className="absolute inset-2 border border-gold/15 pointer-events-none" />

              <div className="flex flex-col items-center text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-500 mb-6 animate-pulse">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <h3 className="font-cinzel text-xl font-bold text-white tracking-widest uppercase mb-3">
                  Namaste! Receipt Locked
                </h3>
                
                <p className="font-sans text-sm text-[#F5E6C8]/85 leading-relaxed mb-6">
                  Thank you for connecting with us. Your reservation request has been processed securely. Our team will verify kitchen availabilities and call or message you back inside the hour!
                </p>

                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="px-8 py-3 bg-maroon hover:bg-maroon-dark border border-gold/40 text-white font-cinzel text-xs font-bold uppercase tracking-widest rounded transition-all cursor-pointer shadow-md"
                >
                  Return to Site
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

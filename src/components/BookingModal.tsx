import React, { useState } from 'react';
import { X, Calendar, Clock, Video, Globe, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [helpDetails, setHelpDetails] = useState('');
  const [hearAbout, setHearAbout] = useState('Referral');

  // Date & Time Selection State
  const [selectedDate, setSelectedDate] = useState('Friday, August 7, 2026');
  const [selectedTime, setSelectedTime] = useState('9:00 – 9:30 am');
  const [timezone] = useState('Asia/Calcutta');
  const [isChangingDateTime, setIsChangingDateTime] = useState(false);

  // Success Confirmation State
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !businessName || !helpDetails) {
      alert('Please fill out all required fields marked with *');
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    setBusinessName('');
    setHelpDetails('');
    onClose();
  };

  const datesList = [
    'Friday, August 7, 2026',
    'Saturday, August 8, 2026',
    'Monday, August 10, 2026',
    'Tuesday, August 11, 2026',
  ];

  const timesList = [
    '9:00 – 9:30 am',
    '10:30 – 11:00 am',
    '1:00 – 1:30 pm',
    '3:30 – 4:00 pm',
  ];

  const hearAboutOptions = [
    'Referral',
    'X / Twitter',
    'LinkedIn',
    'AI',
    'Other',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-6 animate-fade-in-up">
      {/* Container Wrapper */}
      <div className="relative w-full max-w-4xl flex flex-col items-center my-auto">
        {/* Top Header Text */}
        <div className="text-center mb-6 max-w-xl text-white">
          <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight mb-2">
            Let's talk about what you're building
          </h2>
          <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
            A 30-minute call with Chris. Bring the product, the questions, and where you're stuck. We'll tell you quickly and honestly whether we're the right fit, and what we'd do first if we are.
          </p>
        </div>

        {/* Modal Main Box */}
        <div className="w-full bg-[#18181B] text-white rounded-2xl md:rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {isSubmitted ? (
            /* Success Screen */
            <div className="p-8 md:p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-6 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white mb-3">
                Booking Confirmed!
              </h3>
              <p className="text-sm md:text-base text-zinc-300 max-w-md mb-8 leading-relaxed">
                Thank you <span className="text-emerald-400 font-semibold">{name}</span>! We've reserved your 30-minute consultation for{' '}
                <span className="text-white font-medium">{selectedDate}</span> at{' '}
                <span className="text-white font-medium">{selectedTime} ({timezone})</span>.
              </p>

              <div className="w-full max-w-md bg-zinc-900/80 border border-zinc-800 rounded-xl p-5 mb-8 text-left text-xs md:text-sm space-y-2">
                <div className="text-zinc-400">
                  <strong className="text-zinc-200">Email:</strong> {email}
                </div>
                <div className="text-zinc-400">
                  <strong className="text-zinc-200">Business / Project:</strong> {businessName}
                </div>
                <div className="text-zinc-400">
                  <strong className="text-zinc-200">Details:</strong> {helpDetails}
                </div>
                <div className="text-zinc-400">
                  <strong className="text-zinc-200">Location:</strong> Google Meet
                </div>
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            /* 2-Column Split Modal */
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
              {/* Left Column - Details */}
              <div className="md:col-span-5 bg-[#121214] p-6 md:p-8 border-b md:border-b-0 md:border-r border-zinc-800 flex flex-col justify-between">
                <div>
                  {/* Host Avatar & Name */}
                  <div className="flex items-center gap-3 mb-6">
                    <img
                      src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
                      alt="Chris Halaska"
                      className="w-10 h-10 rounded-full object-cover border border-zinc-700 shadow-md"
                    />
                    <span className="text-xs text-zinc-400 font-medium block">
                      Chris Halaska
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight mb-3">
                    Intro with Chris
                  </h3>

                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-8">
                    Let's discuss how I can help you.
                    <br />
                    Trusted by Google, Ogilvy, Immutable and 40+ startups
                  </p>

                  {/* Slot Details */}
                  <div className="space-y-4 text-xs md:text-sm text-zinc-300">
                    {/* Date/Time */}
                    <div className="flex items-start gap-3 text-zinc-200">
                      <Calendar className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-white">
                          {selectedDate}
                        </div>
                        <div className="text-xs text-zinc-400">
                          {selectedTime}
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsChangingDateTime(!isChangingDateTime)}
                          className="text-[11px] text-emerald-400 hover:underline mt-1 block font-medium cursor-pointer"
                        >
                          {isChangingDateTime ? 'Hide date picker' : 'Change date/time'}
                        </button>
                      </div>
                    </div>

                    {/* Change Date/Time Selector */}
                    {isChangingDateTime && (
                      <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 space-y-3 animate-fade-in-up">
                        <div>
                          <label className="text-[11px] text-zinc-400 block mb-1 font-medium">Select Date</label>
                          <select
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full bg-zinc-800 text-white text-xs rounded px-2 py-1.5 border border-zinc-700 focus:outline-none"
                          >
                            {datesList.map((d) => (
                              <option key={d} value={d}>
                                {d}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-[11px] text-zinc-400 block mb-1 font-medium">Select Time Slot</label>
                          <select
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                            className="w-full bg-zinc-800 text-white text-xs rounded px-2 py-1.5 border border-zinc-700 focus:outline-none"
                          >
                            {timesList.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Duration */}
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>30m</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-3">
                      <Video className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>Google Meet</span>
                    </div>

                    {/* Timezone */}
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-zinc-400 shrink-0" />
                      <span>{timezone}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Booking Form */}
              <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-zinc-200 mb-1.5">
                      Your name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0D0E11] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-zinc-200 mb-1.5">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0D0E11] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
                    />
                  </div>

                  {/* Business Name Input */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-zinc-200 mb-1.5">
                      Business name *
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Anthropic"
                      className="w-full bg-[#0D0E11] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
                    />
                  </div>

                  {/* What can we help with Textarea */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-zinc-200 mb-1.5">
                      What can we help with? *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={helpDetails}
                      onChange={(e) => setHelpDetails(e.target.value)}
                      placeholder="e.g. Agentic crypto platform"
                      className="w-full bg-[#0D0E11] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
                    />
                  </div>

                  {/* How did hear about us Radio Group */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-zinc-200 mb-2">
                      How did hear about us? *
                    </label>
                    <div className="space-y-2">
                      {hearAboutOptions.map((opt) => (
                        <label
                          key={opt}
                          className="flex items-center gap-3 cursor-pointer group text-xs md:text-sm text-zinc-300 hover:text-white"
                        >
                          <input
                            type="radio"
                            name="hearAbout"
                            value={opt}
                            checked={hearAbout === opt}
                            onChange={(e) => setHearAbout(e.target.value)}
                            className="w-4 h-4 accent-white bg-zinc-800 border-zinc-700 cursor-pointer"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Footer Terms & Buttons */}
                  <div className="pt-4 border-t border-zinc-800/80 flex flex-col gap-3">
                    <p className="text-[11px] text-zinc-400">
                      By proceeding, you agree to Cal.com's{' '}
                      <span className="font-semibold text-zinc-300">Terms</span> and{' '}
                      <span className="font-semibold text-zinc-300">Privacy Policy</span>.
                    </p>

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 text-xs md:text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-white text-black font-semibold rounded-lg text-xs md:text-sm hover:bg-zinc-200 transition-colors shadow-md cursor-pointer"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default BookingModal;

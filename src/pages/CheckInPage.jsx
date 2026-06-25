import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import KioskLayout from '../components/layout/KioskLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useCheckIn } from '../context/CheckInContext';
import { RETURNING_EMAIL } from '../data/visitors';

export default function CheckInPage() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const { setValues } = useCheckIn();
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email address is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    
    if (email.trim() && !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setValues(email.trim(), phone.trim());

    if (email.toLowerCase().trim() === RETURNING_EMAIL.toLowerCase().trim()) {
      navigate('/check-in/returning');
    } else {
      navigate('/check-in/new');
    }
  };

  return (
    <KioskLayout>
      <div className="text-center mb-1">
        <h1 className="text-xl font-extrabold text-[#F0F2FF] tracking-tight">Welcome to Zoracom</h1>
        <p className="text-xs text-[#8B90A8] mt-1 leading-relaxed">
          Please enter your credentials to initiate your secure check-in.
        </p>
      </div>

      <form onSubmit={handleContinue} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="your.name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />

        <Input
          label="Phone Number"
          id="phone"
          type="tel"
          placeholder="e.g. 08012345678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
        />

        <Button type="submit" variant="primary" className="mt-2">
          Continue
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Button>
      </form>

      {/* Mandatory Sign Out notice */}
      <div className="mt-4 pt-4 border-t border-[#2E3348]/40 flex items-start gap-2.5 text-left bg-red-500/5 p-2.5 rounded-lg">
        <svg className="w-4.5 h-4.5 text-red-400 shrink-0 mt-0.5 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-[11px] text-[#8B90A8] leading-relaxed">
          <strong className="text-red-400 font-semibold uppercase tracking-wide text-[9px] block mb-0.5">Departure Requirement</strong>
          To ensure security clearance, all visitors are strictly required to report back to reception to <strong className="text-[#F0F2FF] font-semibold">Sign Out</strong> and log their departure before leaving the premises.
        </p>
      </div>
    </KioskLayout>
  );
}

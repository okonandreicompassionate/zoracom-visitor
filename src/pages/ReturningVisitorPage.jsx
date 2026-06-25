import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import KioskLayout from '../components/layout/KioskLayout';
import VisitorCard from '../components/checkin/VisitorCard';
import CheckInForm from '../components/checkin/CheckInForm';
import { RETURNING_VISITOR, VISITORS } from '../data/visitors';

export default function ReturningVisitorPage() {
  const [host, setHost] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleCheckIn = () => {
    if (!host.trim()) {
      setError('Please specify the host you are visiting');
      return;
    }
    setError('');

    // Create visitor record and save to local storage
    const newVisitor = {
      id: `v-${Date.now()}`,
      name: RETURNING_VISITOR.name,
      email: RETURNING_VISITOR.email,
      phone: RETURNING_VISITOR.phone,
      company: RETURNING_VISITOR.company,
      host: host.trim(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
      type: 'returning',
      status: 'Checked In',
      visitHistory: RETURNING_VISITOR.visitHistory,
    };

    const saved = localStorage.getItem('zoracom_visitors');
    let currentList = [];
    if (saved) {
      try {
        currentList = JSON.parse(saved);
      } catch (e) {
        currentList = [...VISITORS];
      }
    } else {
      currentList = [...VISITORS];
    }
    
    currentList.unshift(newVisitor);
    localStorage.setItem('zoracom_visitors', JSON.stringify(currentList));

    navigate('/success');
  };

  const fields = [
    {
      id: 'host',
      label: 'Host Name',
      type: 'text',
      placeholder: 'Who are you visiting? (e.g. Sarah)',
      value: host,
      onChange: (e) => setHost(e.target.value),
      error: error,
    },
  ];

  return (
    <KioskLayout>
      <div className="flex flex-col gap-5">
        {/* Navigation line */}
        <div className="flex items-center justify-between">
          <Link
            to="/check-in"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B90A8] hover:text-[#F0F2FF] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back
          </Link>
          <span className="text-xs font-bold text-accent uppercase tracking-wider">Returning Guest</span>
        </div>

        <div className="text-center">
          <h2 className="text-lg font-extrabold text-[#F0F2FF]">Confirm Identity</h2>
          <p className="text-xs text-[#8B90A8] mt-1">We found your credentials. Please review and specify your host.</p>
        </div>

        {/* Profile Card */}
        <VisitorCard visitor={RETURNING_VISITOR} />

        {/* Dynamic form */}
        <CheckInForm
          fields={fields}
          onSubmit={handleCheckIn}
          submitLabel="Complete Check-In"
        />
      </div>
    </KioskLayout>
  );
}

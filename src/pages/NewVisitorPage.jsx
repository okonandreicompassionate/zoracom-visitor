import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import KioskLayout from '../components/layout/KioskLayout';
import CheckInForm from '../components/checkin/CheckInForm';
import { useCheckIn } from '../context/CheckInContext';
import { VISITORS } from '../data/visitors';

export default function NewVisitorPage() {
  const { checkInData } = useCheckIn();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(checkInData.email || '');
  const [phone, setPhone] = useState(checkInData.phone || '');
  const [company, setCompany] = useState('');
  const [host, setHost] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (checkInData.email) setEmail(checkInData.email);
    if (checkInData.phone) setPhone(checkInData.phone);
  }, [checkInData]);

  const handleCheckIn = () => {
    const newErrors = {};
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!email.trim()) newErrors.email = 'Email address is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (!company.trim()) newErrors.company = 'Company is required';
    if (!host.trim()) newErrors.host = 'Host is required';

    if (email.trim() && !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    // Create visitor record and save to local storage
    const newVisitor = {
      id: `v-${Date.now()}`,
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      host: host.trim(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0],
      type: 'new',
      status: 'Checked In',
      visitHistory: [],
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
      id: 'fullName',
      label: 'Full Name',
      type: 'text',
      placeholder: 'e.g. Jane Doe',
      value: fullName,
      onChange: (e) => setFullName(e.target.value),
      error: errors.fullName,
    },
    {
      id: 'email',
      label: 'Email Address',
      type: 'email',
      placeholder: 'your.name@example.com',
      value: email,
      onChange: (e) => setEmail(e.target.value),
      error: errors.email,
    },
    {
      id: 'phone',
      label: 'Phone Number',
      type: 'tel',
      placeholder: 'e.g. 08012345678',
      value: phone,
      onChange: (e) => setPhone(e.target.value),
      error: errors.phone,
    },
    {
      id: 'company',
      label: 'Company',
      type: 'text',
      placeholder: 'e.g. Zenith Tech',
      value: company,
      onChange: (e) => setCompany(e.target.value),
      error: errors.company,
    },
    {
      id: 'host',
      label: 'Visiting Host',
      type: 'text',
      placeholder: 'Who is hosting you? (e.g. David)',
      value: host,
      onChange: (e) => setHost(e.target.value),
      error: errors.host,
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
          <span className="text-xs font-bold text-success uppercase tracking-wider">Registration Form</span>
        </div>

        <div className="text-center">
          <h2 className="text-lg font-extrabold text-[#F0F2FF]">Visitor Registration</h2>
          <p className="text-xs text-[#8B90A8] mt-1 leading-relaxed">
            Please fill in details below to register your visit.
          </p>
        </div>

        <CheckInForm
          fields={fields}
          onSubmit={handleCheckIn}
          submitLabel="Register & Check-In"
        />
      </div>
    </KioskLayout>
  );
}

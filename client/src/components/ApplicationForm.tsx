/**
 * UAB Bank — Application Form (Step 4)
 * Design: Premium Banking Elegance
 * Features: Inline validation, mobile-friendly inputs
 */

import { useState } from 'react';
import { User, Phone, Mail, Globe, CreditCard, ChevronDown } from 'lucide-react';

export interface ApplicantData {
  title: string;
  fullName: string;
  phone: string;
  email: string;
  nationality: string;
  idType: string;
  idNumber: string;
}

interface ApplicationFormProps {
  data: ApplicantData;
  onChange: (data: ApplicantData) => void;
  errors: Partial<Record<keyof ApplicantData, string>>;
}

function FormField({
  label,
  error,
  children,
  required,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-sm font-semibold"
        style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {label}
        {required && <span style={{ color: '#E31E24' }}> *</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs" style={{ color: '#E31E24', fontFamily: "'Inter', sans-serif" }}>
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="uab-input appearance-none pr-10"
        style={{ color: value ? '#111827' : '#9ca3af' }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: '#9ca3af' }}
      />
    </div>
  );
}

export function ApplicationForm({ data, onChange, errors }: ApplicationFormProps) {
  const update = (field: keyof ApplicantData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Title + Full Name */}
      <div className="grid grid-cols-3 gap-3">
        <FormField label="Title" required>
          <SelectField
            value={data.title}
            onChange={v => update('title', v)}
            options={[
              { value: 'Mr', label: 'Mr' },
              { value: 'Ms', label: 'Ms' },
              { value: 'Mrs', label: 'Mrs' },
              { value: 'Dr', label: 'Dr' },
            ]}
            placeholder="Select"
          />
        </FormField>
        <div className="col-span-2">
          <FormField label="Full Name" error={errors.fullName} required>
            <div className="relative flex items-center">
              <User size={16} className="absolute left-3" style={{ color: '#9ca3af' }} />
              <input
                type="text"
                value={data.fullName}
                onChange={e => update('fullName', e.target.value)}
                className="uab-input"
                style={{ paddingLeft: '2.5rem', borderColor: errors.fullName ? '#E31E24' : undefined }}
                placeholder="Enter your full name"
              />
            </div>
          </FormField>
        </div>
      </div>

      {/* Phone */}
      <FormField label="Phone Number" error={errors.phone} required>
        <div className="relative flex items-center">
          <Phone size={16} className="absolute left-3" style={{ color: '#9ca3af' }} />
          <input
            type="tel"
            value={data.phone}
            onChange={e => update('phone', e.target.value)}
            className="uab-input"
            style={{ paddingLeft: '2.5rem', borderColor: errors.phone ? '#E31E24' : undefined }}
            placeholder="09XXXXXXXXX"
          />
        </div>
      </FormField>

      {/* Email */}
      <FormField label="Email Address" error={errors.email} required>
        <div className="relative flex items-center">
          <Mail size={16} className="absolute left-3" style={{ color: '#9ca3af' }} />
          <input
            type="email"
            value={data.email}
            onChange={e => update('email', e.target.value)}
            className="uab-input"
            style={{ paddingLeft: '2.5rem', borderColor: errors.email ? '#E31E24' : undefined }}
            placeholder="your@email.com"
          />
        </div>
      </FormField>

      {/* Nationality */}
      <FormField label="Nationality" error={errors.nationality} required>
        <div className="relative flex items-center">
          <Globe size={16} className="absolute left-3" style={{ color: '#9ca3af' }} />
          <SelectField
            value={data.nationality}
            onChange={v => update('nationality', v)}
            options={[
              { value: 'myanmar', label: 'Myanmar' },
              { value: 'chinese', label: 'Chinese' },
              { value: 'thai', label: 'Thai' },
              { value: 'indian', label: 'Indian' },
              { value: 'other', label: 'Other' },
            ]}
            placeholder="Select nationality"
          />
        </div>
      </FormField>

      {/* ID Type + Number */}
      <div className="grid grid-cols-2 gap-3">
        <FormField label="ID Type" required>
          <SelectField
            value={data.idType}
            onChange={v => update('idType', v)}
            options={[
              { value: 'nrc', label: 'NRC' },
              { value: 'passport', label: 'Passport' },
            ]}
            placeholder="Select"
          />
        </FormField>
        <FormField label="ID Number" error={errors.idNumber} required>
          <div className="relative flex items-center">
            <CreditCard size={16} className="absolute left-3" style={{ color: '#9ca3af' }} />
            <input
              type="text"
              value={data.idNumber}
              onChange={e => update('idNumber', e.target.value)}
              className="uab-input"
              style={{ paddingLeft: '2.5rem', borderColor: errors.idNumber ? '#E31E24' : undefined }}
              placeholder={data.idType === 'passport' ? 'MA000000' : '12/ABCDE(N)000000'}
            />
          </div>
        </FormField>
      </div>
    </div>
  );
}

export function validateApplicantData(data: ApplicantData): Partial<Record<keyof ApplicantData, string>> {
  const errors: Partial<Record<keyof ApplicantData, string>> = {};
  if (!data.fullName.trim()) errors.fullName = 'Full name is required';
  if (!data.phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^(09|\+959)\d{7,9}$/.test(data.phone.replace(/\s/g, ''))) errors.phone = 'Enter a valid Myanmar phone number';
  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address';
  if (!data.nationality) errors.nationality = 'Please select nationality';
  if (!data.idNumber.trim()) errors.idNumber = 'ID number is required';
  return errors;
}

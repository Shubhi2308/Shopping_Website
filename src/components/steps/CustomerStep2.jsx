import React, { useState } from 'react';
import './CustomerStep1.css';

export default function CustomerStep2({ formData, setFormData, nextStep, prevStep }) {
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateAndNext = () => {
    const { Address, State, phone } = formData;

    // ✅ Required fields check
    if (!Address || !State || !phone) {
      setError('All fields are required');
      return;
    }

    // ✅ Phone number validation
    if (!/^\d{10}$/.test(phone)) {
      setError('Phone number must be 10 digits');
      return;
    }

    // ✅ All validations passed
    setError('');
    nextStep();
  };

  return (
    <div className="customer-step">
      <h3>Step 2: Contact Info</h3>
      <input
        type="text"
        name="Address"
        placeholder="Address"
        value={formData.Address || ''}
        onChange={handleChange}
      />
      <input
        type="text"
        name="State"
        placeholder="State"
        value={formData.State || ''}
        onChange={handleChange}
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone || ''}
        onChange={handleChange}
      />
      {error && <div style={{ color: 'red', marginTop: '8px' }}>{error}</div>}
      <div className="buttons">
        <button onClick={prevStep}>Back</button>
        <button onClick={validateAndNext}>Next</button>
      </div>
    </div>
  );
}

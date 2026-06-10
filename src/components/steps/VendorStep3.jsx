import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
//import { useNavigate } from 'react-router-dom';
import './CustomerStep1.css';

export default function VendorStep3({ formData, setFormData, prevStep, nextStep, finish }) {
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  //const navigate = useNavigate();

  // All fields change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Finish button validation and save credentials
  const handleFinish = () => {
    const email = formData.email || "";

    if (!formData.email || !formData.password || !formData.confirmPassword) {
      setError("All fields required");
      return;
    }

    // ✅ Gmail validation
    if (!/^[\w.%+-]+@gmail\.com$/.test(email)) {
      setError("Email must be a valid using @ keyword");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError('');

    // Save credentials to localStorage for login use
    // localStorage.setItem('registeredEmail', formData.email);
    // localStorage.setItem('registeredPassword', formData.password);

    finish(); // registration complete logic
    //navigate('/login');
  };

  return (
    <div className="customer-step">
      <h3>Step 3: Login Info</h3>

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email || ''}
        onChange={handleChange}
      />

      {/* Password */}
      <div className="password-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password || ''}
          onChange={handleChange}
        />
        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {/* Confirm Password */}
      <div className="password-wrapper">
        <input
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword || ''}
          onChange={handleChange}
        />
        <span
          className="eye-icon"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>
      {error && <div style={{ color: 'red', marginTop: '8px' }}>{error}</div>}
      <div className="buttons">
        {prevStep && <button onClick={prevStep}>Back</button>}
        {nextStep && <button onClick={nextStep}>Next</button>}
        {finish && <button onClick={handleFinish}>Finish</button>}
      </div>
    </div>
  );
}

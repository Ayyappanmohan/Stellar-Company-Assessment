import React, { useState } from 'react';
import './Auth.css';

const Register = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    dob: '',
    languages: [],
    country: '',
    state: '',
    city: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, selectedOptions } = e.target;
    if (type === 'select-multiple') {
      const values = Array.from(selectedOptions).map(opt => opt.value);
      setForm({ ...form, [name]: values });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = 'First name is required';
    if (!form.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!form.username) newErrors.username = 'Username is required';
    if (!form.country) newErrors.country = 'Country is required';
    if (!form.languages.length) newErrors.languages = 'Select at least one language';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Register form submitted:', form);
      // TODO: connect with backend later
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input type="text" name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} />
        {errors.firstName && <span className="error">{errors.firstName}</span>}

        <input type="text" name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} />

        <input type="text" name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        {errors.username && <span className="error">{errors.username}</span>}

        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}

        <input type="date" name="dob" value={form.dob} onChange={handleChange} />

        <label>Known Languages:</label>
        <select name="languages" multiple onChange={handleChange}>
          <option value="English">English</option>
          <option value="Tamil">Tamil</option>
          <option value="Hindi">Hindi</option>
        </select>
        {errors.languages && <span className="error">{errors.languages}</span>}

        <select name="country" value={form.country} onChange={handleChange}>
          <option value="">--Select Country--</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>
        {errors.country && <span className="error">{errors.country}</span>}

        <select name="state" value={form.state} onChange={handleChange}>
          <option value="">--Select State--</option>
          <option value="Tamil Nadu">Tamil Nadu</option>
          <option value="California">California</option>
        </select>

        <select name="city" value={form.city} onChange={handleChange}>
          <option value="">--Select City--</option>
          <option value="Chennai">Chennai</option>
          <option value="Los Angeles">Los Angeles</option>
        </select>

        <button type="submit">Submit</button>
        <button type="button" onClick={() => window.location.href = '/login'}>Go to Login</button>
      </form>
    </div>
  );
};

export default Register;

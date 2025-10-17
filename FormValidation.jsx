import { useState } from 'react';

function FormValidation() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  
  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  // Handle email change
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !validateEmail(value)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };
  
  // Handle password change
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  
  // Check if form is valid
  const isFormValid = () => {
    return email && password && validateEmail(email) && password.length >= 6;
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      alert('Form submitted successfully!');
      console.log({ email, password });
    }
  };
  
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={handleEmailChange}
            style={{ 
              width: '100%', 
              padding: '8px',
              border: emailError ? '1px solid red' : '1px solid #ccc'
            }}
          />
          {emailError && (
            <p style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
              {emailError}
            </p>
          )}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        
        <button 
          type="submit" 
          disabled={!isFormValid()}
          style={{
            padding: '10px 20px',
            backgroundColor: !isFormValid() ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            cursor: !isFormValid() ? 'not-allowed' : 'pointer'
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormValidation;

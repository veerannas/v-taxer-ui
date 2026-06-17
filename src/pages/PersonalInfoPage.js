import React, { useState, useEffect } from 'react';
import './CustomerDashboard.css';
import { BASE_URL } from '../config';
const PersonalInfoPage = () => {
  const [userId, setUserId] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    alternatePhone: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [originalData, setOriginalData] = useState({});
 
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        setError('');
       
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
          throw new Error('Please login again to access your data');
        }
 
        const response = await fetch(`${BASE_URL}/api/customer/email/${userEmail}`);
       
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }
 
        const userData = await response.json();
        console.log('Fetched user data:', userData);
       
        setFormData({
          firstName: userData.firstName || '',
          middleName: userData.middleName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          phone: userData.phone || '',
          alternatePhone: userData.alternatePhone || ''
        });
        setOriginalData({
          firstName: userData.firstName || '',
          middleName: userData.middleName || '',
          lastName: userData.lastName || '',
          phone: userData.phone || '',
          alternatePhone: userData.alternatePhone || ''
        });
        setUserId(userData.id);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
 
    fetchUserData();
  }, []);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
 
  const handleEdit = () => {
    setIsEditing(true);
  };
 
  const handleCancel = () => {
    setFormData(prev => ({
      ...prev,
      ...originalData
    }));
    setIsEditing(false);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Submitting data:', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        middleName: formData.middleName,
        phone: formData.phone,
        alternatePhone: formData.alternatePhone
      });
 
      const response = await fetch(`${BASE_URL}/api/customer/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          middleName: formData.middleName,
          phone: formData.phone,
          alternatePhone: formData.alternatePhone
        })
      });
 
      const responseData = await response.json();
      console.log('Update response:', responseData);
 
      if (!response.ok) {
        throw new Error(responseData.message || 'Update failed');
      }
 
      setOriginalData({
        firstName: formData.firstName,
        middleName: formData.middleName,
        lastName: formData.lastName,
        phone: formData.phone,
        alternatePhone: formData.alternatePhone
      });
     
      setIsEditing(false);
      alert('Information updated successfully!');
     
      // Refresh data to confirm it was saved
      const refreshResponse = await fetch(`${BASE_URL}/api/customer/email/${formData.email}`);
      const refreshedData = await refreshResponse.json();
      console.log('Refreshed data:', refreshedData);
     
    } catch (err) {
      console.error('Update error:', err);
      alert(`Update failed: ${err.message}`);
    }
  };
 
  return (
    <div className="personal-info-page">
      {loading && <div className="loading-message">Loading your information...</div>}
      {error && <div className="error-message">Error: {error}</div>}
 
      <div className="welcome-header">
        <h1>Welcome, {formData.firstName} {formData.lastName}</h1>
      </div>
 
      <section className="personal-info-card">
        <h2>Personal Information</h2>
        <form onSubmit={handleSubmit}>
          <div className="info-grid">
            <div className="info-group">
              <label>First Name<span className="required-asterisk">*</span></label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                disabled={!isEditing}
              />
            </div>
 
            <div className="info-group">
              <label>Email<span className="required-asterisk">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                className="read-only-field"
              />
            </div>
 
            <div className="info-group">
              <label>Middle Name</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
 
            <div className="info-group">
              <label>Phone<span className="required-asterisk">*</span></label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={!isEditing}
              />
            </div>
 
            <div className="info-group">
              <label>Last Name<span className="required-asterisk">*</span></label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                disabled={!isEditing}
              />
            </div>
 
            <div className="info-group">
              <label>Alternate Phone</label>
              <input
                type="tel"
                name="alternatePhone"
                value={formData.alternatePhone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
 
          <div className="button-group">
            {!isEditing ? (
              <button
                type="button"
                className="edit-btn"
                onClick={handleEdit}
              >
                EDIT
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="update-btn"
                >
                  UPDATE
                </button>
              </>
            )}
          </div>
        </form>
      </section>
    </div>
  );
};
 
export default PersonalInfoPage;
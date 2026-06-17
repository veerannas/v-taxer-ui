import React, { useEffect, useState, useRef } from 'react';
import {
  FiSearch, FiEdit2, FiTrash2, FiDownload,
  FiPaperclip, FiSend, FiFile, FiUser, FiPhone, 
  FiMail, FiMapPin, FiCreditCard, FiCalendar, FiX, FiChevronLeft, FiChevronRight
} from "react-icons/fi";
import { FaRegFilePdf, FaRegFileWord, FaRegFileExcel, FaRegFileImage, FaRegFileAlt } from "react-icons/fa";
import './Customers.css';
import { BASE_URL } from '../config';

const Customers = () => {
  const [allCustomers, setAllCustomers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerFiles, setCustomerFiles] = useState([]);
  const [showAddEditForm, setShowAddEditForm] = useState(false);
  const [communications, setCommunications] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ssn: '',
    state: '',
    status: 'not filled',
    lastTaxReturnYear: ''
  });
  
  const US_STATES = [
    "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
    "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois",
    "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland",
    "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana",
    "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
    "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania",
    "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah",
    "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"
  ];

  const fileSectionRef = useRef(null);
  const customersPerPage = 8;

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/api/admin/customers`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch customers');

      const data = await response.json();
      setAllCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
      alert('Failed to load customers: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomerFiles = async (customerId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/admin/customers/${customerId}/all-files`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (!response.ok) throw new Error('Failed to fetch files');

      const data = await response.json();
      
      const combinedFiles = [
        ...(data.adminFiles || []).map(f => ({ 
          ...f, 
          source: 'admin',
          id: f.id,
          fileContent: f.fileData ? 
            `data:${f.fileType};base64,${arrayBufferToBase64(f.fileData)}` : null
        })),
        ...(data.customerFiles || []).map(f => ({ 
          ...f, 
          source: 'customer',
          id: f.id,
          fileContent: f.fileContent
        }))
      ];
      
      setCustomerFiles(combinedFiles);
    } catch (error) {
      console.error('Error fetching files:', error);
    }
  };

  const arrayBufferToBase64 = (buffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer.data || buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  const fetchCustomerCommunications = async (customerId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/admin/customers/${customerId}/communications`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (!response.ok) throw new Error('Failed to fetch communications');

      const comms = await response.json();
      setCommunications(comms);
    } catch (error) {
      console.error('Error fetching communications:', error);
    }
  };

  const handleCustomerClick = async (customer) => {
    setSelectedCustomer(customer);
    await fetchCustomerFiles(customer.id);
    await fetchCustomerCommunications(customer.id);
    
    setTimeout(() => {
      if (fileSectionRef.current) {
        fileSectionRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const filteredCustomers = allCustomers.filter(customer => {
    const name = `${customer.firstName || ''} ${customer.lastName || ''}`.toLowerCase();
    const matchesSearch = name.includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (customer.ssn && customer.ssn.includes(searchTerm));
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);
  const indexOfLastCustomer = currentPage * customersPerPage;
  const indexOfFirstCustomer = indexOfLastCustomer - customersPerPage;
  const currentCustomers = filteredCustomers.slice(indexOfFirstCustomer, indexOfLastCustomer);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files).slice(0, 5);
    setUploadFiles(selectedFiles);
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...uploadFiles];
    updatedFiles.splice(index, 1);
    setUploadFiles(updatedFiles);
  };

  const handleDeleteFile = async (fileId) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;

    try {
      const response = await fetch(`${BASE_URL}/api/admin/customers/files/${fileId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete file');
      }

      alert("File deleted successfully!");
      await fetchCustomerFiles(selectedCustomer.id);
    } catch (err) {
      console.error("Error deleting file:", err);
      alert("Error deleting file: " + err.message);
    }
  };

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setFormData({
      firstName: customer.firstName || '',
      lastName: customer.lastName || '',
      email: customer.email || '',
      phone: customer.phone || '',
      ssn: customer.ssn || '',
      state: customer.state || '',
      status: customer.status || 'not filled',
      lastTaxReturnYear: customer.lastTaxReturnYear || ''
    });
    setShowAddEditForm(true);
  };

  const handleDeleteCustomer = async (customerId) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        const response = await fetch(
          `${BASE_URL}/api/admin/customers/${customerId}`,
          {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to delete customer');
        }

        alert('Customer deleted successfully!');
        setSelectedCustomer(null);
        await fetchCustomers();
      } catch (error) {
        console.error('Error deleting customer:', error);
        alert(`Failed to delete customer: ${error.message}`);
      }
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    try {
      let response;
      const url = selectedCustomer 
        ? `${BASE_URL}/api/admin/customers/${selectedCustomer.id}`
        : `${BASE_URL}/api/admin/customers`;

      const method = selectedCustomer ? 'PUT' : 'POST';

      response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || (selectedCustomer ? 'Failed to update customer' : 'Failed to add customer'));
      }

      const result = await response.json();
      alert(selectedCustomer ? 'Customer updated successfully!' : 'Customer added successfully!');
      
      setShowAddEditForm(false);
      await fetchCustomers();
      
      if (selectedCustomer && result.id === selectedCustomer.id) {
        const updated = allCustomers.find(c => c.id === selectedCustomer.id);
        if (updated) setSelectedCustomer(updated);
      }
    } catch (error) {
      console.error('Error saving customer:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const handleSendFiles = async () => {
    if (!selectedCustomer || uploadFiles.length === 0) {
      alert('Please select at least one file');
      return;
    }

    setIsSending(true);

    try {
      const formData = new FormData();
      uploadFiles.forEach(file => {
        formData.append('file', file);
      });

      if (message) {
        formData.append('message', message);
      }

      const response = await fetch(
        `${BASE_URL}/api/admin/customers/${selectedCustomer.id}/upload`,
        {
          method: 'POST',
          body: formData,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to upload files');
      }

      await fetchCustomers();
      await fetchCustomerFiles(selectedCustomer.id);
      await fetchCustomerCommunications(selectedCustomer.id);

      alert('Files uploaded successfully!');
      setUploadFiles([]);
      setMessage('');
    } catch (error) {
      console.error('Error sending files:', error);
      alert(`Failed to send files: ${error.message}`);
    } finally {
      setIsSending(false);
    }
  };

  const getFileIcon = (fileName) => {
    const extension = fileName?.split('.').pop().toLowerCase();
    switch(extension) {
      case 'pdf':
        return <FaRegFilePdf className="file-icon pdf" />;
      case 'doc':
      case 'docx':
        return <FaRegFileWord className="file-icon word" />;
      case 'xls':
      case 'xlsx':
      case 'csv':
        return <FaRegFileExcel className="file-icon excel" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return <FaRegFileImage className="file-icon image" />;
      default:
        return <FaRegFileAlt className="file-icon generic" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownloadFile = async (file) => {
    try {
      if (file.fileContent) {
        const base64Data = file.fileContent.split(',')[1] || file.fileContent;
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: file.fileType || 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = file.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        const response = await fetch(
          `${BASE_URL}/api/admin/customers/files/${file.id}/download`,
          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
            credentials: 'include'
          }
        );

        if (!response.ok) throw new Error('Download failed');

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error('Download error:', err);
      alert(`Failed to download file: ${err.message}`);
    }
  };

  return (
    <div className="customers-page">
      <div className="customers-header">
        <h1>Customer Management</h1>
        <div className="controls">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search customers by name, email or SSN..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className="actions">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Status</option>
              <option value="filled">Filled</option>
              <option value="not filled">Not Filled</option>
            </select>
          </div>
        </div>
      </div>

      <div className="customers-table-container">
        <div className="customers-table-wrapper">
          {loading ? (
            <div className="loading">Loading customers...</div>
          ) : (
            <>
              <table className="customers-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Tax Info</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentCustomers.length > 0 ? (
                    currentCustomers.map(customer => (
                      <tr 
                        key={customer.id} 
                        className={`customer-row ${selectedCustomer?.id === customer.id ? 'selected' : ''}`}
                        onClick={() => handleCustomerClick(customer)}
                      >
                        <td>
                          <div className="customer-avatar">
                            {customer.firstName?.charAt(0) || 'C'}
                          </div>
                          <div className="customer-info">
                            <div className="customer-name">
                              {customer.firstName} {customer.lastName}
                            </div>
                            <div className="customer-id">ID: {customer.id.substring(0, 8)}...</div>
                          </div>
                        </td>
                        <td>
                          <div className="customer-contact">
                            <div className="customer-email">{customer.email}</div>
                            <div className="customer-phone">{customer.phone || 'No phone'}</div>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${customer.status?.replace(' ', '-') || 'not-filled'}`}>
                            {customer.status || 'not filled'}
                          </span>
                        </td>
                        <td>
                          <div className="tax-info">
                            <div className="tax-year">Last Tax Year: {customer.lastTaxReturnYear || 'N/A'}</div>
                            <div className="tax-state">State: {customer.state || 'N/A'}</div>
                          </div>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="edit-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditCustomer(customer);
                              }}
                              title="Edit customer"
                            >
                              <FiEdit2 /> Edit
                            </button>
                            <button 
                              className="delete-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteCustomer(customer.id);
                              }}
                              title="Delete customer"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="no-results">
                        No customers found matching your criteria
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {filteredCustomers.length > 0 && (
                <div className="pagination">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                  >
                    <FiChevronLeft /> Previous
                  </button>
                  <span className="page-info">
                    Page {currentPage} of {totalPages} • {filteredCustomers.length} customers
                  </span>
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="pagination-btn"
                  >
                    Next <FiChevronRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {selectedCustomer && (
          <div className="customer-details-section">
            <div className="customer-details">
              <div className="customer-info">
                <div className="info-header">
                  <h2>
                    <span className="customer-avatar large">
                      {selectedCustomer.firstName?.charAt(0) || 'C'}
                    </span>
                    {selectedCustomer.firstName} {selectedCustomer.lastName}
                    <span className={`status ${selectedCustomer.status?.replace(' ', '-') || 'not-filled'}`}>
                      {selectedCustomer.status || 'not filled'}
                    </span>
                  </h2>
                  <div className="customer-id">Customer ID: {selectedCustomer.id}</div>
                </div>

                <div className="info-grid">
                  <div className="info-item">
                    <div className="info-icon">
                      <FiMail />
                    </div>
                    <div className="info-content">
                      <label>Email</label>
                      <p>{selectedCustomer.email || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-icon">
                      <FiPhone />
                    </div>
                    <div className="info-content">
                      <label>Phone</label>
                      <p>{selectedCustomer.phone || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-icon">
                      <FiCreditCard />
                    </div>
                    <div className="info-content">
                      <label>SSN</label>
                      <p>{selectedCustomer.ssn ? `****-${selectedCustomer.ssn.slice(-4)}` : 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-icon">
                      <FiMapPin />
                    </div>
                    <div className="info-content">
                      <label>State</label>
                      <p>{selectedCustomer.state || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-icon">
                      <FiCalendar />
                    </div>
                    <div className="info-content">
                      <label>Last Tax Year</label>
                      <p>{selectedCustomer.lastTaxReturnYear || 'Not filed yet'}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <div className="info-icon">
                      <FiUser />
                    </div>
                    <div className="info-content">
                      <label>Customer Since</label>
                      <p>{formatDate(selectedCustomer.createdAt)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="file-section" ref={fileSectionRef}>
                <h3>
                  <FiPaperclip className="section-icon" />
                  File Management
                </h3>
                
                <div className="file-upload">
                  <div className="upload-area">
                    <label className="upload-btn">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                      />
                      <div className="upload-content">
                        <div className="upload-icon">
                          <FiPaperclip size={24} />
                        </div>
                        <div className="upload-text">
                          <div className="upload-title">Click to browse or drag files here</div>
                          <div className="upload-subtitle">Max 5 files, 10MB each (PDF, DOC, XLS, JPG, PNG)</div>
                        </div>
                      </div>
                    </label>
                  </div>

                  {uploadFiles.length > 0 && (
                    <div className="file-preview">
                      <div className="preview-header">
                        <span>Files to send ({uploadFiles.length})</span>
                        <button 
                          className="clear-all" 
                          onClick={() => setUploadFiles([])}
                        >
                          Clear all
                        </button>
                      </div>
                      {uploadFiles.map((file, index) => (
                        <div key={index} className="file-item">
                          <div className="file-info">
                            {getFileIcon(file.name)}
                            <div className="file-details">
                              <span className="file-name">{file.name}</span>
                              <span className="file-size">{formatFileSize(file.size)}</span>
                            </div>
                          </div>
                          <button
                            className="remove-file"
                            onClick={() => handleRemoveFile(index)}
                            title="Remove file"
                          >
                            <FiX />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="message-box">
                    <label>Message to Customer (Optional)</label>
                    <textarea
                      placeholder={`Add a message for ${selectedCustomer.firstName}...`}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <button
                    className="send-btn"
                    onClick={handleSendFiles}
                    disabled={isSending || uploadFiles.length === 0}
                  >
                    <FiSend />
                    {isSending ? 'Sending...' : 'Send Files to Customer'}
                  </button>
                </div>

                {customerFiles.length > 0 && (
                  <div className="file-history">
                    <h4>
                      <FiFile className="section-icon" />
                      File History
                    </h4>
                    <div className="file-cards-container">
                      {customerFiles.map((file, index) => (
                        <div key={index} className="file-card">
                          <div className="file-header">
                            {getFileIcon(file.fileName)}
                            <div className="file-title">
                              <div className="file-name">{file.fileName}</div>
                              <div className="file-meta">
                                <span className="file-source">
                                  {file.source === 'admin' ? 'Sent by admin' : 'Uploaded by customer'}
                                </span>
                                <span className="file-date">{formatDate(file.uploadedAt || file.uploadDate)}</span>
                              </div>
                            </div>
                          </div>
                          <div className="file-message">
                            {file.message || file.remarks || 'No message provided'}
                          </div>
                          <div className="file-actions">
                            <button
                              onClick={() => handleDownloadFile(file)}
                              className="download-link"
                            >
                              <FiDownload /> Download
                            </button>
                            {file.source === 'admin' && (
                              <button
                                className="delete-file-btn"
                                onClick={() => handleDeleteFile(file.id)}
                              >
                                <FiTrash2 /> Delete
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {communications.length > 0 && (
                  <div className="communication-history">
                    <h4>
                      <FiFile className="section-icon" />
                      Communication History
                    </h4>
                    <div className="communications-list">
                      {communications.map((comm, index) => (
                        <div key={index} className="communication-item">
                          <div className="comm-header">
                            <span className="comm-date">{formatDate(comm.timestamp)}</span>
                            <span className="comm-status">Sent</span>
                          </div>
                          {comm.message && (
                            <div className="comm-message">
                              <div className="message-content">{comm.message}</div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {showAddEditForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{selectedCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
              <button className="close-btn" onClick={() => setShowAddEditForm(false)}>
                <FiX />
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>SSN (Last 4 digits)</label>
                  <input
                    type="text"
                    name="ssn"
                    value={formData.ssn}
                    onChange={handleFormChange}
                    maxLength="4"
                    pattern="\d{4}"
                    inputMode="numeric"
                    title="Please enter exactly 4 digits"
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleFormChange}
                  >
                    <option value="">-- Select State --</option>
                    {US_STATES.map(state => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Status *</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="filled">Filled</option>
                    <option value="not filled">Not Filled</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Last Tax Year</label>
                  <input
                    type="text"
                    name="lastTaxReturnYear"
                    value={formData.lastTaxReturnYear}
                    onChange={handleFormChange}
                    placeholder="YYYY"
                  />
                </div>
              </div>

              {/* Mark as Filled Section */}
              <div className="form-row">
                <div className="form-group">
                  <label>Tax Filing Status</label>
                  <div className="mark-filled-row">
                    {formData.status === 'filled' ? (
                      <span className="status-badge filled">Already Filled</span>
                    ) : (
                      <button
                        type="button"
                        className="filled-btn"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            status: 'filled',
                            lastTaxReturnYear: prev.lastTaxReturnYear || new Date().getFullYear().toString()
                          }));
                        }}
                      >
                        Mark as Filled
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowAddEditForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="submit-btn"
                >
                  {selectedCustomer ? 'Update Customer' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
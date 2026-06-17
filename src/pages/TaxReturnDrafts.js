import React, { useState, useEffect } from 'react';
import './TaxReturnDrafts.css';
import { FaUpload, FaDownload, FaTimes } from 'react-icons/fa';
import { BASE_URL } from '../config';

const TaxReturnDrafts = () => {
  const [documents, setDocuments] = useState([]);
  const [formData, setFormData] = useState({
    document: '',
    file: null,
    fileName: '',
    remarks: ''
  });
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isReplacing, setIsReplacing] = useState(false);

  const documentOptions = [
    'Tax Return Copy',
    'Form 8879',
    'Passport Copy',
    'Visa Copy',
    'State Id Proof/Driving License',
    'Other'
  ];

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        setError('');
        
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
          throw new Error('Please login again to access your data');
        }

        const response = await fetch(`${BASE_URL}/api/customer/email/${userEmail}`, {
          method: "GET",
          credentials: "include"
        });
        
        if (!response.ok) {
          throw new Error(`Failed to fetch user data: ${response.status}`);
        }

        const userData = await response.json();
        setUserId(userData.id);
        await fetchDocuments(userData.id);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const fetchDocuments = async (userId) => {
    try {
      const response = await fetch(`${BASE_URL}/api/admin/customers/${userId}/all-files`, {
        method: "GET",
        credentials: "include",
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch documents: ${response.status}`);
      }
      
      const data = await response.json();
      
      const combinedFiles = [
        ...(data.adminFiles || []).map(f => ({ 
          ...f, 
          source: 'admin',
          id: f.id,
          documentType: 'Admin Upload',
          uploadDate: f.uploadedAt,
          fileContent: null
        })),
        ...(data.customerFiles || []).map(f => ({ 
          ...f, 
          source: 'customer',
          id: f.id,
          documentType: f.documentType,
          uploadDate: f.uploadDate || f.uploadedAt,
          fileContent: f.fileContent
        }))
      ];
      
      setDocuments(combinedFiles);
    } catch (err) {
      console.error('Error fetching documents:', err);
      setError(err.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      
      if (file.size > MAX_FILE_SIZE) {
        alert('File size exceeds 10MB limit');
        return;
      }

      setFormData({
        ...formData,
        file: file,
        fileName: file.name
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.document || !formData.file) {
        alert('Please fill all required fields');
        return;
      }

      // Check if a file with the same name and type already exists
      const existingFile = documents.find(
        doc => doc.source === 'customer' && 
               doc.fileName === formData.file.name && 
               doc.documentType === formData.document
      );

      // If file exists, confirm replacement
      if (existingFile) {
        if (!window.confirm(`A ${formData.document} named "${formData.file.name}" already exists. Replace it?`)) {
          return; // User canceled the replacement
        }
        
        setIsReplacing(true);
        const deleteResponse = await fetch(
          `${BASE_URL}/api/customer/${userId}/documents/${existingFile.id}`,
          {
            method: 'DELETE',
            credentials: 'include',
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          }
        );

        if (!deleteResponse.ok) {
          throw new Error('Failed to delete existing file');
        }
      }

      // Upload the new file
      const formDataToSend = new FormData();
      formDataToSend.append('documentType', formData.document);
      formDataToSend.append('remarks', formData.remarks || '');
      formDataToSend.append('file', formData.file);

      const uploadResponse = await fetch(
        `${BASE_URL}/api/admin/customers/${userId}/customer-upload`,
        {
          method: 'POST',
          body: formDataToSend,
          credentials: 'include',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        throw new Error(errorText || 'Upload failed');
      }

      // Reset form and refresh documents
      setFormData({
        document: '',
        file: null,
        fileName: '',
        remarks: ''
      });
      document.getElementById('file-upload').value = '';
      
      await fetchDocuments(userId);
      alert(existingFile ? 'File replaced successfully!' : 'Document uploaded successfully!');
    } catch (err) {
      console.error('Upload error:', err);
      alert(`Upload failed: ${err.message}`);
    } finally {
      setIsReplacing(false);
    }
  };

  const handleDownload = async (fileId, fileName, source) => {
    try {
      if (source === 'customer') {
        // Handle customer-uploaded files (base64)
        const file = documents.find(d => d.id === fileId);
        if (!file || !file.fileContent) throw new Error('File content not available');
        
        // Extract base64 data (remove data URL prefix if present)
        const base64Data = file.fileContent.split(',')[1] || file.fileContent;
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        // Handle admin-uploaded files (direct download)
        const response = await fetch(
          `${BASE_URL}/api/admin/customers/files/${fileId}/download`, 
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
        link.download = fileName;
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

  const handleRemoveDocument = async (documentId) => {
    if (!window.confirm('Are you sure you want to delete this file?')) return;
    
    try {
      const docToDelete = documents.find(doc => doc.id === documentId);
      if (!docToDelete) throw new Error('File not found');
      
      const endpoint = docToDelete.source === 'admin'
        ? `${BASE_URL}/api/admin/customers/files/${documentId}`
        : `${BASE_URL}/api/customer/${userId}/documents/${documentId}`;

      const response = await fetch(endpoint, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setDocuments(documents.filter(doc => doc.id !== documentId));
      alert('File deleted successfully');
    } catch (err) {
      console.error('Delete error:', err);
      alert(`Failed to delete: ${err.message}`);
    }
  };

  if (loading) {
    return <div className="tax-return-container">Loading documents...</div>;
  }

  if (error) {
    return <div className="tax-return-container">Error: {error}</div>;
  }

  return (
    <div className="tax-return-container">
      <div className="tax-return-card">
        <h2>Tax Return Drafts</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="tax-return-grid">
            <div className="tax-return-group">
              <label className="required">Upload Document</label>
              <div className="file-upload-container">
                <input 
                  type="file" 
                  id="file-upload" 
                  className="file-upload-input"
                  onChange={handleFileChange}
                  required
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                <label htmlFor="file-upload" className="file-upload-btn">
                  Choose File
                </label>
                <span className="file-name-display">
                  {formData.fileName || 'No file chosen'}
                </span>
              </div>
            </div>

            <div className="tax-return-group">
              <label htmlFor="document-select" className="required">Document Type</label>
              <select 
                id="document-select"
                name="document"
                value={formData.document}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Document Type</option>
                {documentOptions.map((doc, index) => (
                  <option key={index} value={doc}>{doc}</option>
                ))}
              </select>
            </div>

            <div className="tax-return-group">
              <label htmlFor="remarks">Remarks</label>
              <textarea 
                id="remarks"
                name="remarks"
                placeholder="Enter any remarks here..."
                className="remarks-input"
                rows="4"
                value={formData.remarks}
                onChange={handleInputChange}
              ></textarea>
            </div>
          </div>

          <div className="submit-btn-container">
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isReplacing}
            >
              {isReplacing ? 'Replacing...' : 'Submit'}
            </button>
          </div>
        </form>

        <div className="documents-table-container">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Date</th>
                <th>Source</th>
                <th>Remarks</th>
                <th>File Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr className="no-data-row">
                  <td colSpan="6">No documents uploaded yet</td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.id}>
                    <td>{doc.documentType}</td>
                    <td>
                      {doc.uploadDate ? 
                        new Date(doc.uploadDate).toLocaleString() : 
                        'N/A'}
                    </td>
                    <td>
                      <span className={`source-badge ${doc.source}`}>
                        {doc.source === 'admin' ? 'From Admin' : 'Your Upload'}
                      </span>
                    </td>
                    <td>{doc.remarks || doc.message || '-'}</td>
                    <td>{doc.fileName}</td>
                    <td className="actions-cell">
                      <button 
                        onClick={() => handleDownload(doc.id, doc.fileName, doc.source)}
                        className="download-btn"
                      >
                        <FaDownload /> Download
                      </button>
                      <button 
                        onClick={() => handleRemoveDocument(doc.id)}
                        className="remove-btn"
                        disabled={doc.source === 'admin'}
                        title={doc.source === 'admin' ? 
                          "Contact admin to delete this file" : 
                          "Delete this file"}
                      >
                        <FaTimes />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TaxReturnDrafts;
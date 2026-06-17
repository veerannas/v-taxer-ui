import React, { useState, useEffect } from 'react';
import './OtherDocuments.css';
import { FaUpload, FaDownload, FaTimes, FaPlus } from 'react-icons/fa';
import { BASE_URL } from '../config';

const OtherDocuments = () => {
  const [files, setFiles] = useState({});
  const [disclosureAnswers, setDisclosureAnswers] = useState({
    fbarTaxpayer: '',
    fbarSpouse: '',
    fatcaTaxpayer: '',
    fatcaSpouse: ''
  });
  const [customSources, setCustomSources] = useState({
    income: [],
    deduction: [],
    disclosure: []
  });
  const [dependents, setDependents] = useState([]);
  const [newDependent, setNewDependent] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    relation: '',
    dateOfBirth: '',
    ssn: ''
  });
  const [userData, setUserData] = useState({
    maritalStatus: '',
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    ssn: '',
    dateOfBirth: '',
    visaCategory: '',
    occupation: '',
    currentAddress: '',
    currentCity: '',
    currentState: '',
    zipCode: '',
    spouseFirstName: '',
    spouseMiddleName: '',
    spouseLastName: '',
    spouseEmail: '',
    spousePhone: '',
    spouseSsn: '',
    spouseDateOfBirth: '',
    spouseVisaCategory: '',
    spouseOccupation: '',
    spouseCurrentAddress: '',
    spouseCurrentCity: '',
    spouseCurrentState: '',
    spouseZipCode: '',
    dateOfMarriage: ''
  });
  const [originalData, setOriginalData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState('');

  const isMarried = userData.maritalStatus === 'Married';

  // Fetch user data and documents
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
       
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
          throw new Error('Please login again to access your data');
        }

        // Get user data
        const userResponse = await fetch(`${BASE_URL}/api/customer/email/${userEmail}`);

        if (!userResponse.ok) {
          throw new Error(`Failed to fetch user: ${userResponse.status}`);
        }

        const user = await userResponse.json();
        setUserId(user.id);

        // Get tax details
        const taxDetailsResponse = await fetch(`${BASE_URL}/api/customer/${user.id}/tax-details`);
       
        if (taxDetailsResponse.ok) {
          const taxDetails = await taxDetailsResponse.json();
         
          setUserData({
            maritalStatus: taxDetails.maritalStatus || user.maritalStatus || '',
            firstName: taxDetails.firstName || user.firstName || '',
            middleName: taxDetails.middleName || user.middleName || '',
            lastName: taxDetails.lastName || user.lastName || '',
            email: taxDetails.email || user.email || '',
            phone: taxDetails.phone || user.phone || '',
            ssn: taxDetails.ssn || user.ssn || '',
            dateOfBirth: taxDetails.dateOfBirth || user.dateOfBirth || '',
            visaCategory: taxDetails.visaCategory || user.visaCategory || '',
            occupation: taxDetails.occupation || user.occupation || '',
            currentAddress: taxDetails.currentAddress || user.currentAddress || '',
            currentCity: taxDetails.currentCity || user.currentCity || '',
            currentState: taxDetails.currentState || user.currentState || '',
            zipCode: taxDetails.zipCode || user.zipCode || '',
            spouseFirstName: taxDetails.spouseFirstName || user.spouseFirstName || '',
            spouseMiddleName: taxDetails.spouseMiddleName || user.spouseMiddleName || '',
            spouseLastName: taxDetails.spouseLastName || user.spouseLastName || '',
            spouseEmail: taxDetails.spouseEmail || user.spouseEmail || '',
            spousePhone: taxDetails.spousePhone || user.spousePhone || '',
            spouseSsn: taxDetails.spouseSsn || user.spouseSsn || '',
            spouseDateOfBirth: taxDetails.spouseDateOfBirth || user.spouseDateOfBirth || '',
            spouseVisaCategory: taxDetails.spouseVisaCategory || user.spouseVisaCategory || '',
            spouseOccupation: taxDetails.spouseOccupation || user.spouseOccupation || '',
            spouseCurrentAddress: taxDetails.spouseCurrentAddress || user.spouseCurrentAddress || '',
            spouseCurrentCity: taxDetails.spouseCurrentCity || user.spouseCurrentCity || '',
            spouseCurrentState: taxDetails.spouseCurrentState || user.spouseCurrentState || '',
            spouseZipCode: taxDetails.spouseZipCode || user.spouseZipCode || '',
            dateOfMarriage: taxDetails.dateOfMarriage || user.dateOfMarriage || ''
          });
         
          setOriginalData({
            maritalStatus: taxDetails.maritalStatus || user.maritalStatus || '',
            firstName: taxDetails.firstName || user.firstName || '',
            middleName: taxDetails.middleName || user.middleName || '',
            lastName: taxDetails.lastName || user.lastName || '',
            phone: taxDetails.phone || user.phone || '',
            ssn: taxDetails.ssn || user.ssn || '',
            dateOfBirth: taxDetails.dateOfBirth || user.dateOfBirth || '',
            visaCategory: taxDetails.visaCategory || user.visaCategory || '',
            occupation: taxDetails.occupation || user.occupation || '',
            currentAddress: taxDetails.currentAddress || user.currentAddress || '',
            currentCity: taxDetails.currentCity || user.currentCity || '',
            currentState: taxDetails.currentState || user.currentState || '',
            zipCode: taxDetails.zipCode || user.zipCode || '',
            spouseFirstName: taxDetails.spouseFirstName || user.spouseFirstName || '',
            spouseMiddleName: taxDetails.spouseMiddleName || user.spouseMiddleName || '',
            spouseLastName: taxDetails.spouseLastName || user.spouseLastName || '',
            spousePhone: taxDetails.spousePhone || user.spousePhone || '',
            spouseSsn: taxDetails.spouseSsn || user.spouseSsn || '',
            spouseDateOfBirth: taxDetails.spouseDateOfBirth || user.spouseDateOfBirth || '',
            spouseVisaCategory: taxDetails.spouseVisaCategory || user.spouseVisaCategory || '',
            spouseOccupation: taxDetails.spouseOccupation || user.spouseOccupation || '',
            spouseCurrentAddress: taxDetails.spouseCurrentAddress || user.spouseCurrentAddress || '',
            spouseCurrentCity: taxDetails.spouseCurrentCity || user.spouseCurrentCity || '',
            spouseCurrentState: taxDetails.spouseCurrentState || user.spouseCurrentState || '',
            spouseZipCode: taxDetails.spouseZipCode || user.spouseZipCode || '',
            dateOfMarriage: taxDetails.dateOfMarriage || user.dateOfMarriage || ''
          });
        } else {
          // Fallback to user data if tax details not found
          setUserData({
            maritalStatus: user.maritalStatus || '',
            firstName: user.firstName || '',
            middleName: user.middleName || '',
            lastName: user.lastName || '',
            email: user.email || '',
            phone: user.phone || '',
            ssn: user.ssn || '',
            dateOfBirth: user.dateOfBirth || '',
            visaCategory: user.visaCategory || '',
            occupation: user.occupation || '',
            currentAddress: user.currentAddress || '',
            currentCity: user.currentCity || '',
            currentState: user.currentState || '',
            zipCode: user.zipCode || '',
            spouseFirstName: user.spouseFirstName || '',
            spouseMiddleName: user.spouseMiddleName || '',
            spouseLastName: user.spouseLastName || '',
            spouseEmail: user.spouseEmail || '',
            spousePhone: user.spousePhone || '',
            spouseSsn: user.spouseSsn || '',
            spouseDateOfBirth: user.spouseDateOfBirth || '',
            spouseVisaCategory: user.spouseVisaCategory || '',
            spouseOccupation: user.spouseOccupation || '',
            spouseCurrentAddress: user.spouseCurrentAddress || '',
            spouseCurrentCity: user.spouseCurrentCity || '',
            spouseCurrentState: user.spouseCurrentState || '',
            spouseZipCode: user.spouseZipCode || '',
            dateOfMarriage: user.dateOfMarriage || ''
          });
         
          setOriginalData({
            maritalStatus: user.maritalStatus || '',
            firstName: user.firstName || '',
            middleName: user.middleName || '',
            lastName: user.lastName || '',
            phone: user.phone || '',
            ssn: user.ssn || '',
            dateOfBirth: user.dateOfBirth || '',
            visaCategory: user.visaCategory || '',
            occupation: user.occupation || '',
            currentAddress: user.currentAddress || '',
            currentCity: user.currentCity || '',
            currentState: user.currentState || '',
            zipCode: user.zipCode || '',
            spouseFirstName: user.spouseFirstName || '',
            spouseMiddleName: user.spouseMiddleName || '',
            spouseLastName: user.spouseLastName || '',
            spousePhone: user.spousePhone || '',
            spouseSsn: user.spouseSsn || '',
            spouseDateOfBirth: user.spouseDateOfBirth || '',
            spouseVisaCategory: user.spouseVisaCategory || '',
            spouseOccupation: user.spouseOccupation || '',
            spouseCurrentAddress: user.spouseCurrentAddress || '',
            spouseCurrentCity: user.spouseCurrentCity || '',
            spouseCurrentState: user.spouseCurrentState || '',
            spouseZipCode: user.spouseZipCode || '',
            dateOfMarriage: user.dateOfMarriage || ''
          });
        }

        // Fetch dependents
        await fetchDependents(user.id);

        // Fetch documents
        await fetchDocuments(user.id);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Extract custom sources from documents
  const extractCustomSources = (docs, type) => {
    const predefinedSources = {
      income: [
        "Wages (No of Employer)",
        "Business Income (1099)",
        "Rental Income",
        "Interest Income (1099 INT)",
        "Dividend Income (1099 DIV)",
        "Income/Loss from Sale of Stock/Crypto (1099 B)",
        "Any income form retirement plan (1099 R)"
      ],
      deduction: [
        "Mortgage Interest (1098)",
        "Education Fee (1098 T)",
        "Student Loan Int (1098 E)",
        "Solar Panel (Invoice)",
        "Purchased any items related to green energy",
        "Electric Vehicle (Invoice)",
        "IRA Contribution",
        "IRA Distribution",
        "HSA Contribution",
        "HSA Distribution",
        "Charity contribution"
      ],
      disclosure: ["fbar", "fatca"]
    };

    const customSources = [];
    docs.forEach(doc => {
      if (!predefinedSources[type].includes(doc.source)) {
        if (!customSources.some(s => s.name === doc.source)) {
          customSources.push({
            id: doc.source, // Using source as ID for persistence
            name: doc.source,
            isCustom: true
          });
        }
      }
    });

    return customSources;
  };

  // Fetch documents from backend
  const fetchDocuments = async (userId) => {
    try {
      // Fetch income documents
      const incomeResponse = await fetch(`${BASE_URL}/api/customer/${userId}/income-documents`);
      if (incomeResponse.ok) {
        const incomeDocs = await incomeResponse.json();
        const incomeMap = {};
        incomeDocs.forEach(doc => {
          if (!incomeMap[doc.source]) incomeMap[doc.source] = { taxpayer: [], spouse: [] };
          incomeMap[doc.source][doc.personType].push({
            id: doc.id,
            name: doc.fileName,
            content: doc.fileContent
          });
        });
        setFiles(prev => ({ ...prev, ...incomeMap }));

        // Extract custom income sources
        const customIncomeSources = extractCustomSources(incomeDocs, 'income');
        setCustomSources(prev => ({ ...prev, income: customIncomeSources }));
      }

      // Fetch deduction documents
      const deductionResponse = await fetch(`${BASE_URL}/api/customer/${userId}/deduction-documents`);
      if (deductionResponse.ok) {
        const deductionDocs = await deductionResponse.json();
        const deductionMap = {};
        deductionDocs.forEach(doc => {
          if (!deductionMap[doc.source]) deductionMap[doc.source] = { taxpayer: [], spouse: [] };
          deductionMap[doc.source][doc.personType].push({
            id: doc.id,
            name: doc.fileName,
            content: doc.fileContent
          });
        });
        setFiles(prev => ({ ...prev, ...deductionMap }));

        // Extract custom deduction sources
        const customDeductionSources = extractCustomSources(deductionDocs, 'deduction');
        setCustomSources(prev => ({ ...prev, deduction: customDeductionSources }));
      }

      // Fetch disclosure documents
      const disclosureResponse = await fetch(`${BASE_URL}/api/customer/${userId}/disclosure-documents`);
      if (disclosureResponse.ok) {
        const disclosureDocs = await disclosureResponse.json();
        const disclosureMap = {};
        disclosureDocs.forEach(doc => {
          if (!disclosureMap[doc.source]) disclosureMap[doc.source] = { taxpayer: [], spouse: [] };
          disclosureMap[doc.source][doc.personType].push({
            id: doc.id,
            name: doc.fileName,
            content: doc.fileContent
          });
        });
        setFiles(prev => ({ ...prev, ...disclosureMap }));

        // Extract custom disclosure sources
        const customDisclosureSources = extractCustomSources(disclosureDocs, 'disclosure');
        setCustomSources(prev => ({ ...prev, disclosure: customDisclosureSources }));
      }
    } catch (err) {
      console.error('Error fetching documents:', err);
    }
  };

  // Fetch dependents from backend
  const fetchDependents = async (userId) => {
    try {
      const response = await fetch(`${BASE_URL}/api/customer/${userId}/dependents`);
      if (!response.ok) {
        throw new Error(`Failed to fetch dependents: ${response.status}`);
      }
      const data = await response.json();
      setDependents(data);
    } catch (err) {
      console.error('Error fetching dependents:', err);
      setError(err.message);
    }
  };

  // Save dependents to backend
  const saveDependents = async (dependentsToSave) => {
    try {
      // First delete all existing dependents
      await fetch(`${BASE_URL}/api/customer/${userId}/dependents`, {
        method: 'DELETE'
      });

      // Then save the current list if not empty
      if (dependentsToSave.length > 0) {
        const dependentsWithUserId = dependentsToSave.map(d => ({
          ...d,
          userId: userId
        }));

        const response = await fetch(`${BASE_URL}/api/customer/${userId}/dependents/batch`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(dependentsWithUserId)
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to save dependents');
        }
      }
    } catch (err) {
      console.error('Save dependents error:', err);
      throw err;
    }
  };

  // Handle file upload
  const handleFileUpload = async (e, source, type, person) => {
    const newFiles = Array.from(e.target.files);
    if (newFiles.length === 0) return;

    try {
      // Check for duplicate file names
      const existingFiles = files[source]?.[person] || [];
      const duplicateFiles = newFiles.filter(newFile =>
        existingFiles.some(existingFile =>
          existingFile.name === newFile.name
        )
      );

      if (duplicateFiles.length > 0) {
        // Delete existing duplicates first
        for (const duplicateFile of duplicateFiles) {
          const existingFile = existingFiles.find(f => f.name === duplicateFile.name);
          if (existingFile) {
            await handleFileRemove(source, type, person, existingFiles.indexOf(existingFile));
          }
        }
      }

      // Upload new files
      for (const file of newFiles) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('source', source);
        formData.append('personType', person);

        let endpoint;
        if (type === 'income') {
          endpoint = `income-documents`;
        } else if (type === 'deduction') {
          endpoint = `deduction-documents`;
        } else if (type === 'disclosure') {
          endpoint = `disclosure-documents`;
        }

        const response = await fetch(`${BASE_URL}/api/customer/${userId}/${endpoint}`, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error('Failed to upload document');
        }
      }

      // Refresh documents after upload
      await fetchDocuments(userId);
    } catch (err) {
      console.error('Upload error:', err);
      alert(`Failed to upload document: ${err.message}`);
    }
    e.target.value = null;
  };

  // Handle file download
  const handleDownload = (file) => {
    try {
      // Create a Blob from the base64 content
      const byteCharacters = atob(file.content);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });

      // Create download link
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download error:', err);
      alert('Failed to download file');
    }
  };

  // Handle file removal
  const handleFileRemove = async (source, type, person, index) => {
  try {
    let endpoint;
    if (type === 'income') {
      endpoint = `income-documents`;
    } else if (type === 'deduction') {
      endpoint = `deduction-documents`;
    } else if (type === 'disclosure') {
      endpoint = `disclosure-documents`;
    }

    const documentId = files[source][person][index].id;

    const response = await fetch(
      `${BASE_URL}/api/customer/${userId}/${endpoint}/${documentId}`,
      { method: 'DELETE' }
    );

    if (!response.ok) {
      throw new Error('Failed to delete document');
    }

    // ✅ Update local state so UI reflects deletion immediately
    setFiles((prevFiles) => {
      const updatedFiles = { ...prevFiles };
      updatedFiles[source][person] = updatedFiles[source][person].filter(
        (_, i) => i !== index
      );
      return updatedFiles;
    });

    // Optional: refresh documents if you want to stay in sync with backend
    // await fetchDocuments(userId);
  } catch (err) {
    console.error('Delete error:', err);
    alert(`Failed to delete document: ${err.message}`);
  }
};


  // Handle disclosure answers change
  const handleDisclosureChange = (question, value) => {
    setDisclosureAnswers(prev => ({
      ...prev,
      [question]: value
    }));
  };

  // Handle adding custom source
  const handleAddCustomSource = (type) => {
    const newSource = {
      id: Date.now().toString(),
      name: '',
      isCustom: true
    };
    setCustomSources(prev => ({
      ...prev,
      [type]: [...prev[type], newSource]
    }));
  };

  // Handle custom source change
  const handleCustomSourceChange = (type, id, value) => {
    setCustomSources(prev => ({
      ...prev,
      [type]: prev[type].map(source =>
        source.id === id ? { ...source, name: value } : source
      )
    }));
  };

  // Handle dependent input change
  const handleDependentInputChange = (field, value) => {
    setNewDependent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle adding dependent
  const handleAddDependent = async () => {
    if (
      newDependent.firstName.trim() === '' ||
      newDependent.lastName.trim() === '' ||
      newDependent.relation.trim() === '' ||
      newDependent.dateOfBirth.trim() === ''
    ) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const dependentToAdd = {
        ...newDependent,
        userId: userId
      };

      const response = await fetch(`${BASE_URL}/api/customer/${userId}/dependents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(dependentToAdd)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add dependent');
      }

      const savedDependent = await response.json();
      setDependents(prev => [...prev, savedDependent]);

      setNewDependent({
        firstName: '',
        middleName: '',
        lastName: '',
        relation: '',
        dateOfBirth: '',
        ssn: ''
      });
    } catch (err) {
      console.error('Error adding dependent:', err);
      alert(`Failed to add dependent: ${err.message}`);
    }
  };

  // Handle removing dependent
  const handleRemoveDependent = async (id) => {
    try {
      await fetch(`${BASE_URL}/api/customer/${userId}/dependents/${id}`, {
        method: 'DELETE'
      });
     
      setDependents(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error('Error removing dependent:', err);
      alert(`Failed to remove dependent: ${err.message}`);
    }
  };

  // Handle edit mode
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Handle cancel edit
  const handleCancel = () => {
    setUserData(prev => ({
      ...prev,
      ...originalData
    }));
    setIsEditing(false);
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
   
    // If changing marital status to Single, clear spouse data
    if (name === 'maritalStatus' && value === 'Single') {
      setUserData(prev => ({
        ...prev,
        [name]: value,
        spouseFirstName: '',
        spouseMiddleName: '',
        spouseLastName: '',
        spouseEmail: '',
        spousePhone: '',
        spouseSsn: '',
        spouseDateOfBirth: '',
        spouseVisaCategory: '',
        spouseOccupation: '',
        spouseCurrentAddress: '',
        spouseCurrentCity: '',
        spouseCurrentState: '',
        spouseZipCode: '',
        dateOfMarriage: ''
      }));
    } else {
      setUserData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!userId) {
        throw new Error('User ID not found');
      }

      // Prepare tax details data
      const taxDetailsData = {
        userId: userId,
        maritalStatus: userData.maritalStatus,
        firstName: userData.firstName,
        middleName: userData.middleName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        ssn: userData.ssn,
        dateOfBirth: userData.dateOfBirth,
        visaCategory: userData.visaCategory,
        occupation: userData.occupation,
        currentAddress: userData.currentAddress,
        currentCity: userData.currentCity,
        currentState: userData.currentState,
        zipCode: userData.zipCode,
        spouseFirstName: userData.spouseFirstName,
        spouseMiddleName: userData.spouseMiddleName,
        spouseLastName: userData.spouseLastName,
        spouseEmail: userData.spouseEmail,
        spousePhone: userData.spousePhone,
        spouseSsn: userData.spouseSsn,
        spouseDateOfBirth: userData.spouseDateOfBirth,
        spouseVisaCategory: userData.spouseVisaCategory,
        spouseOccupation: userData.spouseOccupation,
        spouseCurrentAddress: userData.spouseCurrentAddress,
        spouseCurrentCity: userData.spouseCurrentCity,
        spouseCurrentState: userData.spouseCurrentState,
        spouseZipCode: userData.spouseZipCode,
        dateOfMarriage: userData.dateOfMarriage
      };

      // Save to tax details collection
      const taxDetailsResponse = await fetch(`${BASE_URL}/api/customer/${userId}/tax-details`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(taxDetailsData)
      });

      if (!taxDetailsResponse.ok) {
        const errorData = await taxDetailsResponse.json();
        throw new Error(errorData.error || 'Failed to save tax details');
      }

      // Update state with the data we just saved
      setUserData(prev => ({
        ...prev,
        ...taxDetailsData
      }));

      setOriginalData({
        ...taxDetailsData
      });
     
      // Save dependents
      await saveDependents(dependents);
     
      setIsEditing(false);
      alert('Information updated successfully!');
    } catch (err) {
      console.error('Update error:', err);
      alert(`Update failed: ${err.message}`);
    }
  };

  // Uploaded files list component
  const UploadedFilesList = ({ files, source, type, person }) => {
    if (!files || !files[source] || !files[source][person] || files[source][person].length === 0) return null;
   
    return (
      <div className="uploaded-files-list">
        {files[source][person].map((file, index) => (
          <div key={index} className="uploaded-file-item">
            <span className="file-name">{file.name}</span>
            <div className="file-actions">
              <button
                className="download-btn"
                onClick={() => handleDownload(file)}
                title="Download"
              >
                <FaDownload />
              </button>
              <button
                className="remove-btn"
                onClick={() => handleFileRemove(source, type, person, index)}
                title="Remove"
              >
                <FaTimes />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return <div className="documents-container">Loading user data...</div>;
  }

  if (error) {
    return <div className="documents-container">Error: {error}</div>;
  }

  return (
    <div className="documents-container">
      <div className="main-card">
        {/* Personal Information Section */}
        <div className="section">
          <h2 className="section-title">Personal Information</h2>
          <div className="table-wrapper">
            <div className="table-header-row">
              <div className="header-cell sno-col">S.NO</div>
              <div className="header-cell details-col">DETAILS</div>
              <div className="header-cell taxpayer-col">TAXPAYER</div>
              {isMarried && <div className="header-cell spouse-col">SPOUSE</div>}
            </div>

            {/* Row 1 - Marital Status */}
            <div className="table-data-row">
              <div className="data-cell sno-col">1</div>
              <div className="data-cell details-col">Marital Status of Taxpayer</div>
              <div className="data-cell taxpayer-col">
                <select
                  className="form-select"
                  name="maritalStatus"
                  value={userData.maritalStatus}
                  onChange={handleChange}
                  disabled={!isEditing}
                >
                  <option value="">Select</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                </select>
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Marital_status"
                    disabled
                    value="Married"
                  />
                </div>
              )}
            </div>

            {/* Row 2 - First Name */}
            <div className="table-data-row">
              <div className="data-cell sno-col">2</div>
              <div className="data-cell details-col">First Name as Per SSN</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="firstName"
                  value={userData.firstName}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    name="spouseFirstName"
                    placeholder="Spouse first_name"
                    value={userData.spouseFirstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 3 - Middle Name */}
            <div className="table-data-row">
              <div className="data-cell sno-col">3</div>
              <div className="data-cell details-col">Middle Name as Per SSN</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Middle_name"
                  name="middleName"
                  value={userData.middleName}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse middle_name"
                    name="spouseMiddleName"
                    value={userData.spouseMiddleName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 4 - Last Name */}
            <div className="table-data-row">
              <div className="data-cell sno-col">4</div>
              <div className="data-cell details-col">Last Name as Per SSN</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="lastName"
                  value={userData.lastName}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse last_name"
                    name="spouseLastName"
                    value={userData.spouseLastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 5 - Email */}
            <div className="table-data-row">
              <div className="data-cell sno-col">5</div>
              <div className="data-cell details-col">Email ID</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="email"
                  className="form-input"
                  value={userData.email}
                  disabled
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Spouse Email"
                    name="spouseEmail"
                    value={userData.spouseEmail}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 6 - Phone */}
            <div className="table-data-row">
              <div className="data-cell sno-col">6</div>
              <div className="data-cell details-col">Phone</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="tel"
                  className="form-input"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Spouse Phone"
                    name="spousePhone"
                    value={userData.spousePhone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 7 - SSN/ITIN */}
            <div className="table-data-row">
              <div className="data-cell sno-col">7</div>
              <div className="data-cell details-col">SSN/ITIN</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="ssn"
                  value={userData.ssn}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse SSN"
                    name="spouseSsn"
                    value={userData.spouseSsn}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 8 - Date of Marriage */}
            <div className="table-data-row">
              <div className="data-cell sno-col">8</div>
              <div className="data-cell details-col">Date of Marriage (MM/DD/YYYY)</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="dateOfMarriage"
                  placeholder="Date_of_marriage"
                  value={userData.dateOfMarriage}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Date_of_marriage"
                    name="spousedateOfMarriage"
                    value={userData.spousedateOfMarriage}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 9 - Date of Birth */}
            <div className="table-data-row">
              <div className="data-cell sno-col">9</div>
              <div className="data-cell details-col">Date of Birth (MM/DD/YYYY)</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="dateOfBirth"
                  value={userData.dateOfBirth}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Date_of_birth"
                    name="spouseDateOfBirth"
                    value={userData.spouseDateOfBirth}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 10 - Visa Category */}
            <div className="table-data-row">
              <div className="data-cell sno-col">10</div>
              <div className="data-cell details-col">Current Visa Category</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="visaCategory"
                  value={userData.visaCategory}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Current_visa_category"
                    name="spouseVisaCategory"
                    value={userData.spouseVisaCategory}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 11 - Occupation */}
            <div className="table-data-row">
              <div className="data-cell sno-col">11</div>
              <div className="data-cell details-col">Occupation</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="occupation"
                  value={userData.occupation}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Occupation"
                    name="spouseOccupation"
                    value={userData.spouseOccupation}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 12 - Current Address */}
            <div className="table-data-row">
              <div className="data-cell sno-col">12</div>
              <div className="data-cell details-col">Current Address</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="currentAddress"
                  value={userData.currentAddress}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Current_address"
                    name="spouseCurrentAddress"
                    value={userData.spouseCurrentAddress}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 13 - Current City */}
            <div className="table-data-row">
              <div className="data-cell sno-col">13</div>
              <div className="data-cell details-col">Current City</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="currentCity"
                  value={userData.currentCity}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Current_City"
                    name="spouseCurrentCity"
                    value={userData.spouseCurrentCity}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 14 - Current State */}
            <div className="table-data-row">
              <div className="data-cell sno-col">14</div>
              <div className="data-cell details-col">Current State</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="currentState"
                  value={userData.currentState}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Current_State"
                    name="spouseCurrentState"
                    value={userData.spouseCurrentState}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>

            {/* Row 15 - ZIP Code */}
            <div className="table-data-row">
              <div className="data-cell sno-col">15</div>
              <div className="data-cell details-col">ZIP Code (Current Address)</div>
              <div className="data-cell taxpayer-col">
                <input
                  type="text"
                  className="form-input"
                  name="zipCode"
                  value={userData.zipCode}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
              {isMarried && (
                <div className="data-cell spouse-col">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Spouse Zipcode"
                    name="spouseZipCode"
                    value={userData.spouseZipCode}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="update-section">
            {!isEditing ? (
              <button className="update-btn" onClick={handleEdit}>
                EDIT
              </button>
            ) : (
              <>
                <button className="update-btn" onClick={handleSubmit}>
                  SAVE
                </button>
                <button
                  className="update-btn"
                  style={{ marginLeft: '10px', backgroundColor: '#6c757d' }}
                  onClick={handleCancel}
                >
                  CANCEL
                </button>
              </>
            )}
          </div>
        </div>
       
        {/* Dependent Details Section */}
        <div className="section">
          <h2 className="section-title">Dependent Details</h2>
         
          {/* Add Dependent Form */}
          <div className="table-wrapper" style={{ marginBottom: '20px' }}>
            <table className="dependent-table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Middle Name</th>
                  <th>Last Name</th>
                  <th>Relation</th>
                  <th>Date of Birth</th>
                  <th>SSN</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="First Name"
                      value={newDependent.firstName}
                      onChange={(e) => handleDependentInputChange('firstName', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Middle Name"
                      value={newDependent.middleName}
                      onChange={(e) => handleDependentInputChange('middleName', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Last Name"
                      value={newDependent.lastName}
                      onChange={(e) => handleDependentInputChange('lastName', e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      className="form-select"
                      value={newDependent.relation}
                      onChange={(e) => handleDependentInputChange('relation', e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="Son">Son</option>
                      <option value="Daughter">Daughter</option>
                      <option value="Grand Child">Grand Child</option>
                      <option value="Grand parent">Grand parent</option>
                      <option value="Foster Child">Foster Child</option>
                      <option value="Step Child">Step Child</option>
                      <option value="Parent">Parent</option>
                      <option value="Step Brother">Step Brother</option>
                      <option value="Step Sister">Step Sister</option>
                      <option value="Half Brother">Half Brother</option>
                      <option value="Half Sister">Half Sister</option>
                      <option value="Aunt">Aunt</option>
                      <option value="Others">Others</option>
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="MM/DD/YYYY"
                      value={newDependent.dateOfBirth}
                      onChange={(e) => handleDependentInputChange('dateOfBirth', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="SSN"
                      value={newDependent.ssn}
                      onChange={(e) => handleDependentInputChange('ssn', e.target.value)}
                    />
                  </td>
                  <td className="action-col">
                    <button
                      className="add-btn"
                      onClick={handleAddDependent}
                    >
                      ADD
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Dependents List */}
          <div className="table-wrapper">
            <table className="dependent-table">
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Middle Name</th>
                  <th>Last Name</th>
                  <th>Relation</th>
                  <th>Date of Birth</th>
                  <th>SSN</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {dependents.length === 0 ? (
                  <tr className="no-data">
                    <td colSpan="7">NO DATA AVAILABLE</td>
                  </tr>
                ) : (
                  dependents.map((dependent, index) => (
                    <tr key={dependent.id || index}>
                      <td>{dependent.firstName}</td>
                      <td>{dependent.middleName}</td>
                      <td>{dependent.lastName}</td>
                      <td>{dependent.relation}</td>
                      <td>{dependent.dateOfBirth}</td>
                      <td>{dependent.ssn}</td>
                      <td>
                        <button
                          className="remove-btn"
                          onClick={() => handleRemoveDependent(dependent.id || index)}
                          title="Remove"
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

        {/* Source of Income Section */}
        <div className="section">
          <h2 className="section-title">Source Of Income</h2>
          <div className="table-wrapper">
            <div className="table-header-row">
              <div className="header-cell">Source Of Income</div>
              <div className="header-cell">Tax Payer</div>
              <div className="header-cell">Spouse</div>
            </div>

            {[
              "Wages (No of Employer)",
              "Business Income (1099)",
              "Rental Income",
              "Interest Income (1099 INT)",
              "Dividend Income (1099 DIV)",
              "Income/Loss from Sale of Stock/Crypto (1099 B)",
              "Any income form retirement plan (1099 R)"
            ].map((source, index) => (
              <div className="table-data-row" key={`income-${index}`}>
                <div className="data-cell">{source}</div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source}
                    type="income"
                    person="taxpayer"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source, 'income', 'taxpayer')}
                      multiple
                    />
                  </label>
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source}
                    type="income"
                    person="spouse"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source, 'income', 'spouse')}
                      multiple
                    />
                  </label>
                </div>
              </div>
            ))}

            {customSources.income.map((source) => (
              <div className="table-data-row" key={`custom-income-${source.id}`}>
                <div className="data-cell">
                  <input
                    type="text"
                    className="form-input"
                    value={source.name}
                    onChange={(e) => handleCustomSourceChange('income', source.id, e.target.value)}
                    placeholder="Enter custom income source"
                  />
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="income"
                    person="taxpayer"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'income', 'taxpayer')}
                      multiple
                    />
                  </label>
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="income"
                    person="spouse"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'income', 'spouse')}
                      multiple
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="add-button-container">
            <button
              className="small-add-btn"
              onClick={() => handleAddCustomSource('income')}
            >
              <FaPlus /> Add Income Source
            </button>
          </div>
        </div>

        {/* Source of Deduction/Benefits Section */}
        <div className="section">
          <h2 className="section-title">Source of Deduction/Benefits</h2>
          <div className="table-wrapper">
            <div className="table-header-row">
              <div className="header-cell">Source Of Deduction</div>
              <div className="header-cell">Tax Payer</div>
              <div className="header-cell">Spouse</div>
            </div>

            {[
              "Mortgage Interest (1098)",
              "Education Fee (1098 T)",
              "Student Loan Int (1098 E)",
              "Solar Panel (Invoice)",
              "Purchased any items related to green energy",
              "Electric Vehicle (Invoice)",
              "IRA Contribution",
              "IRA Distribution",
              "HSA Contribution",
              "HSA Distribution",
              "Charity contribution"
            ].map((source, index) => (
              <div className="table-data-row" key={`deduction-${index}`}>
                <div className="data-cell">{source}</div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source}
                    type="deduction"
                    person="taxpayer"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source, 'deduction', 'taxpayer')}
                      multiple
                    />
                  </label>
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source}
                    type="deduction"
                    person="spouse"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source, 'deduction', 'spouse')}
                      multiple
                    />
                  </label>
                </div>
              </div>
            ))}

            {customSources.deduction.map((source) => (
              <div className="table-data-row" key={`custom-deduction-${source.id}`}>
                <div className="data-cell">
                  <input
                    type="text"
                    className="form-input"
                    value={source.name}
                    onChange={(e) => handleCustomSourceChange('deduction', source.id, e.target.value)}
                    placeholder="Enter custom deduction source"
                  />
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="deduction"
                    person="taxpayer"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'deduction', 'taxpayer')}
                      multiple
                    />
                  </label>
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="deduction"
                    person="spouse"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'deduction', 'spouse')}
                      multiple
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="add-button-container">
            <button
              className="small-add-btn"
              onClick={() => handleAddCustomSource('deduction')}
            >
              <FaPlus /> Add Deduction Source
            </button>
          </div>
        </div>

        {/* Other Disclosure Section */}
        <div className="section">
          <h2 className="section-title">Other Disclosure</h2>
          <div className="table-wrapper">
            <div className="table-header-row">
              <div className="header-cell">Disclosure</div>
              <div className="header-cell">Tax Payer</div>
              <div className="header-cell">Spouse</div>
            </div>

            {/* FBAR Row */}
            <div className="table-data-row">
              <div className="data-cell">
                FBAR - Did you have $10000 or more balance in your Foreign Bank accounts any time during the tax year?
              </div>
              <div className="data-cell">
                <UploadedFilesList
                  files={files}
                  source="fbar"
                  type="disclosure"
                  person="taxpayer"
                />
                <label className="upload-btn">
                  <FaUpload className="upload-icon" />
                  Upload
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileUpload(e, 'fbar', 'disclosure', 'taxpayer')}
                    multiple
                  />
                </label>
              </div>
              <div className="data-cell">
                <UploadedFilesList
                  files={files}
                  source="fbar"
                  type="disclosure"
                  person="spouse"
                />
                <label className="upload-btn">
                  <FaUpload className="upload-icon" />
                  Upload
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileUpload(e, 'fbar', 'disclosure', 'spouse')}
                    multiple
                  />
                </label>
              </div>
            </div>

            {/* FATCA Row */}
            <div className="table-data-row">
              <div className="data-cell">
                FATCA/PFIC - Do you have any investments outside US like Mutual Funds, fixed deposits, insurance etc.
              </div>
              <div className="data-cell">
                <UploadedFilesList
                  files={files}
                  source="fatca"
                  type="disclosure"
                  person="taxpayer"
                />
                <label className="upload-btn">
                  <FaUpload className="upload-icon" />
                  Upload
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileUpload(e, 'fatca', 'disclosure', 'taxpayer')}
                    multiple
                  />
                </label>
              </div>
              <div className="data-cell">
                <UploadedFilesList
                  files={files}
                  source="fatca"
                  type="disclosure"
                  person="spouse"
                />
                <label className="upload-btn">
                  <FaUpload className="upload-icon" />
                  Upload
                  <input
                    type="file"
                    style={{ display: 'none' }}
                    onChange={(e) => handleFileUpload(e, 'fatca', 'disclosure', 'spouse')}
                    multiple
                  />
                </label>
              </div>
            </div>

            {customSources.disclosure.map((source) => (
              <div className="table-data-row" key={`custom-disclosure-${source.id}`}>
                <div className="data-cell">
                  <input
                    type="text"
                    className="form-input"
                    value={source.name}
                    onChange={(e) => handleCustomSourceChange('disclosure', source.id, e.target.value)}
                    placeholder="Enter custom disclosure"
                  />
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="disclosure"
                    person="taxpayer"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'disclosure', 'taxpayer')}
                      multiple
                    />
                  </label>
                </div>
                <div className="data-cell">
                  <UploadedFilesList
                    files={files}
                    source={source.name}
                    type="disclosure"
                    person="spouse"
                  />
                  <label className="upload-btn">
                    <FaUpload className="upload-icon" />
                    Upload
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileUpload(e, source.name, 'disclosure', 'spouse')}
                      multiple
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="add-button-container">
            <button
              className="small-add-btn"
              onClick={() => handleAddCustomSource('disclosure')}
            >
              <FaPlus /> Add Disclosure
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default OtherDocuments;
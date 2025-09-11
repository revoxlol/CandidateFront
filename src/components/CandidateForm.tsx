import React, { useState, useEffect } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { CandidateFormProps, CandidateFormData } from '../types';

const CandidateForm: React.FC<CandidateFormProps> = ({ 
  visible, 
  candidate, 
  onHide, 
  onSave,
  loading,
  error 
}) => {
  const [formData, setFormData] = useState<CandidateFormData>({
    name: '',
    email: '',
    phone: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});

  const statusOptions = [
    { label: 'Applied', value: 'Applied' },
    { label: 'Interviewing', value: 'Interviewing' },
    { label: 'Hired', value: 'Hired' },
    { label: 'Rejected', value: 'Rejected' }
  ];

  useEffect(() => {
    if (candidate) {
      setFormData({
        name: candidate.name || '',
        email: candidate.email || '',
        phone: candidate.phone || '',
        position: candidate.position || '',
        status: candidate.status || 'Applied',
        notes: candidate.notes || ''
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        position: '',
        status: 'Applied',
        notes: ''
      });
    }
    setFormErrors({});
  }, [candidate, visible]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors: {[key: string]: string} = {};

    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) errors.phone = 'Phone is required';
    if (!formData.position.trim()) errors.position = 'Position is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const candidateData: CandidateFormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      position: formData.position.trim(),
      status: formData.status,
      notes: formData.notes?.trim() || undefined
    };

    onSave(candidateData);
  };

  const modalTitle = candidate ? 'Edit Candidate' : 'Add New Candidate';

  return (
    <Dialog
      visible={visible}
      style={{ width: '600px' }}
      header={modalTitle}
      modal
      onHide={onHide}
      draggable={false}
      resizable={false}
      className="p-fluid"
    >
      <form onSubmit={handleSubmit} className="flex flex-column gap-4">
        
        {
        error && (
          <Message severity="error" text={error} className="w-full" />
        )}

        <div className="field">
          <label htmlFor="name" className="block text-900 font-medium mb-2">
            Full Name *
          </label>
          <InputText
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter candidate's full name"
            className={`w-full ${formErrors.name ? 'p-invalid' : ''}`}
            disabled={loading}
          />
          {formErrors.name && (
            <small className="p-error">{formErrors.name}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="email" className="block text-900 font-medium mb-2">
            Email *
          </label>
          <InputText
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="Enter email address"
            className={`w-full ${formErrors.email ? 'p-invalid' : ''}`}
            disabled={loading}
          />
          {formErrors.email && (
            <small className="p-error">{formErrors.email}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="phone" className="block text-900 font-medium mb-2">
            Phone Number *
          </label>
          <InputText
            id="phone"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="Enter phone number"
            className={`w-full ${formErrors.phone ? 'p-invalid' : ''}`}
            disabled={loading}
          />
          {formErrors.phone && (
            <small className="p-error">{formErrors.phone}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="position" className="block text-900 font-medium mb-2">
            Position *
          </label>
          <InputText
            id="position"
            value={formData.position}
            onChange={(e) => handleInputChange('position', e.target.value)}
            placeholder="Enter position/role"
            className={`w-full ${formErrors.position ? 'p-invalid' : ''}`}
            disabled={loading}
          />
          {formErrors.position && (
            <small className="p-error">{formErrors.position}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="status" className="block text-900 font-medium mb-2">
            Status
          </label>
          <Dropdown
            id="status"
            value={formData.status}
            options={statusOptions}
            onChange={(e) => handleInputChange('status', e.value)}
            placeholder="Select status"
            className="w-full"
            disabled={loading}
          />
        </div>

        <div className="field">
          <label htmlFor="notes" className="block text-900 font-medium mb-2">
            Notes
          </label>
          <InputTextarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Additional notes about the candidate..."
            rows={4}
            className="w-full"
            disabled={loading}
          />
        </div>

        <div className="flex justify-content-end gap-2 mt-4">
          <Button
            type="button"
            label="Cancel"
            icon="pi pi-times"
            className="p-button-text"
            onClick={onHide}
            disabled={loading}
          />
          <Button
            type="submit"
            label={candidate ? 'Update' : 'Create'}
            icon={candidate ? 'pi pi-check' : 'pi pi-plus'}
            loading={loading}
            disabled={loading}
          />
        </div>
      </form>
    </Dialog>
  );
};

export default CandidateForm;
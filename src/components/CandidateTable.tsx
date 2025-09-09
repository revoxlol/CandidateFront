import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { CandidateTableProps, Candidate } from '../types';
import { Paginator } from 'primereact/paginator';

const CandidateTable: React.FC<CandidateTableProps> = ({ 
  candidates, 
  loading, 
  onAdd, 
  onEdit, 
  onDelete,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  pagination, 
  onPageChange 
}) => {
  
  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Applied', value: 'Applied' },
    { label: 'Interviewing', value: 'Interviewing' },
    { label: 'Hired', value: 'Hired' },
    { label: 'Rejected', value: 'Rejected' }
  ];

  const getStatusSeverity = (status: string) => {
    switch (status) {
      case 'Applied': return 'info';
      case 'Interviewing': return 'warning';
      case 'Hired': return 'success';
      case 'Rejected': return 'danger';
      default: return 'info';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDelete = (candidate: Candidate) => {
    confirmDialog({
      message: `Are you sure you want to delete ${candidate.name}?`,
      header: 'Confirm Delete',
      icon: 'pi pi-exclamation-triangle',
      accept: () => onDelete(candidate.id),
    });
  };

  const statusBodyTemplate = (rowData: Candidate) => (
    <Tag 
      value={rowData.status} 
      severity={getStatusSeverity(rowData.status) as any}
    />
  );

  const dateBodyTemplate = (rowData: Candidate) => formatDate(rowData.createdAt);

  const actionsBodyTemplate = (rowData: Candidate) => (
    <div className="flex gap-2">
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-text p-button-sm"
        onClick={() => onEdit(rowData)}
        tooltip="Edit"
      />
      <Button
        icon="pi pi-trash"
        className="p-button-rounded p-button-text p-button-sm p-button-danger"
        onClick={() => handleDelete(rowData)}
        tooltip="Delete"
      />
    </div>
  );

  const header = (
    <div className="flex flex-column md:flex-row gap-3 align-items-center justify-content-between">
      <h2 className="m-0">Candidates</h2>
      <div className="flex gap-2">
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <InputText
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search candidates..."
            className="w-full md:w-20rem"
          />
        </span>
    
        <Dropdown
         value={statusFilter}
         options={statusOptions}
         onChange={(e) => {
    
        const selectedValue = e.value;
        console.log('Selected value:', selectedValue);
        onStatusFilterChange(selectedValue);
        }}
  placeholder="Filter by Status"
  className="w-full md:w-12rem"
/>
        <Button
          icon="pi pi-plus"
          label="Add Candidate"
          onClick={onAdd}
          className="p-button-primary"
        />
      </div>
    </div>
  );

  return (
    <div>
      <ConfirmDialog />
      <DataTable
        value={candidates}
        header={header}
        loading={loading}
        responsiveLayout="scroll"
        emptyMessage="No candidates found"
        className="p-datatable-gridlines"
      >
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" sortable />
        <Column field="phone" header="Phone" />
        <Column field="position" header="Position" sortable />
        <Column 
          field="status" 
          header="Status" 
          body={statusBodyTemplate} 
          sortable 
        />
        <Column 
          field="createdAt" 
          header="Applied Date" 
          body={dateBodyTemplate} 
          sortable 
        />
        <Column 
          body={actionsBodyTemplate} 
          header="Actions" 
          style={{ width: '8rem' }}
        />
      </DataTable>

       <Paginator
      first={(pagination.page - 1) * pagination.limit}
      rows={pagination.limit}
      totalRecords={pagination.total}
      rowsPerPageOptions={[10, 20, 50]}
      onPageChange={(e) => onPageChange(e.page + 1, e.rows)}
      className="mt-3"
    />
    </div>
  );
};

export default CandidateTable;
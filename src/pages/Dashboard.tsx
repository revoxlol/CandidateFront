import React, { useState, useEffect, useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import Header from '../components/Header';
import CandidateTable from '../components/CandidateTable';
import CandidateForm from '../components/CandidateForm';
import { candidateAPI } from '../services/api';
import { Candidate, CandidateFormData } from '../types';


const Dashboard: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  
  // Form state
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  
  // Filter state
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  const [pagination, setPagination] = useState({
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0
});

  // Debuging why prime react dropdown is not working as expected
  const handleStatusFilterChange = (value: any) => {
    console.log('Received status filter:', value, typeof value);
    
    // If it's an object, extract the value property, otherwise use as-is
    const actualValue = typeof value === 'object' && value !== null ? value.value : value;
    console.log('Setting status to:', actualValue);
    
    setStatusFilter(actualValue);
  };

  const handlePageChange = (page: number, limit: number) => {
  candidateAPI.getAll({
    search: search || undefined,
    status: statusFilter || undefined,
    page,
    limit
  }).then(response => {
    setCandidates(response.data);
    setPagination(response.pagination);
  }).catch((error: any) => { // Add type here
    setError(error.response?.data?.message || 'Failed to fetch candidates');
  });
};
  // Fetch candidates
 const fetchCandidates = useCallback(async () => {
  try {
    setLoading(true);
    setError('');

    const filters: any = {}; // Add type annotation here
    if (search && search.trim() !== '') {
      filters.search = search;
    }
    
    console.log('statusFilter value:', statusFilter, 'type:', typeof statusFilter);
    
    if (statusFilter && statusFilter !== '' && statusFilter !== 'All Status') {
      filters.status = statusFilter;
    }

    // Add pagination to the request
    filters.page = pagination.page;
    filters.limit = pagination.limit;

    console.log('Sending filters:', filters);

    const response = await candidateAPI.getAll(filters);
    setCandidates(response.data);
    setPagination(response.pagination);
  } catch (error: any) { // Add type here
    console.error('Fetch error:', error);
    setError(error.response?.data?.message || 'Failed to fetch candidates');
  } finally {
    setLoading(false);
  }
}, [search, statusFilter, pagination.page, pagination.limit]);
  // Load candidates on mount
  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  // Debounce search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchCandidates();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search]);

  const isAuthenticated = !!localStorage.getItem('token');
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleAdd = () => {
    setEditingCandidate(null);
    setShowForm(true);
  };

  const handleEdit = (candidate: Candidate) => {
    setEditingCandidate(candidate);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      await candidateAPI.delete(id);
      fetchCandidates(); // Refresh list
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to delete candidate');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (candidateData: CandidateFormData) => {
    try {
      setLoading(true);
      setError('');

      if (editingCandidate) {
        await candidateAPI.update(editingCandidate.id, candidateData);
      } else {
        await candidateAPI.create(candidateData);
      }

      setShowForm(false);
      setEditingCandidate(null);
      fetchCandidates(); // Refresh list
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to save candidate');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCandidate(null);
    setError('');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      <Header />
      
      <div className="p-4">
        <CandidateTable
            candidates={candidates}
            loading={loading}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterChange}
            pagination={pagination}
            onPageChange={handlePageChange}
            />
      </div>

      <CandidateForm
        visible={showForm}
        candidate={editingCandidate}
        onHide={handleCloseForm}
        onSave={handleSave}
        loading={loading}
        error={error}
      />
    </div>
  );
};

export default Dashboard;
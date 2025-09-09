// User Types
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
}

// Candidate Types
export interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
  status: 'Applied' | 'Interviewing' | 'Hired' | 'Rejected';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CandidateFormData {
  name: string;
  email: string;
  phone: string;
  position: string;
  status: 'Applied' | 'Interviewing' | 'Hired' | 'Rejected';
  notes?: string;
}

// Component Props
export interface CandidateTableProps {
  candidates: Candidate[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (candidate: Candidate) => void;
  onDelete: (id: number) => void;
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  pagination: { page: number, limit: number, total: number, totalPages: number },
onPageChange: (page: number, limit: number) => void,
}

export interface CandidateFormProps {
  visible: boolean;
  candidate: Candidate | null;
  onHide: () => void;
  onSave: (data: CandidateFormData) => void;
  loading: boolean;
  error: string;
}
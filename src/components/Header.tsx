import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { Avatar } from 'primereact/avatar';
import { User } from '../types';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const user: User = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const start = (
    <div className="flex align-items-center">
      <i className="pi pi-users text-primary mr-2" style={{ fontSize: '1.5rem' }}></i>
      <span className="text-primary font-bold text-xl">Candidate Tracker</span>
    </div>
  );

  const end = (
    <div className="flex align-items-center gap-2">
      <Avatar 
        label={getInitials(`${user.firstName || ''} ${user.lastName || ''}`)} 
        shape="circle" 
        className="mr-2"
        style={{ backgroundColor: '#2196F3', color: 'white' }}
      />
      <span className="text-900 font-medium mr-3">
        {user.firstName} {user.lastName}
      </span>
      <Button
        icon="pi pi-sign-out"
        label="Logout"
        className="p-button-outlined p-button-sm"
        onClick={handleLogout}
      />
    </div>
  );

  return (
    <Menubar 
      start={start} 
      end={end} 
      className="mb-4 border-none shadow-2"
    />
  );
};

export default Header;
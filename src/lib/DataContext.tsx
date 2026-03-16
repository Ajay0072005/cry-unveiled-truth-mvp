import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from "sonner";

export type ChildStatus = 'Needs Enrollment' | 'Enrolled' | 'Needs Support';
export type RagpickingStatus = 'Active' | 'Former';

export interface ChildReport {
  id: string;
  name: string;
  age: string;
  location: string;
  ragpickingStatus: RagpickingStatus;
  schoolStatus: ChildStatus;
  parentIncome: string;
  notes: string;
  dateReported: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  skill: string;
  availability: string;
  area: string;
  dateRegistered: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

interface DataContextType {
  children: ChildReport[];
  volunteers: Volunteer[];
  user: User | null;
  stats: {
    childrenIdentified: number;
    schoolEnrollments: number;
    activeVolunteers: number;
    communitiesCovered: number;
  };
  addChildReport: (child: Omit<ChildReport, 'id' | 'dateReported'>) => void;
  updateChildStatus: (id: string, updates: Partial<ChildReport>) => void;
  addVolunteer: (volunteer: Omit<Volunteer, 'id' | 'dateRegistered'>) => void;
  exportDataToCSV: () => void;
  login: (email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
}

// Initial Mock Data
const initialChildren: ChildReport[] = [
  { id: '1', name: 'Raju', age: '10', location: 'Dharavi', ragpickingStatus: 'Former', schoolStatus: 'Enrolled', parentIncome: '< 5000', notes: 'Doing well in math', dateReported: '2025-10-01' },
  { id: '2', name: 'Sunita', age: '8', location: 'Govandi', ragpickingStatus: 'Active', schoolStatus: 'Needs Enrollment', parentIncome: '< 3000', notes: 'Interested in drawing', dateReported: '2025-10-05' },
  { id: '3', name: 'Amit', age: '12', location: 'Mankhurd', ragpickingStatus: 'Former', schoolStatus: 'Needs Support', parentIncome: '< 4000', notes: 'Needs uniform', dateReported: '2025-10-10' },
  { id: '4', name: 'Pooja', age: '9', location: 'Kurla', ragpickingStatus: 'Active', schoolStatus: 'Needs Enrollment', parentIncome: '< 5000', notes: 'Eager to learn', dateReported: '2025-10-15' },
  { id: '5', name: 'Rahul', age: '11', location: 'Dharavi', ragpickingStatus: 'Former', schoolStatus: 'Enrolled', parentIncome: '< 6000', notes: 'Regular attendance', dateReported: '2025-10-20' },
];

const initialVolunteers: Volunteer[] = [
  { id: '1', name: 'Anjali Sharma', email: 'anjali@example.com', phone: '9876543210', skill: 'Teaching', availability: 'Weekends', area: 'Dharavi', dateRegistered: '2025-09-15' },
  { id: '2', name: 'Vikram Singh', email: 'vikram@example.com', phone: '9876543211', skill: 'Documentation', availability: 'Weekdays', area: 'Govandi', dateRegistered: '2025-09-20' },
  { id: '3', name: 'Neha Gupta', email: 'neha@example.com', phone: '9876543212', skill: 'Survey', availability: 'Both', area: 'Mankhurd', dateRegistered: '2025-09-25' },
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children: providerChildren }: { children: ReactNode }) => {
  const [children, setChildren] = useState<ChildReport[]>(initialChildren);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(initialVolunteers);
  const [user, setUser] = useState<User | null>(null);

  const stats = {
    childrenIdentified: children.length + 37, // Adding base offset for visual impact
    schoolEnrollments: children.filter(c => c.schoolStatus === 'Enrolled').length + 16,
    activeVolunteers: volunteers.length + 9,
    communitiesCovered: Array.from(new Set(children.map(c => c.location))).length + 2,
  };

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const login = (email: string) => {
    // Mock login logic
    const mockUser = {
      id: generateId(),
      name: email.split('@')[0], // Derive name from email for mock
      email: email,
    };
    setUser(mockUser);
    toast.success("Logged in successfully", { description: `Welcome back, ${mockUser.name}!` });
  };

  const signup = (name: string, email: string) => {
    // Mock signup logic
    const newUser = {
      id: generateId(),
      name: name,
      email: email,
    };
    setUser(newUser);
    toast.success("Account created", { description: `Welcome to the platform, ${name}!` });
  };

  const logout = () => {
    setUser(null);
    toast.success("Logged out successfully");
  };

  const addChildReport = (child: Omit<ChildReport, 'id' | 'dateReported'>) => {
    const newChild: ChildReport = {
      ...child,
      id: generateId(),
      dateReported: new Date().toISOString().split('T')[0],
    };
    setChildren(prev => [newChild, ...prev]);
  };

  const updateChildStatus = (id: string, updates: Partial<ChildReport>) => {
    setChildren(prev => prev.map(child => child.id === id ? { ...child, ...updates } : child));
  };

  const addVolunteer = (volunteer: Omit<Volunteer, 'id' | 'dateRegistered'>) => {
    const newVolunteer: Volunteer = {
      ...volunteer,
      id: generateId(),
      dateRegistered: new Date().toISOString().split('T')[0],
    };
    setVolunteers(prev => [newVolunteer, ...prev]);
  };

  const exportDataToCSV = () => {
    // Basic CSV export for children
    const headers = ['Name,Age,Location,Ragpicking Status,School Status,Parent Income,Notes,Date Reported'];
    const rows = children.map(c => 
      `${c.name},${c.age},${c.location},${c.ragpickingStatus},${c.schoolStatus},"${c.parentIncome}","${c.notes}",${c.dateReported}`
    );
    const csvContent = headers.concat(rows).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'child_reports_export.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <DataContext.Provider value={{
      children,
      volunteers,
      user,
      stats,
      addChildReport,
      updateChildStatus,
      addVolunteer,
      exportDataToCSV,
      login,
      signup,
      logout
    }}>
      {providerChildren}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

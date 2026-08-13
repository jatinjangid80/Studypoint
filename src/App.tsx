import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/layout/CommandPalette';
import { QuickActionsModal } from './components/modals/QuickActionsModal';
import { AiAssistantModal } from './components/modals/AiAssistantModal';

import { DashboardView } from './components/dashboard/DashboardView';
import { MultiPropertyView } from './components/properties/MultiPropertyView';
import { RoomManagementView } from './components/rooms/RoomManagementView';
import { ResidentManagementView } from './components/residents/ResidentManagementView';
import { StaffManagementView } from './components/staff/StaffManagementView';
import { ExpenseManagementView } from './components/expenses/ExpenseManagementView';
import { IncomeAndRentView } from './components/finance/IncomeAndRentView';
import { AccountingLedgerView } from './components/finance/AccountingLedgerView';
import { PropertyAssessmentView } from './components/assessments/PropertyAssessmentView';
import { MaintenanceComplaintsView } from './components/maintenance/MaintenanceComplaintsView';
import { NoticeBoardView } from './components/notices/NoticeBoardView';
import { AiInsightsView } from './components/ai/AiInsightsView';
import { SuperAdminView } from './components/admin/SuperAdminView';

import {
  INITIAL_PROPERTIES,
  INITIAL_RESIDENTS,
  INITIAL_ROOMS,
  INITIAL_STAFF,
  INITIAL_EXPENSES,
  INITIAL_RENT_PAYMENTS,
  INITIAL_COMPLAINTS,
  INITIAL_ASSESSMENTS,
  INITIAL_NOTICES,
} from './data/mockData';

import { Property, Resident, Room, Staff, Expense, RentPaymentRecord, Complaint, PropertyAssessment, Notice, TabType, SharingType, Bed } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Modals & Palette
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);

  // Core Data Collections
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [residents, setResidents] = useState<Resident[]>(INITIAL_RESIDENTS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [staffList, setStaffList] = useState<Staff[]>(INITIAL_STAFF);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [rentPayments, setRentPayments] = useState<RentPaymentRecord[]>(INITIAL_RENT_PAYMENTS);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [assessments] = useState<PropertyAssessment[]>(INITIAL_ASSESSMENTS);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Theme Syncing
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Selected Property Object
  const selectedProperty = properties.find((p) => p.id === selectedPropertyId);

  // Data Mutation Handlers
  const handleAddProperty = (p: Partial<Property>) => {
    const newProp: Property = {
      id: `prop-${properties.length + 1}`,
      name: p.name || 'New StudyPilot Property',
      type: p.type || 'Boys PG',
      address: p.address || '100 Feet Rd, Indiranagar',
      city: p.city || 'Bengaluru',
      pincode: p.pincode || '560034',
      ownerName: p.ownerName || 'Vikramaditya Sharma',
      managerName: p.managerName || 'Rajesh Kumar',
      contactNumber: p.contactNumber || '+91 98765 43210',
      email: 'contact@staypilot.in',
      imageUrl: p.imageUrl || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
      floorsCount: p.floorsCount || 4,
      amenities: p.amenities || ['High-Speed WiFi', 'Daily Housekeeping', 'Biometric Entry'],
      stats: p.stats || {
        occupancyRate: 85,
        monthlyRevenue: 850000,
        monthlyExpenses: 320000,
        monthlyProfit: 530000,
        totalRooms: 16,
        totalBeds: 32,
        occupiedBeds: 28,
        vacantBeds: 4,
        pendingRent: 28000,
        securityDepositHeld: 560000,
        inspectionScore: 92,
      },
    };
    setProperties([newProp, ...properties]);
  };

  const handleAddResident = (r: Partial<Resident>) => {
    const newRes: Resident = {
      id: `res-${residents.length + 1}`,
      name: r.name || 'New Resident',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      phone: r.phone || '+91 98000 00000',
      email: r.email || 'resident@gmail.com',
      propertyId: r.propertyId || properties[0]?.id || 'prop-1',
      propertyName: r.propertyName || properties[0]?.name || 'Skyline Elite Boys PG',
      floorNumber: r.floorNumber || 1,
      roomNumber: r.roomNumber || '101',
      bedNumber: r.bedNumber || '101-Single',
      bedId: r.bedId || 'bed-101-a',
      checkInDate: r.checkInDate || new Date().toISOString().split('T')[0],
      monthlyRent: r.monthlyRent || 14000,
      securityDeposit: r.securityDeposit || 28000,
      rentStatus: (r.rentStatus as any) || 'Paid',
      dueAmount: r.dueAmount || 0,
      dueMonth: r.dueMonth || 'August 2026',
      aadhaarNumber: 'XXXX-XXXX-9988',
      panNumber: 'ABCDE1234F',
      guardianName: 'Ramesh Sharma',
      guardianPhone: '+91 98000 11111',
      emergencyContact: '+91 98000 11111',
      occupation: 'Software Engineer',
      companyOrCollege: 'Tech Mahindra',
      bloodGroup: 'B+',
      isVerified: true,
      riskScore: 12,
      documents: [
        { id: 'doc-1', title: 'Aadhaar Card Front & Back', type: 'Aadhaar', fileUrl: '', uploadedDate: '2026-08-01', verified: true },
      ],
      timeline: [
        { id: 'time-1', title: 'Checked-in & Agreement Signed', date: new Date().toISOString().split('T')[0], description: 'Room 101 assigned with keycard.', category: 'document' },
      ],
    };
    setResidents([newRes, ...residents]);
  };

  const handleAddExpense = (e: Partial<Expense>) => {
    const newExp: Expense = {
      id: `exp-${expenses.length + 1}`,
      title: e.title || 'Operational Expense',
      amount: e.amount || 2500,
      category: e.category || 'Maintenance',
      propertyId: e.propertyId || properties[0]?.id || 'prop-1',
      propertyName: e.propertyName || properties[0]?.name || 'Skyline Elite Boys PG',
      vendorName: e.vendorName || 'General Store',
      gstAmount: Math.round((e.amount || 2500) * 0.18),
      paymentMethod: (e.paymentMethod as any) || 'UPI',
      notes: e.notes || '',
      approvalStatus: (e.approvalStatus as any) || 'Approved',
      date: e.date || new Date().toISOString().split('T')[0],
    };
    setExpenses([newExp, ...expenses]);
  };

  const handleUpdateBedStatus = (roomId: string, bedId: string, status: any, residentName?: string) => {
    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id !== roomId) return room;
        return {
          ...room,
          beds: room.beds.map((bed) => {
            if (bed.id !== bedId) return bed;
            return {
              ...bed,
              status,
              residentName: status === 'Occupied' ? residentName || bed.residentName : undefined,
            };
          }),
        };
      })
    );
  };

  const handleUpdateStaffAttendance = (staffId: string, status: 'Present' | 'Absent' | 'On Leave') => {
    setStaffList((prev) =>
      prev.map((s) => (s.id === staffId ? { ...s, attendanceStatus: status } : s))
    );
  };

  const handleRecordRentPayment = (recordId: string, paidAmount: number, method: string) => {
    setRentPayments((prev) =>
      prev.map((p) =>
        p.id === recordId
          ? {
              ...p,
              paidAmount,
              dueAmount: 0,
              status: 'Paid',
              paidDate: new Date().toISOString().split('T')[0],
              paymentMethod: method,
            }
          : p
      )
    );
  };

  const handleUpdateComplaintStatus = (id: string, status: any) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const handleAddNotice = (n: Partial<Notice>) => {
    const newNotice: Notice = {
      id: `notice-${notices.length + 1}`,
      title: n.title || 'PG Notice',
      content: n.content || 'Notice body',
      type: (n as any).category || n.type || 'Announcement',
      propertyId: n.propertyId || 'prop-1',
      propertyName: n.propertyName || 'Skyline Elite Boys PG',
      date: new Date().toISOString().split('T')[0],
      creatorName: 'Vikramaditya (Owner)',
      targetAudience: 'All',
      sentChannels: ['SMS', 'WhatsApp', 'Email', 'App Notification'],
    };
    setNotices([newNotice, ...notices]);
  };

  const handleAddRoom = (r: {
    roomNumber: string;
    floorNumber: number;
    sharingType: SharingType;
    monthlyRent: number;
    isAc: boolean;
    hasAttachedBathroom: boolean;
    propertyId?: string;
  }) => {
    const targetPropId = r.propertyId || (selectedPropertyId === 'all' ? (properties[0]?.id || 'prop-1') : selectedPropertyId);
    let bedCount = 2;
    if (r.sharingType === 'Single') bedCount = 1;
    else if (r.sharingType === 'Triple') bedCount = 3;
    else if (r.sharingType === 'Four Sharing') bedCount = 4;

    const newRoomId = `room-${Date.now()}`;
    const roomNum = r.roomNumber || `${r.floorNumber * 100 + (rooms.length + 1)}`;

    const beds: Bed[] = Array.from({ length: bedCount }).map((_, idx) => {
      const bedLetter = String.fromCharCode(65 + idx);
      return {
        id: `bed-${newRoomId}-${bedLetter}`,
        roomId: newRoomId,
        bedNumber: `${roomNum}-${bedLetter}`,
        status: 'Available',
        monthlyRent: Number(r.monthlyRent) || 12000,
      };
    });

    const newRoom: Room = {
      id: newRoomId,
      propertyId: targetPropId,
      roomNumber: roomNum,
      floorNumber: Number(r.floorNumber) || 1,
      sharingType: r.sharingType,
      isAc: r.isAc,
      hasAttachedBathroom: r.hasAttachedBathroom,
      status: 'Available',
      beds,
    };

    setRooms((prev) => [newRoom, ...prev]);

    setProperties((prev) =>
      prev.map((p) => {
        if (p.id === targetPropId) {
          return {
            ...p,
            stats: {
              ...p.stats,
              totalRooms: p.stats.totalRooms + 1,
              totalBeds: p.stats.totalBeds + bedCount,
              vacantBeds: p.stats.vacantBeds + bedCount,
            },
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col md:flex-row antialiased transition-colors">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          properties={properties}
          selectedPropertyId={selectedPropertyId}
          onSelectProperty={setSelectedPropertyId}
          activeTab={activeTab}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenQuickActions={() => setIsQuickActionsOpen(true)}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        />

        {/* View Router Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          {activeTab === 'dashboard' && (
            <DashboardView
              properties={properties}
              residents={residents}
              complaints={complaints}
              selectedPropertyId={selectedPropertyId}
              onOpenQuickActions={() => setIsQuickActionsOpen(true)}
              onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
              onSelectTab={setActiveTab}
            />
          )}

          {activeTab === 'properties' && (
            <MultiPropertyView
              properties={properties}
              onAddProperty={handleAddProperty}
              onSelectPropertyScope={(id) => {
                setSelectedPropertyId(id);
                setActiveTab('dashboard');
              }}
            />
          )}

          {activeTab === 'rooms' && (
            <RoomManagementView
              rooms={rooms}
              selectedPropertyId={selectedPropertyId}
              onUpdateBedStatus={handleUpdateBedStatus}
            />
          )}

          {activeTab === 'residents' && (
            <ResidentManagementView
              residents={residents}
              selectedPropertyId={selectedPropertyId}
              onAddResident={handleAddResident}
            />
          )}

          {activeTab === 'staff' && (
            <StaffManagementView
              staffList={staffList}
              selectedPropertyId={selectedPropertyId}
              onUpdateAttendance={handleUpdateStaffAttendance}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseManagementView
              expenses={expenses}
              selectedPropertyId={selectedPropertyId}
              onAddExpense={handleAddExpense}
            />
          )}

          {activeTab === 'rent' && (
            <IncomeAndRentView
              rentPayments={rentPayments}
              selectedPropertyId={selectedPropertyId}
              onRecordRentPayment={handleRecordRentPayment}
            />
          )}

          {activeTab === 'accounting' && (
            <AccountingLedgerView
              properties={properties}
              expenses={expenses}
              rentPayments={rentPayments}
              selectedPropertyId={selectedPropertyId}
            />
          )}

          {activeTab === 'assessments' && (
            <PropertyAssessmentView
              assessments={assessments}
              selectedPropertyId={selectedPropertyId}
            />
          )}

          {activeTab === 'maintenance' && (
            <MaintenanceComplaintsView
              complaints={complaints}
              selectedPropertyId={selectedPropertyId}
              onUpdateComplaintStatus={handleUpdateComplaintStatus}
            />
          )}

          {activeTab === 'notices' && (
            <NoticeBoardView
              notices={notices}
              selectedPropertyId={selectedPropertyId}
              onAddNotice={handleAddNotice}
            />
          )}

          {activeTab === 'ai-hub' && (
            <AiInsightsView properties={properties} residents={residents} />
          )}

          {activeTab === 'admin' && <SuperAdminView />}

          {['reports', 'inventory', 'visitors', 'settings'].includes(activeTab) && (
            <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3 shadow-xs">
              <h2 className="font-bold text-lg text-slate-800 dark:text-white capitalize">
                {activeTab} Management View
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Real-time multi-PG synchronization active. Data exports and configurations logged in audit trail.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Global Modals & Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setIsCommandPaletteOpen(false);
        }}
      />

      <QuickActionsModal
        isOpen={isQuickActionsOpen}
        onClose={() => setIsQuickActionsOpen(false)}
        properties={properties}
        onAddProperty={handleAddProperty}
        onAddResident={handleAddResident}
        onAddExpense={handleAddExpense}
      />

      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        selectedProperty={selectedProperty}
      />
    </div>
  );
}

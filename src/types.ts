/**
 * StudyPilot — Multi-PG Management SaaS
 * Data Models & TypeScript Types
 */

export type PropertyType = 'Boys PG' | 'Girls PG' | 'Co-Living' | 'Hostel';

export interface PropertyStats {
  occupancyRate: number; // percentage e.g. 92
  monthlyRevenue: number;
  monthlyExpenses: number;
  monthlyProfit: number;
  totalRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  vacantBeds: number;
  pendingRent: number;
  securityDepositHeld: number;
  inspectionScore: number; // 0 - 100
}

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  address: string;
  city: string;
  pincode: string;
  googleMapEmbedUrl?: string;
  ownerName: string;
  managerName: string;
  contactNumber: string;
  email: string;
  imageUrl: string;
  floorsCount: number;
  amenities: string[];
  stats: PropertyStats;
}

export type SharingType = 'Single' | 'Double' | 'Triple' | 'Four Sharing';
export type BedStatus = 'Occupied' | 'Available' | 'Blocked' | 'Maintenance';

export interface Bed {
  id: string;
  roomId: string;
  bedNumber: string; // e.g. 'B1', 'B2'
  status: BedStatus;
  monthlyRent: number;
  residentId?: string;
  residentName?: string;
  residentPhoto?: string;
}

export interface Room {
  id: string;
  propertyId: string;
  roomNumber: string;
  floorNumber: number;
  sharingType: SharingType;
  isAc: boolean;
  hasAttachedBathroom: boolean;
  status: 'Occupied' | 'Available' | 'Maintenance';
  beds: Bed[];
}

export type RentStatus = 'Paid' | 'Pending' | 'Overdue' | 'Partial Payment';

export interface DocumentInfo {
  id: string;
  title: string;
  type: 'Aadhaar' | 'PAN' | 'Agreement' | 'Police Verification' | 'ID Proof';
  fileUrl: string;
  verified: boolean;
  uploadedDate: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category: 'rent' | 'complaint' | 'maintenance' | 'notice' | 'room_change' | 'document';
  badgeType?: 'success' | 'warning' | 'info' | 'danger';
}

export interface Resident {
  id: string;
  name: string;
  photoUrl: string;
  phone: string;
  email: string;
  aadhaarNumber: string;
  panNumber: string;
  guardianName: string;
  guardianPhone: string;
  emergencyContact: string;
  bloodGroup: string;
  propertyId: string;
  propertyName: string;
  floorNumber: number;
  roomNumber: string;
  bedNumber: string;
  bedId: string;
  checkInDate: string;
  checkOutDate?: string;
  securityDeposit: number;
  monthlyRent: number;
  rentStatus: RentStatus;
  dueAmount: number;
  dueMonth: string;
  occupation: string; // e.g. 'Software Engineer', 'Student'
  companyOrCollege: string;
  isVerified: boolean;
  riskScore: number; // 0 - 100 AI Risk Score
  riskReason?: string;
  documents: DocumentInfo[];
  timeline: TimelineEvent[];
}

export type StaffRole = 
  | 'Admin' 
  | 'Property Manager' 
  | 'Accountant' 
  | 'Reception' 
  | 'Maintenance' 
  | 'Housekeeping' 
  | 'Security';

export interface Staff {
  id: string;
  name: string;
  photoUrl: string;
  role: StaffRole;
  phone: string;
  email: string;
  propertyId: string;
  propertyName: string;
  attendanceStatus: 'Present' | 'Absent' | 'On Leave';
  salaryMonthly: number;
  salaryStatus: 'Paid' | 'Pending';
  performanceRating: number; // 1-5
  assignedTasksCount: number;
  joinedDate: string;
}

export type ExpenseCategory =
  | 'Electricity'
  | 'Water'
  | 'WiFi'
  | 'Staff Salary'
  | 'Housekeeping'
  | 'Maintenance'
  | 'Furniture'
  | 'Gas'
  | 'Kitchen'
  | 'Food'
  | 'Laundry'
  | 'Repairs'
  | 'Marketing'
  | 'Miscellaneous';

export interface Expense {
  id: string;
  title: string;
  propertyId: string;
  propertyName: string;
  category: ExpenseCategory;
  amount: number;
  vendorName: string;
  gstAmount: number;
  invoiceNumber?: string;
  invoiceFileUrl?: string;
  paymentMethod: 'UPI' | 'Bank Transfer' | 'Cash' | 'Card';
  notes: string;
  approvalStatus: 'Approved' | 'Pending' | 'Rejected';
  date: string;
}

export interface RentPaymentRecord {
  id: string;
  residentId: string;
  residentName: string;
  propertyId: string;
  propertyName: string;
  roomNumber: string;
  month: string;
  rentAmount: number;
  foodCharges: number;
  laundryCharges: number;
  lateFees: number;
  discount: number;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: RentStatus;
  paymentMethod?: 'UPI' | 'Cash' | 'Card' | 'Net Banking';
  transactionId?: string;
  paidDate?: string;
}

export interface InspectionItem {
  id: string;
  category: 'Water' | 'Electricity' | 'Furniture' | 'Cleaning' | 'Security';
  item: string;
  status: 'Pass' | 'Issue' | 'Action Needed';
  notes?: string;
}

export interface PropertyAssessment {
  id: string;
  propertyId: string;
  propertyName: string;
  assessmentDate: string;
  inspectorName: string;
  overallScore: number; // 0 - 100
  roomConditionScore: number;
  maintenanceScore: number;
  residentSatisfactionScore: number;
  revenuePerformanceScore: number;
  expenseRatioScore: number;
  checklist: InspectionItem[];
  photos: string[];
  inspectorNotes: string;
  digitalSignatureUrl?: string;
}

export type ComplaintPriority = 'Low' | 'Medium' | 'High' | 'Emergency';
export type ComplaintStatus = 'Open' | 'Assigned' | 'Working' | 'Completed';

export interface Complaint {
  id: string;
  residentId: string;
  residentName: string;
  propertyId: string;
  propertyName: string;
  roomNumber: string;
  title: string;
  category: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  createdAt: string;
  assignedStaffName?: string;
  assignedStaffRole?: string;
  resolutionNotes?: string;
}

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  propertyName: string;
  roomNumber: string;
  issueTitle: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Completed';
  assignedVendorOrStaff: string;
  estimatedCost: number;
  actualCost?: number;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  requestedDate: string;
  completedDate?: string;
}

export interface InventoryItem {
  id: string;
  propertyId: string;
  propertyName: string;
  itemName: string;
  category: 'Furniture' | 'Bed' | 'Mattress' | 'Fan' | 'AC' | 'Curtains' | 'Table' | 'Chair' | 'Kitchen' | 'Appliance';
  totalQuantity: number;
  inUseQuantity: number;
  inStockQuantity: number;
  purchaseDate: string;
  warrantyExpDate: string;
  vendorName: string;
  unitPrice: number;
  status: 'Good' | 'Maintenance Needed' | 'Replacement Required';
}

export interface Visitor {
  id: string;
  visitorName: string;
  phone: string;
  residentId: string;
  residentName: string;
  propertyId: string;
  propertyName: string;
  roomNumber: string;
  purpose: string;
  qrCode: string;
  approvalStatus: 'Approved' | 'Pending' | 'Rejected';
  checkInTime: string;
  checkOutTime?: string;
  photoUrl?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  type: 'Announcement' | 'Event' | 'Maintenance Alert' | 'Festival Greeting' | 'Emergency';
  propertyId: string; // 'all' or specific
  propertyName: string;
  targetAudience: 'All' | 'Residents' | 'Staff';
  date: string;
  sentChannels: ('SMS' | 'WhatsApp' | 'Email' | 'App Notification')[];
  creatorName: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  propertyId: string;
  propertyName: string;
  account: string;
  type: 'Income' | 'Expense';
  amount: number;
  description: string;
  referenceNo: string;
}

export interface AiInsightCard {
  id: string;
  type: 'revenue' | 'expense' | 'occupancy' | 'risk' | 'vacancy';
  title: string;
  metric: string;
  changeBadge: string;
  isPositive: boolean;
  description: string;
  confidenceScore: number; // 0-100
  recommendedAction: string;
}

export type TabType = 'dashboard' | 'properties' | 'rooms' | 'residents' | 'staff' | 'expenses' | 'rent' | 'accounting' | 'assessments' | 'maintenance' | 'notices' | 'ai-hub' | 'admin' | 'reports' | 'inventory' | 'visitors' | 'settings';


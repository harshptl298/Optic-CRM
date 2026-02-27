export type Customer = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  address: string;
  lastVisit: string;
  status: 'Active' | 'Inactive';
};

export type Prescription = {
  id: string;
  customerId: string;
  date: string;
  doctor: string;
  pd: string;
  od: { sph: string; cyl: string; axis: string; add: string; prism: string; base: string };
  os: { sph: string; cyl: string; axis: string; add: string; prism: string; base: string };
  notes: string;
  isCurrent: boolean;
  expiryDate: string;
};

export type InvoiceItem = {
  id: string;
  type: 'Frames' | 'Lenses' | 'Contact Lenses' | 'Accessories' | 'Service';
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  customerId: string;
  visitDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  discountTotal: number;
  grandTotal: number;
  amountPaid: number;
  status: 'Draft' | 'Paid' | 'Partially Paid' | 'Cancelled';
};

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    fullName: 'Eleanor Shellstrop',
    email: 'eleanor.s@example.com',
    phone: '(555) 123-4567',
    dob: '1982-10-14',
    address: '123 Fake St, Phoenix, AZ',
    lastVisit: '2023-11-05',
    status: 'Active',
  },
  {
    id: 'CUST-002',
    fullName: 'Chidi Anagonye',
    email: 'chidi.a@example.com',
    phone: '(555) 987-6543',
    dob: '1980-07-22',
    address: '456 Moral Ave, Sydney, NSW',
    lastVisit: '2023-09-15',
    status: 'Active',
  },
  {
    id: 'CUST-003',
    fullName: 'Tahani Al-Jamil',
    email: 'tahani@example.com',
    phone: '(555) 444-5555',
    dob: '1985-02-18',
    address: '1 High Society Blvd, London, UK',
    lastVisit: '2024-01-10',
    status: 'Active',
  },
  {
    id: 'CUST-004',
    fullName: 'Jason Mendoza',
    email: 'jason.m@example.com',
    phone: '(555) 222-3333',
    dob: '1989-11-30',
    address: '789 Bortles Way, Jacksonville, FL',
    lastVisit: '2023-12-01',
    status: 'Inactive',
  },
  {
    id: 'CUST-005',
    fullName: 'Michael Realman',
    email: 'michael@example.com',
    phone: '(555) 999-8888',
    dob: '1970-05-05',
    address: '999 Architect Dr, Good Place',
    lastVisit: '2024-02-25',
    status: 'Active',
  }
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'RX-001',
    customerId: 'CUST-001',
    date: '2023-11-05',
    doctor: 'Dr. John Dorian',
    pd: '62',
    od: { sph: '-1.50', cyl: '-0.50', axis: '180', add: '+1.00', prism: '', base: '' },
    os: { sph: '-1.75', cyl: '-0.25', axis: '175', add: '+1.00', prism: '', base: '' },
    notes: 'Patient reports mild headaches with old prescription. Advised anti-reflective coating.',
    isCurrent: true,
    expiryDate: '2025-11-05',
  },
  {
    id: 'RX-002',
    customerId: 'CUST-002',
    date: '2023-09-15',
    doctor: 'Dr. Elliot Reid',
    pd: '64',
    od: { sph: '+0.50', cyl: '', axis: '', add: '', prism: '', base: '' },
    os: { sph: '+0.75', cyl: '', axis: '', add: '', prism: '', base: '' },
    notes: 'Reading glasses only.',
    isCurrent: true,
    expiryDate: '2025-09-15',
  }
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'INV-1045',
    invoiceNumber: 'INV-1045',
    customerId: 'CUST-001',
    visitDate: '2023-11-05',
    dueDate: '2023-11-05',
    items: [
      { id: '1', type: 'Frames', description: 'Ray-Ban RX5154', quantity: 1, unitPrice: 150.00, discount: 0, total: 150.00 },
      { id: '2', type: 'Lenses', description: 'High Index 1.67 Single Vision', quantity: 1, unitPrice: 120.00, discount: 20.00, total: 100.00 },
    ],
    subtotal: 270.00,
    discountTotal: 20.00,
    tax: 15.00,
    grandTotal: 265.00,
    amountPaid: 265.00,
    status: 'Paid'
  },
  {
    id: 'INV-1046',
    invoiceNumber: 'INV-1046',
    customerId: 'CUST-002',
    visitDate: '2023-09-15',
    dueDate: '2023-09-15',
    items: [
      { id: '1', type: 'Contact Lenses', description: 'Acuvue Oasys 90 Pack', quantity: 2, unitPrice: 85.00, discount: 0, total: 170.00 },
    ],
    subtotal: 170.00,
    discountTotal: 0,
    tax: 10.20,
    grandTotal: 180.20,
    amountPaid: 100.00,
    status: 'Partially Paid'
  }
];

export const MOCK_STATS = {
  totalCustomers: 1248,
  activePrescriptions: 892,
  monthlyRevenue: 24500.50,
  invoicesToday: 12,
  outstandingBalance: 3450.00,
};

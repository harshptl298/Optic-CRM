export type Customer = {
  id: string;
  fullName: string;
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
  dob: string;
  gender?: string;
  address: {
    street: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  emergencyContact?: string;
  preferredContactMethod: "Phone" | "Email" | "WhatsApp" | "SMS";
  marketingConsent: boolean;
  internalNotes?: string;
  status: "Active" | "Inactive";
  createdAt: string;
  updatedAt: string;
};

export type Prescription = {
  id: string;
  customerId: string;
  date: string;
  doctor: string;
  clinic: string;
  pd: string;
  od: { sph: string; cyl: string; axis: string; add: string; prism: string; base: string };
  os: { sph: string; cyl: string; axis: string; add: string; prism: string; base: string };
  distanceNotes?: string;
  intermediateNotes?: string;
  nearNotes?: string;
  lensTypeRecommendation?: string;
  notes: string;
  isCurrent: boolean;
  expiryDate: string;
};

export type InvoiceItem = {
  id: string;
  type: "Frames" | "Lenses" | "Glasses" | "Contact lenses" | "Accessories" | "Service";
  brandModel?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  lineTotal: number;
};

export type InvoicePayment = {
  id: string;
  amountPaid: number;
  paymentMethod: "cash" | "card" | "upi" | "bank" | "other";
  paymentReference?: string;
  paymentDate: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  customerId: string;
  visitDate: string;
  dueDate?: string;
  items: InvoiceItem[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
  payments: InvoicePayment[];
  framesQuantity?: number;
  glassesQuantity?: number;
  lensDetails?: string;
  notes?: string;
  status: "Draft" | "Paid" | "Partially Paid" | "Cancelled";
  staffMember: string;
  attachments: string[];
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
};

export const getInvoicePaidTotal = (invoice: Invoice) =>
  invoice.payments.reduce((sum, payment) => sum + payment.amountPaid, 0);

export const getInvoiceBalance = (invoice: Invoice) =>
  Math.max(invoice.grandTotal - getInvoicePaidTotal(invoice), 0);

export const formatCustomerAddress = (customer: Customer) =>
  [
    customer.address.street,
    customer.address.city,
    customer.address.state,
    customer.address.postcode,
    customer.address.country,
  ]
    .filter(Boolean)
    .join(", ");

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: "CUST-001",
    fullName: "Eleanor Shellstrop",
    primaryPhone: "+1 555 123 4567",
    secondaryPhone: "+1 555 200 7788",
    email: "eleanor.s@example.com",
    dob: "1982-10-14",
    gender: "Female",
    address: {
      street: "123 Fake St",
      city: "Phoenix",
      state: "AZ",
      postcode: "85001",
      country: "USA",
    },
    emergencyContact: "Michael Realman · +1 555 999 8888",
    preferredContactMethod: "Phone",
    marketingConsent: true,
    internalNotes: "Prefers afternoon pickup calls and slimmer acetate frames.",
    status: "Active",
    createdAt: "2023-04-10",
    updatedAt: "2024-02-25",
  },
  {
    id: "CUST-002",
    fullName: "Chidi Anagonye",
    primaryPhone: "+61 555 987 654",
    email: "chidi.a@example.com",
    dob: "1980-07-22",
    gender: "Male",
    address: {
      street: "456 Moral Ave",
      city: "Sydney",
      state: "NSW",
      postcode: "2000",
      country: "Australia",
    },
    preferredContactMethod: "Email",
    marketingConsent: false,
    internalNotes: "Often requests invoice copies for reimbursement paperwork.",
    status: "Active",
    createdAt: "2023-06-15",
    updatedAt: "2024-01-11",
  },
  {
    id: "CUST-003",
    fullName: "Tahani Al-Jamil",
    primaryPhone: "+44 555 444 5555",
    email: "tahani@example.com",
    dob: "1985-02-18",
    gender: "Female",
    address: {
      street: "1 High Society Blvd",
      city: "London",
      state: "London",
      postcode: "SW1A 1AA",
      country: "United Kingdom",
    },
    emergencyContact: "Kamilah Al-Jamil · +44 555 444 1234",
    preferredContactMethod: "WhatsApp",
    marketingConsent: true,
    internalNotes: "Luxury frame buyer. Usually approves premium coatings.",
    status: "Active",
    createdAt: "2023-09-03",
    updatedAt: "2024-02-05",
  },
  {
    id: "CUST-004",
    fullName: "Jason Mendoza",
    primaryPhone: "+1 555 222 3333",
    email: "jason.m@example.com",
    dob: "1989-11-30",
    gender: "Male",
    address: {
      street: "789 Bortles Way",
      city: "Jacksonville",
      state: "FL",
      postcode: "32099",
      country: "USA",
    },
    preferredContactMethod: "SMS",
    marketingConsent: false,
    internalNotes: "Needs simple pickup reminders and budget-friendly options.",
    status: "Inactive",
    createdAt: "2023-03-01",
    updatedAt: "2023-12-01",
  },
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: "RX-001",
    customerId: "CUST-001",
    date: "2024-02-25",
    doctor: "Dr. John Dorian",
    clinic: "Sacred Heart Vision",
    pd: "62",
    od: { sph: "-1.50", cyl: "-0.50", axis: "180", add: "+1.00", prism: "", base: "" },
    os: { sph: "-1.75", cyl: "-0.25", axis: "175", add: "+1.00", prism: "", base: "" },
    distanceNotes: "Driving blur reduced with updated sphere.",
    intermediateNotes: "Computer use 6–8 hours daily.",
    nearNotes: "Prefers softer reading zone.",
    lensTypeRecommendation: "Premium anti-reflective progressive lenses",
    notes: "Patient reports mild headaches with old prescription. Recommended blue-light and anti-reflective coating.",
    isCurrent: true,
    expiryDate: "2026-02-25",
  },
  {
    id: "RX-002",
    customerId: "CUST-002",
    date: "2024-01-11",
    doctor: "Dr. Elliot Reid",
    clinic: "Harbour Eye Studio",
    pd: "64",
    od: { sph: "+0.50", cyl: "", axis: "", add: "", prism: "", base: "" },
    os: { sph: "+0.75", cyl: "", axis: "", add: "", prism: "", base: "" },
    nearNotes: "Reading glasses only.",
    lensTypeRecommendation: "Single-vision reading lenses",
    notes: "Works long hours reviewing academic texts.",
    isCurrent: true,
    expiryDate: "2026-01-11",
  },
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: "INV-1045",
    invoiceNumber: "INV-1045",
    customerId: "CUST-001",
    visitDate: "2024-02-25",
    dueDate: "2024-03-10",
    items: [
      {
        id: "LINE-1",
        type: "Frames",
        brandModel: "Ray-Ban RX5154",
        description: "Black acetate full-rim frame",
        quantity: 1,
        unitPrice: 150,
        discount: 0,
        tax: 9,
        lineTotal: 159,
      },
      {
        id: "LINE-2",
        type: "Lenses",
        brandModel: "Essilor 1.67",
        description: "High-index single vision with anti-reflective coating",
        quantity: 1,
        unitPrice: 120,
        discount: 20,
        tax: 6,
        lineTotal: 106,
      },
    ],
    subtotal: 270,
    discountTotal: 20,
    taxTotal: 15,
    grandTotal: 265,
    payments: [
      {
        id: "PAY-1",
        amountPaid: 200,
        paymentMethod: "card",
        paymentReference: "VISA-4821",
        paymentDate: "2024-02-25",
      },
      {
        id: "PAY-2",
        amountPaid: 65,
        paymentMethod: "cash",
        paymentReference: "Counter payment",
        paymentDate: "2024-02-27",
      },
    ],
    framesQuantity: 1,
    glassesQuantity: 1,
    lensDetails: "1.67 index · premium AR · UV filter",
    notes: "Rush order requested before travel. Notify customer on completion by phone.",
    status: "Paid",
    staffMember: "Admin User",
    attachments: ["prescription-scan.pdf", "frame-selection.jpg"],
    createdBy: "Admin User",
    updatedBy: "Admin User",
    createdAt: "2024-02-25",
    updatedAt: "2024-02-27",
  },
  {
    id: "INV-1046",
    invoiceNumber: "INV-1046",
    customerId: "CUST-002",
    visitDate: "2024-01-11",
    dueDate: "2024-01-20",
    items: [
      {
        id: "LINE-3",
        type: "Contact lenses",
        brandModel: "Acuvue Oasys 90 Pack",
        description: "Monthly disposable contact lenses",
        quantity: 2,
        unitPrice: 85,
        discount: 0,
        tax: 10.2,
        lineTotal: 180.2,
      },
    ],
    subtotal: 170,
    discountTotal: 0,
    taxTotal: 10.2,
    grandTotal: 180.2,
    payments: [
      {
        id: "PAY-3",
        amountPaid: 100,
        paymentMethod: "bank",
        paymentReference: "BANK-REF-2045",
        paymentDate: "2024-01-11",
      },
    ],
    framesQuantity: 0,
    glassesQuantity: 0,
    lensDetails: "Monthly lenses · hydration boost",
    notes: "Customer will clear remaining balance on pickup.",
    status: "Partially Paid",
    staffMember: "Sarah Lee",
    attachments: ["consultation-note.pdf"],
    createdBy: "Sarah Lee",
    updatedBy: "Sarah Lee",
    createdAt: "2024-01-11",
    updatedAt: "2024-01-11",
  },
];

export const MOCK_STATS = {
  totalCustomers: 1248,
  activePrescriptions: 892,
  monthlyRevenue: 24500.5,
  invoicesToday: 12,
  outstandingBalance: 3450,
};

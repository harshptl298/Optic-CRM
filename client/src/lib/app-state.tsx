import { createContext, useContext, useState, type ReactNode } from "react";
import {
  MOCK_CUSTOMERS,
  MOCK_INVOICES,
  MOCK_PRESCRIPTIONS,
  getInvoiceBalance,
  type Customer,
  type Invoice,
  type InvoiceItem,
  type InvoicePayment,
  type Prescription,
} from "@/lib/mock-data";

type NewCustomerInput = {
  fullName: string;
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
  dob: string;
  gender?: string;
  street: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  emergencyContact?: string;
  preferredContactMethod: Customer["preferredContactMethod"];
  marketingConsent: boolean;
  internalNotes?: string;
};

type NewPrescriptionInput = Omit<Prescription, "id">;

type NewInvoiceInput = {
  customerId: string;
  visitDate: string;
  dueDate?: string;
  items: Omit<InvoiceItem, "id" | "lineTotal">[];
  payments: Omit<InvoicePayment, "id">[];
  framesQuantity?: number;
  glassesQuantity?: number;
  lensDetails?: string;
  notes?: string;
  staffMember: string;
  attachments: string[];
};

type AppStateContextValue = {
  customers: Customer[];
  prescriptions: Prescription[];
  invoices: Invoice[];
  addCustomer: (input: NewCustomerInput) => Customer;
  updateCustomer: (customerId: string, input: NewCustomerInput) => Customer | null;
  deleteCustomer: (customerId: string) => void;
  addPrescription: (input: NewPrescriptionInput) => Prescription;
  addInvoice: (input: NewInvoiceInput) => Invoice;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

function getNextNumericId(values: string[], prefix: string, fallback = 1) {
  const maxId = values.reduce((max, value) => {
    const parsed = Number(value.replace(prefix, ""));
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, fallback - 1);

  return maxId + 1;
}

function buildCustomerFromInput(customerId: string, input: NewCustomerInput, createdAt: string, updatedAt: string): Customer {
  return {
    id: customerId,
    fullName: input.fullName,
    primaryPhone: input.primaryPhone,
    secondaryPhone: input.secondaryPhone,
    email: input.email,
    dob: input.dob,
    gender: input.gender,
    address: {
      street: input.street,
      city: input.city,
      state: input.state,
      postcode: input.postcode,
      country: input.country,
    },
    emergencyContact: input.emergencyContact,
    preferredContactMethod: input.preferredContactMethod,
    marketingConsent: input.marketingConsent,
    internalNotes: input.internalNotes,
    status: "Active",
    createdAt,
    updatedAt,
  };
}

function buildInvoiceStatus(grandTotal: number, payments: InvoicePayment[]): Invoice["status"] {
  const paid = payments.reduce((sum, payment) => sum + payment.amountPaid, 0);
  if (grandTotal === 0 || paid === 0) {
    return "Draft";
  }
  if (paid >= grandTotal) {
    return "Paid";
  }
  return "Partially Paid";
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(MOCK_PRESCRIPTIONS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);

  const addCustomer = (input: NewCustomerInput) => {
    const today = new Date().toISOString().slice(0, 10);
    const nextId = getNextNumericId(customers.map((customer) => customer.id), "CUST-");
    const newCustomer = buildCustomerFromInput(`CUST-${String(nextId).padStart(3, "0")}`, input, today, today);
    setCustomers((current) => [newCustomer, ...current]);
    return newCustomer;
  };

  const updateCustomer = (customerId: string, input: NewCustomerInput) => {
    const existingCustomer = customers.find((customer) => customer.id === customerId);
    if (!existingCustomer) {
      return null;
    }

    const updatedCustomer = buildCustomerFromInput(
      existingCustomer.id,
      input,
      existingCustomer.createdAt,
      new Date().toISOString().slice(0, 10),
    );

    setCustomers((current) => current.map((customer) => customer.id === customerId ? updatedCustomer : customer));
    return updatedCustomer;
  };

  const deleteCustomer = (customerId: string) => {
    setCustomers((current) => current.filter((customer) => customer.id !== customerId));
    setPrescriptions((current) => current.filter((prescription) => prescription.customerId !== customerId));
    setInvoices((current) => current.filter((invoice) => invoice.customerId !== customerId));
  };

  const addPrescription = (input: NewPrescriptionInput) => {
    const nextId = getNextNumericId(prescriptions.map((prescription) => prescription.id), "RX-");
    const newPrescription: Prescription = {
      ...input,
      id: `RX-${String(nextId).padStart(3, "0")}`,
    };

    setPrescriptions((current) => {
      const next = input.isCurrent
        ? current.map((prescription) =>
            prescription.customerId === input.customerId
              ? { ...prescription, isCurrent: false }
              : prescription,
          )
        : current;

      return [newPrescription, ...next];
    });

    return newPrescription;
  };

  const addInvoice = (input: NewInvoiceInput) => {
    const nextNumber = getNextNumericId(invoices.map((invoice) => invoice.invoiceNumber), "INV-");
    const today = new Date().toISOString().slice(0, 10);

    const items: InvoiceItem[] = input.items.map((item, index) => {
      const lineSubtotal = item.quantity * item.unitPrice;
      const lineTotal = lineSubtotal - item.discount + item.tax;
      return {
        ...item,
        id: `LINE-${nextNumber}-${index + 1}`,
        lineTotal,
      };
    });

    const payments: InvoicePayment[] = input.payments
      .filter((payment) => payment.amountPaid > 0)
      .map((payment, index) => ({
        ...payment,
        id: `PAY-${nextNumber}-${index + 1}`,
      }));

    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const discountTotal = items.reduce((sum, item) => sum + item.discount, 0);
    const taxTotal = items.reduce((sum, item) => sum + item.tax, 0);
    const grandTotal = subtotal - discountTotal + taxTotal;

    const newInvoice: Invoice = {
      id: `INV-${nextNumber}`,
      invoiceNumber: `INV-${nextNumber}`,
      customerId: input.customerId,
      visitDate: input.visitDate,
      dueDate: input.dueDate,
      items,
      subtotal,
      discountTotal,
      taxTotal,
      grandTotal,
      payments,
      framesQuantity: input.framesQuantity,
      glassesQuantity: input.glassesQuantity,
      lensDetails: input.lensDetails,
      notes: input.notes,
      status: buildInvoiceStatus(grandTotal, payments),
      staffMember: input.staffMember,
      attachments: input.attachments,
      createdBy: input.staffMember,
      updatedBy: input.staffMember,
      createdAt: today,
      updatedAt: today,
    };

    setInvoices((current) => [newInvoice, ...current]);
    return newInvoice;
  };

  return (
    <AppStateContext.Provider
      value={{
        customers,
        prescriptions,
        invoices,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        addPrescription,
        addInvoice,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }

  return context;
}

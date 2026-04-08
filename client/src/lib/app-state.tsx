import { createContext, useContext, useState, type ReactNode } from "react";
import {
  MOCK_CUSTOMERS,
  MOCK_INVOICES,
  MOCK_PRESCRIPTIONS,
  type Customer,
  type Invoice,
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
};

type AppStateContextValue = {
  customers: Customer[];
  prescriptions: Prescription[];
  invoices: Invoice[];
  addCustomer: (input: NewCustomerInput) => Customer;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

function getNextCustomerId(customers: Customer[]) {
  const maxId = customers.reduce((max, customer) => {
    const value = Number(customer.id.replace("CUST-", ""));
    return Number.isNaN(value) ? max : Math.max(max, value);
  }, 0);

  return `CUST-${String(maxId + 1).padStart(3, "0")}`;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [prescriptions] = useState<Prescription[]>(MOCK_PRESCRIPTIONS);
  const [invoices] = useState<Invoice[]>(MOCK_INVOICES);

  const addCustomer = (input: NewCustomerInput) => {
    const today = new Date().toISOString().slice(0, 10);
    const newCustomer: Customer = {
      id: getNextCustomerId(customers),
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
      status: "Active",
      createdAt: today,
      updatedAt: today,
    };

    setCustomers((current) => [newCustomer, ...current]);
    return newCustomer;
  };

  return (
    <AppStateContext.Provider
      value={{
        customers,
        prescriptions,
        invoices,
        addCustomer,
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

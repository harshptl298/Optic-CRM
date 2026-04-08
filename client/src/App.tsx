import type { ReactNode } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppStateProvider } from "@/lib/app-state";

import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import CustomersList from "@/pages/customers/index";
import CustomerDetail from "@/pages/customers/[id]";
import CustomerCreate from "@/pages/customers/new";
import CustomerEdit from "@/pages/customers/[id]/edit";
import PrescriptionCreate from "@/pages/customers/[id]/prescriptions/new";
import InvoicesList from "@/pages/invoices/index";
import InvoiceCreate from "@/pages/invoices/new";
import InvoiceDetail from "@/pages/invoices/[id]";
import Settings from "@/pages/settings/index";
import AppLayout from "@/components/layout/AppLayout";

function AppShell({ children }: { children: ReactNode }) {
  return <AppLayout>{children}</AppLayout>;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/">
        <AppShell>
          <Dashboard />
        </AppShell>
      </Route>
      <Route path="/customers/new">
        <AppShell>
          <CustomerCreate />
        </AppShell>
      </Route>
      <Route path="/customers/:id/edit">
        <AppShell>
          <CustomerEdit />
        </AppShell>
      </Route>
      <Route path="/customers/:id/prescriptions/new">
        <AppShell>
          <PrescriptionCreate />
        </AppShell>
      </Route>
      <Route path="/customers/:id/invoices/new">
        <AppShell>
          <InvoiceCreate />
        </AppShell>
      </Route>
      <Route path="/customers/:id">
        <AppShell>
          <CustomerDetail />
        </AppShell>
      </Route>
      <Route path="/customers">
        <AppShell>
          <CustomersList />
        </AppShell>
      </Route>
      <Route path="/invoices/new">
        <AppShell>
          <InvoiceCreate />
        </AppShell>
      </Route>
      <Route path="/invoices/:id">
        <AppShell>
          <InvoiceDetail />
        </AppShell>
      </Route>
      <Route path="/invoices">
        <AppShell>
          <InvoicesList />
        </AppShell>
      </Route>
      <Route path="/settings">
        <AppShell>
          <Settings />
        </AppShell>
      </Route>
      <Route>
        <NotFound />
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppStateProvider>
          <Toaster />
          <Router />
        </AppStateProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

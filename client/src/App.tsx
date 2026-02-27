import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import CustomersList from "@/pages/customers/index";
import CustomerDetail from "@/pages/customers/[id]";
import InvoicesList from "@/pages/invoices/index";
import Settings from "@/pages/settings/index";
import AppLayout from "@/components/layout/AppLayout";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      
      {/* Protected Routes wrapped in Layout */}
      <Route path="/:rest*">
        <AppLayout>
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/customers" component={CustomersList} />
            <Route path="/customers/:id" component={CustomerDetail} />
            <Route path="/invoices" component={InvoicesList} />
            <Route path="/settings" component={Settings} />
            <Route component={NotFound} />
          </Switch>
        </AppLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

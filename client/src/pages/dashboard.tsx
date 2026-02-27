import { Users, FileText, DollarSign, Activity, ArrowUpRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_STATS, MOCK_CUSTOMERS, MOCK_INVOICES } from "@/lib/mock-data";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { name: 'Jan', total: 18000 },
  { name: 'Feb', total: 22000 },
  { name: 'Mar', total: 24500 },
  { name: 'Apr', total: 21000 },
  { name: 'May', total: 28000 },
  { name: 'Jun', total: 26000 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your optical shop performance.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" data-testid="btn-new-customer">
            <Link href="/customers">
              <Users className="mr-2 h-4 w-4" /> Add Customer
            </Link>
          </Button>
          <Button asChild data-testid="btn-new-invoice">
            <Link href="/invoices">
              <Plus className="mr-2 h-4 w-4" /> New Invoice
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <div className="h-8 w-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <Users className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.totalCustomers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center text-emerald-600">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +4% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
            <div className="h-8 w-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <Activity className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_STATS.activePrescriptions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1 text-muted-foreground">
              Requires renewal soon: 42
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <div className="h-8 w-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
              <DollarSign className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${MOCK_STATS.monthlyRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center text-emerald-600">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Outstanding Balance</CardTitle>
            <div className="h-8 w-8 bg-destructive/10 text-destructive rounded-full flex items-center justify-center">
              <FileText className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${MOCK_STATS.outstandingBalance.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across 8 pending invoices
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the current year</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`} 
                  />
                  <Tooltip 
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: 'var(--shadow-md)' }}
                  />
                  <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3 shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest customer visits and invoices</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-6">
              {MOCK_INVOICES.map((invoice, i) => {
                const customer = MOCK_CUSTOMERS.find(c => c.id === invoice.customerId);
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                      {customer?.fullName.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        Invoice {invoice.invoiceNumber}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {customer?.fullName} • {invoice.visitDate}
                      </p>
                    </div>
                    <div className="font-medium text-sm">
                      ${invoice.grandTotal.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Plus, Search, Filter, Printer, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MOCK_INVOICES, MOCK_CUSTOMERS } from "@/lib/mock-data";
import { Link } from "wouter";

export default function InvoicesList() {
  const [search, setSearch] = useState("");

  const enrichedInvoices = MOCK_INVOICES.map(inv => ({
    ...inv,
    customer: MOCK_CUSTOMERS.find(c => c.id === inv.customerId)
  })).filter(inv => 
    inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
    inv.customer?.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage billing, payments, and estimates.</p>
        </div>
        <Button data-testid="btn-create-invoice">
          <Plus className="mr-2 h-4 w-4" /> Create Invoice
        </Button>
      </div>

      <div className="bg-card border rounded-lg shadow-sm">
        <div className="p-4 border-b flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-xs group">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
            <Input
              placeholder="Search by invoice # or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-search-invoices"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none" title="Export to CSV">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enrichedInvoices.map((invoice) => (
              <TableRow key={invoice.id} className="hover:bg-muted/50 cursor-pointer transition-colors">
                <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                <TableCell>
                  <Link href={`/customers/${invoice.customerId}`} className="text-primary hover:underline">
                    {invoice.customer?.fullName || 'Unknown Customer'}
                  </Link>
                </TableCell>
                <TableCell>{invoice.visitDate}</TableCell>
                <TableCell className="font-semibold">${invoice.grandTotal.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={
                    invoice.status === 'Paid' ? 'text-emerald-700 border-emerald-200 bg-emerald-50' :
                    invoice.status === 'Draft' ? 'text-slate-700 border-slate-200 bg-slate-50' :
                    'text-amber-700 border-amber-200 bg-amber-50'
                  }>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" title="Print Invoice">
                      <Printer className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {enrichedInvoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No invoices found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

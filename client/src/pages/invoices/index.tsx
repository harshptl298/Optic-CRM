import { useState } from "react";
import { Plus, Search, Filter, Printer, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";
import { downloadInvoicesCsv, printInvoice } from "@/lib/export-utils";
import { getInvoiceBalance, getInvoicePaidTotal } from "@/lib/mock-data";

export default function InvoicesList() {
  const [search, setSearch] = useState("");
  const [outstandingOnly, setOutstandingOnly] = useState(false);
  const { toast } = useToast();
  const { invoices, customers } = useAppState();

  const enrichedInvoices = invoices
    .map((invoice) => ({
      ...invoice,
      customer: customers.find((customer) => customer.id === invoice.customerId),
    }))
    .filter((invoice) => {
      const value = search.toLowerCase();
      const matchesSearch =
        invoice.invoiceNumber.toLowerCase().includes(value) ||
        invoice.customer?.fullName.toLowerCase().includes(value);
      const matchesOutstanding = !outstandingOnly || getInvoiceBalance(invoice) > 0;
      return matchesSearch && matchesOutstanding;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-1">Manage billing, payments, and detailed visit invoices.</p>
        </div>
        <Button asChild data-testid="btn-create-invoice">
          <Link href="/invoices/new">
            <Plus className="mr-2 h-4 w-4" /> Create Invoice
          </Link>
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
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
              onClick={() => setOutstandingOnly((current) => !current)}
              data-testid="button-filter-invoices"
            >
              <Filter className="mr-2 h-4 w-4" /> {outstandingOnly ? "Outstanding only" : "All invoices"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
              title="Export to CSV"
              onClick={() => downloadInvoicesCsv(enrichedInvoices, customers)}
              data-testid="button-export-invoices"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Visit date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Balance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enrichedInvoices.map((invoice) => (
              <TableRow key={invoice.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                <TableCell>
                  <Link href={`/customers/${invoice.customerId}`} className="text-primary hover:underline" data-testid={`link-invoice-customer-${invoice.id}`}>
                    {invoice.customer?.fullName || "Unknown Customer"}
                  </Link>
                </TableCell>
                <TableCell>{invoice.visitDate}</TableCell>
                <TableCell className="font-semibold">${invoice.grandTotal.toFixed(2)}</TableCell>
                <TableCell>${getInvoiceBalance(invoice).toFixed(2)}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      invoice.status === "Paid"
                        ? "text-emerald-700 border-emerald-200 bg-emerald-50"
                        : invoice.status === "Draft"
                          ? "text-slate-700 border-slate-200 bg-slate-50"
                          : "text-amber-700 border-amber-200 bg-amber-50"
                    }
                  >
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Print Invoice"
                      onClick={() => {
                        if (invoice.customer) {
                          printInvoice(invoice, invoice.customer);
                        } else {
                          toast({ title: "Unable to print", description: "Customer details are missing for this invoice." });
                        }
                      }}
                      data-testid={`button-print-invoice-${invoice.id}`}
                    >
                      <Printer className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button asChild variant="ghost" size="sm" data-testid={`button-view-invoice-${invoice.id}`}>
                      <Link href={`/invoices/${invoice.id}`}>View</Link>
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Paid ${getInvoicePaidTotal(invoice).toFixed(2)}</div>
                </TableCell>
              </TableRow>
            ))}
            {enrichedInvoices.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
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

import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar, CreditCard, Download, FileText, Paperclip, Printer, Receipt, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";
import { downloadInvoiceDocument, printInvoice } from "@/lib/export-utils";
import { formatCustomerAddress, getInvoiceBalance, getInvoicePaidTotal } from "@/lib/mock-data";

export default function InvoiceDetail() {
  const params = useParams();
  const { toast } = useToast();
  const { invoices, customers } = useAppState();
  const invoice = invoices.find((item) => item.id === params.id);
  const customer = customers.find((item) => item.id === invoice?.customerId);

  if (!invoice || !customer) {
    return (
      <div className="space-y-6">
        <Link href="/invoices" className="hover:text-primary transition-colors flex items-center text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to invoices
        </Link>
        <Card>
          <CardContent className="py-10 text-center">
            <h2 className="text-xl font-semibold">Invoice not found</h2>
            <p className="text-muted-foreground mt-2">The invoice you tried to open does not exist in this mockup.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const paidTotal = getInvoicePaidTotal(invoice);
  const balanceDue = getInvoiceBalance(invoice);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <Link href="/invoices" className="hover:text-primary transition-colors flex items-center text-sm text-muted-foreground" data-testid="link-back-invoices">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to invoices
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl font-bold tracking-tight">{invoice.invoiceNumber}</h1>
            <Badge
              variant="outline"
              className={
                invoice.status === "Paid"
                  ? "text-emerald-700 border-emerald-200 bg-emerald-50"
                  : invoice.status === "Partially Paid"
                    ? "text-amber-700 border-amber-200 bg-amber-50"
                    : invoice.status === "Cancelled"
                      ? "text-rose-700 border-rose-200 bg-rose-50"
                      : "text-slate-700 border-slate-200 bg-slate-50"
              }
            >
              {invoice.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">Complete invoice detail with items, payments, attachment records, and visit notes.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => printInvoice(invoice, customer)} data-testid="button-print-invoice-detail">
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              downloadInvoiceDocument(invoice, customer);
              toast({ title: "Invoice exported", description: `${invoice.invoiceNumber} was downloaded as a printable document.` });
            }}
            data-testid="button-export-invoice-detail"
          >
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card className="lg:col-span-3 shadow-sm">
          <CardHeader className="border-b bg-muted/20">
            <div className="flex justify-between gap-4 flex-wrap">
              <div>
                <CardTitle>Billing summary</CardTitle>
                <CardDescription>Visit date {invoice.visitDate} · Due {invoice.dueDate || "Not set"}</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Grand total</div>
                <div className="text-3xl font-bold">${invoice.grandTotal.toFixed(2)}</div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Subtotal</div>
                <div className="mt-2 text-xl font-semibold">${invoice.subtotal.toFixed(2)}</div>
              </div>
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Discount</div>
                <div className="mt-2 text-xl font-semibold">${invoice.discountTotal.toFixed(2)}</div>
              </div>
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Paid</div>
                <div className="mt-2 text-xl font-semibold text-emerald-700">${paidTotal.toFixed(2)}</div>
              </div>
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Balance due</div>
                <div className="mt-2 text-xl font-semibold text-amber-700">${balanceDue.toFixed(2)}</div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Receipt className="h-4 w-4 text-primary" />
                <h2 className="text-lg font-semibold">Line items</h2>
              </div>
              <div className="rounded-xl border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Brand / model</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Discount</TableHead>
                      <TableHead>Tax</TableHead>
                      <TableHead className="text-right">Line total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoice.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.type}</TableCell>
                        <TableCell>{item.brandModel || "—"}</TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>${item.unitPrice.toFixed(2)}</TableCell>
                        <TableCell>${item.discount.toFixed(2)}</TableCell>
                        <TableCell>${item.tax.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-medium">${item.lineTotal.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="shadow-none">
                <CardHeader>
                  <CardTitle className="text-base">Payments</CardTitle>
                  <CardDescription>Multiple and partial payments are tracked here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {invoice.payments.length === 0 ? (
                    <div className="rounded-xl border bg-muted/20 px-4 py-3 text-sm text-muted-foreground">No payments recorded yet.</div>
                  ) : (
                    invoice.payments.map((payment) => (
                      <div key={payment.id} className="rounded-xl border bg-muted/20 px-4 py-3">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <div className="font-medium capitalize">{payment.paymentMethod}</div>
                            <div className="text-sm text-muted-foreground">{payment.paymentDate} · {payment.paymentReference || "No reference"}</div>
                          </div>
                          <div className="font-semibold">${payment.amountPaid.toFixed(2)}</div>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-none">
                <CardHeader>
                  <CardTitle className="text-base">Visit notes</CardTitle>
                  <CardDescription>Recorded operational details for the order.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-muted-foreground">Frames quantity</div>
                      <div className="font-medium mt-1">{invoice.framesQuantity ?? 0}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Glasses quantity</div>
                      <div className="font-medium mt-1">{invoice.glassesQuantity ?? 0}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Lens details</div>
                    <div className="font-medium mt-1">{invoice.lensDetails || "No lens details recorded"}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Notes</div>
                    <div className="font-medium mt-1 leading-6">{invoice.notes || "No notes recorded"}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <User className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <Link href={`/customers/${customer.id}`} className="font-medium text-primary hover:underline" data-testid="link-invoice-customer-detail">
                    {customer.fullName}
                  </Link>
                  <div className="text-muted-foreground mt-1">{customer.id}</div>
                </div>
              </div>
              <div>{customer.primaryPhone}</div>
              <div>{customer.email}</div>
              <div className="text-muted-foreground leading-6">{formatCustomerAddress(customer)}</div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Audit and files</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">Created {invoice.createdAt}</div>
                  <div className="text-muted-foreground">By {invoice.createdBy}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">Staff member</div>
                  <div className="text-muted-foreground">{invoice.staffMember}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileText className="h-4 w-4 text-primary mt-0.5" />
                <div>
                  <div className="font-medium">Last updated</div>
                  <div className="text-muted-foreground">{invoice.updatedAt} by {invoice.updatedBy}</div>
                </div>
              </div>
              <div>
                <div className="font-medium flex items-center gap-2 mb-2">
                  <Paperclip className="h-4 w-4 text-primary" />
                  Attachments
                </div>
                <div className="space-y-2">
                  {invoice.attachments.length === 0 ? (
                    <div className="rounded-lg border bg-muted/20 px-3 py-2 text-muted-foreground">No attachments added</div>
                  ) : (
                    invoice.attachments.map((attachment) => (
                      <div key={attachment} className="rounded-lg border bg-muted/20 px-3 py-2 text-muted-foreground">
                        {attachment}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

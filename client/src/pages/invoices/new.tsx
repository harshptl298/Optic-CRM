import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Plus, ReceiptText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";
import type { Customer } from "@/lib/mock-data";

type DraftItem = {
  type: "Frames" | "Lenses" | "Glasses" | "Contact lenses" | "Accessories" | "Service";
  brandModel: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
};

type DraftPayment = {
  amountPaid: number;
  paymentMethod: "cash" | "card" | "upi" | "bank" | "other";
  paymentReference: string;
  paymentDate: string;
};

const emptyItem: DraftItem = {
  type: "Frames",
  brandModel: "",
  description: "",
  quantity: 1,
  unitPrice: 0,
  discount: 0,
  tax: 0,
};

const emptyPayment: DraftPayment = {
  amountPaid: 0,
  paymentMethod: "cash",
  paymentReference: "",
  paymentDate: new Date().toISOString().slice(0, 10),
};

export default function InvoiceCreate() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { customers, addInvoice } = useAppState();
  const preselectedCustomer = customers.find((customer) => customer.id === params.id);
  const [selectedCustomerId, setSelectedCustomerId] = useState(preselectedCustomer?.id || customers[0]?.id || "");
  const [items, setItems] = useState<DraftItem[]>([{ ...emptyItem }]);
  const [payments, setPayments] = useState<DraftPayment[]>([{ ...emptyPayment }]);

  const selectedCustomer = customers.find((customer) => customer.id === selectedCustomerId) as Customer | undefined;

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const discountTotal = items.reduce((sum, item) => sum + item.discount, 0);
    const taxTotal = items.reduce((sum, item) => sum + item.tax, 0);
    const grandTotal = subtotal - discountTotal + taxTotal;
    const paid = payments.reduce((sum, payment) => sum + payment.amountPaid, 0);
    const balance = Math.max(grandTotal - paid, 0);
    return { subtotal, discountTotal, taxTotal, grandTotal, paid, balance };
  }, [items, payments]);

  const updateItem = (index: number, key: keyof DraftItem, value: string | number) => {
    setItems((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item));
  };

  const updatePayment = (index: number, key: keyof DraftPayment, value: string | number) => {
    setPayments((current) => current.map((payment, paymentIndex) => paymentIndex === index ? { ...payment, [key]: value } : payment));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const invoice = addInvoice({
      customerId: selectedCustomerId,
      visitDate: String(formData.get("visitDate") || ""),
      dueDate: String(formData.get("dueDate") || ""),
      items,
      payments,
      framesQuantity: Number(formData.get("framesQuantity") || 0),
      glassesQuantity: Number(formData.get("glassesQuantity") || 0),
      lensDetails: String(formData.get("lensDetails") || ""),
      notes: String(formData.get("notes") || ""),
      staffMember: String(formData.get("staffMember") || "Admin User"),
      attachments: String(formData.get("attachments") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    });

    toast({
      title: "Invoice created",
      description: `Invoice ${invoice.invoiceNumber} was created for ${selectedCustomer?.fullName || "the selected customer"}.`,
    });

    setLocation(`/invoices/${invoice.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={preselectedCustomer ? `/customers/${preselectedCustomer.id}` : "/invoices"} className="hover:text-primary transition-colors flex items-center" data-testid="link-back-from-invoice-create">
          <ArrowLeft className="h-4 w-4 mr-1" />
          {preselectedCustomer ? "Back to customer" : "Back to invoices"}
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create invoice</h1>
        <p className="text-muted-foreground mt-1">Build a complete visit invoice with line items, payments, and lens notes.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Invoice details</CardTitle>
            <CardDescription>Select the customer and visit information.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label>Customer</Label>
              <Select value={selectedCustomerId} onValueChange={setSelectedCustomerId}>
                <SelectTrigger data-testid="select-invoice-customer">
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((customer) => (
                    <SelectItem key={customer.id} value={customer.id}>{customer.fullName} · {customer.id}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="visitDate">Visit date</Label>
              <Input id="visitDate" name="visitDate" type="date" required data-testid="input-invoice-visit-date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due date</Label>
              <Input id="dueDate" name="dueDate" type="date" data-testid="input-invoice-due-date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffMember">Staff member</Label>
              <Input id="staffMember" name="staffMember" defaultValue="Admin User" required data-testid="input-invoice-staff-member" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="attachments">Attachments</Label>
              <Input id="attachments" name="attachments" placeholder="scan.pdf, frame-photo.jpg" data-testid="input-invoice-attachments" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle>Line items</CardTitle>
                <CardDescription>Add frames, lenses, services, or accessories.</CardDescription>
              </div>
              <Button type="button" variant="outline" onClick={() => setItems((current) => [...current, { ...emptyItem }])} data-testid="button-add-line-item">
                <Plus className="mr-2 h-4 w-4" /> Add item
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.map((item, index) => (
              <div key={`item-${index}`} className="rounded-xl border p-4 space-y-4">
                <div className="flex justify-between items-center gap-3">
                  <h3 className="font-medium">Item {index + 1}</h3>
                  {items.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => setItems((current) => current.filter((_, itemIndex) => itemIndex !== index))} data-testid={`button-remove-line-item-${index}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select value={item.type} onValueChange={(value) => updateItem(index, "type", value as DraftItem["type"])}>
                      <SelectTrigger data-testid={`select-line-item-type-${index}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Frames">Frames</SelectItem>
                        <SelectItem value="Lenses">Lenses</SelectItem>
                        <SelectItem value="Glasses">Glasses</SelectItem>
                        <SelectItem value="Contact lenses">Contact lenses</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                        <SelectItem value="Service">Service</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Brand / model</Label>
                    <Input value={item.brandModel} onChange={(event) => updateItem(index, "brandModel", event.target.value)} data-testid={`input-line-item-brand-${index}`} />
                  </div>
                  <div className="space-y-2 xl:col-span-2">
                    <Label>Description</Label>
                    <Input value={item.description} onChange={(event) => updateItem(index, "description", event.target.value)} data-testid={`input-line-item-description-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input type="number" min="1" value={item.quantity} onChange={(event) => updateItem(index, "quantity", Number(event.target.value))} data-testid={`input-line-item-quantity-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Unit price</Label>
                    <Input type="number" min="0" step="0.01" value={item.unitPrice} onChange={(event) => updateItem(index, "unitPrice", Number(event.target.value))} data-testid={`input-line-item-unit-price-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Discount</Label>
                    <Input type="number" min="0" step="0.01" value={item.discount} onChange={(event) => updateItem(index, "discount", Number(event.target.value))} data-testid={`input-line-item-discount-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tax</Label>
                    <Input type="number" min="0" step="0.01" value={item.tax} onChange={(event) => updateItem(index, "tax", Number(event.target.value))} data-testid={`input-line-item-tax-${index}`} />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle>Payments</CardTitle>
                <CardDescription>Record full or partial payments made during the visit.</CardDescription>
              </div>
              <Button type="button" variant="outline" onClick={() => setPayments((current) => [...current, { ...emptyPayment }])} data-testid="button-add-payment">
                <Plus className="mr-2 h-4 w-4" /> Add payment
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {payments.map((payment, index) => (
              <div key={`payment-${index}`} className="rounded-xl border p-4 space-y-4">
                <div className="flex justify-between items-center gap-3">
                  <h3 className="font-medium">Payment {index + 1}</h3>
                  {payments.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => setPayments((current) => current.filter((_, paymentIndex) => paymentIndex !== index))} data-testid={`button-remove-payment-${index}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <div className="space-y-2">
                    <Label>Amount paid</Label>
                    <Input type="number" min="0" step="0.01" value={payment.amountPaid} onChange={(event) => updatePayment(index, "amountPaid", Number(event.target.value))} data-testid={`input-payment-amount-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Method</Label>
                    <Select value={payment.paymentMethod} onValueChange={(value) => updatePayment(index, "paymentMethod", value as DraftPayment["paymentMethod"])}>
                      <SelectTrigger data-testid={`select-payment-method-${index}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Card</SelectItem>
                        <SelectItem value="upi">UPI</SelectItem>
                        <SelectItem value="bank">Bank</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Reference</Label>
                    <Input value={payment.paymentReference} onChange={(event) => updatePayment(index, "paymentReference", event.target.value)} data-testid={`input-payment-reference-${index}`} />
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" value={payment.paymentDate} onChange={(event) => updatePayment(index, "paymentDate", event.target.value)} data-testid={`input-payment-date-${index}`} />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Visit extras</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="framesQuantity">Frames quantity</Label>
              <Input id="framesQuantity" name="framesQuantity" type="number" min="0" defaultValue="0" data-testid="input-invoice-frames-quantity" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="glassesQuantity">Glasses quantity</Label>
              <Input id="glassesQuantity" name="glassesQuantity" type="number" min="0" defaultValue="0" data-testid="input-invoice-glasses-quantity" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="lensDetails">Lens details</Label>
              <Input id="lensDetails" name="lensDetails" data-testid="input-invoice-lens-details" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" data-testid="textarea-invoice-notes" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Totals</CardTitle>
            <CardDescription>Inline totals update as you edit the invoice.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5 text-sm">
            <div className="rounded-xl border bg-muted/20 p-4"><div className="text-muted-foreground">Subtotal</div><div className="mt-2 text-xl font-semibold">${totals.subtotal.toFixed(2)}</div></div>
            <div className="rounded-xl border bg-muted/20 p-4"><div className="text-muted-foreground">Discount</div><div className="mt-2 text-xl font-semibold">${totals.discountTotal.toFixed(2)}</div></div>
            <div className="rounded-xl border bg-muted/20 p-4"><div className="text-muted-foreground">Tax</div><div className="mt-2 text-xl font-semibold">${totals.taxTotal.toFixed(2)}</div></div>
            <div className="rounded-xl border bg-muted/20 p-4"><div className="text-muted-foreground">Paid</div><div className="mt-2 text-xl font-semibold text-emerald-700">${totals.paid.toFixed(2)}</div></div>
            <div className="rounded-xl border bg-muted/20 p-4"><div className="text-muted-foreground">Balance</div><div className="mt-2 text-xl font-semibold text-amber-700">${totals.balance.toFixed(2)}</div></div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button asChild variant="outline" data-testid="button-cancel-invoice-create">
            <Link href={preselectedCustomer ? `/customers/${preselectedCustomer.id}` : "/invoices"}>Cancel</Link>
          </Button>
          <Button type="submit" disabled={!selectedCustomerId} data-testid="button-save-invoice">
            <ReceiptText className="mr-2 h-4 w-4" />
            Save Invoice
          </Button>
        </div>
      </form>
    </div>
  );
}

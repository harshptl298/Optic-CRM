import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, Edit, FilePlus, Calendar, Mail, Phone, MapPin, Glasses, MessageSquare, UserCircle, Receipt, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";
import { formatCustomerAddress, getInvoiceBalance, getInvoicePaidTotal } from "@/lib/mock-data";

function getAge(dob: string) {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

export default function CustomerDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const id = params.id as string;
  const { customers, prescriptions, invoices, deleteCustomer } = useAppState();

  const customer = customers.find((item) => item.id === id);
  const customerPrescriptions = prescriptions.filter((item) => item.customerId === id);
  const customerInvoices = invoices.filter((item) => item.customerId === id);

  if (!customer) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Customer not found</h2>
        <Button asChild variant="outline">
          <Link href="/customers">Back to Customers</Link>
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    const confirmed = window.confirm(`Delete ${customer.fullName} and all related prescriptions and invoices?`);
    if (!confirmed) {
      return;
    }

    deleteCustomer(customer.id);
    toast({
      title: "Customer deleted",
      description: `${customer.fullName} and related records were removed from the prototype.`,
    });
    setLocation("/customers");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/customers" className="hover:text-primary transition-colors flex items-center" data-testid="link-back-customer-list">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to list
        </Link>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xl font-bold">
            {customer.fullName.split(" ").map((name) => name[0]).join("")}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3 flex-wrap">
              {customer.fullName}
              <Badge variant={customer.status === "Active" ? "default" : "secondary"} className={customer.status === "Active" ? "bg-emerald-100 text-emerald-800 border-emerald-200" : ""}>
                {customer.status}
              </Badge>
            </h1>
            <p className="text-muted-foreground mt-1">ID: {customer.id} · {getAge(customer.dob)} years old</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" data-testid="btn-edit-customer">
            <Link href={`/customers/${customer.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Link>
          </Button>
          <Button asChild variant="outline" data-testid="btn-new-rx">
            <Link href={`/customers/${customer.id}/prescriptions/new`}>
              <FilePlus className="mr-2 h-4 w-4" /> New Rx
            </Link>
          </Button>
          <Button asChild data-testid="btn-new-invoice-customer-detail">
            <Link href={`/customers/${customer.id}/invoices/new`}>
              <Receipt className="mr-2 h-4 w-4" /> Create Invoice
            </Link>
          </Button>
          <Button variant="ghost" className="text-destructive hover:text-destructive" onClick={handleDelete} data-testid="btn-delete-customer">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full mt-8">
        <TabsList className="grid w-full grid-cols-3 max-w-[420px]">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="grid gap-6 xl:grid-cols-2">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Contact information</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Primary phone</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.primaryPhone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Secondary phone</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.secondaryPhone || "Not recorded"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Preferred contact</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.preferredContactMethod}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Address</p>
                    <p className="text-sm text-muted-foreground mt-1">{formatCustomerAddress(customer)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Profile details</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Date of birth</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.dob}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UserCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Gender</p>
                    <p className="text-sm text-muted-foreground mt-1">{customer.gender || "Not specified"}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">Emergency contact</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.emergencyContact || "Not recorded"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Marketing consent</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.marketingConsent ? "Granted" : "Not granted"}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm font-medium">Internal notes</p>
                  <p className="text-sm text-muted-foreground mt-1 leading-6">{customer.internalNotes || "No internal notes recorded."}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.createdAt}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Updated</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.updatedAt}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {customerPrescriptions.length === 0 ? (
            <Card className="border-dashed shadow-none">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Glasses className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No prescriptions found</h3>
                <p className="text-muted-foreground mb-4 text-center max-w-sm">There are no prescriptions on file for this patient yet.</p>
                <Button asChild variant="outline" data-testid="button-add-first-rx">
                  <Link href={`/customers/${customer.id}/prescriptions/new`}><FilePlus className="mr-2 h-4 w-4" /> Add first Rx</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            customerPrescriptions.map((rx) => (
              <Card key={rx.id} className="shadow-sm border-primary/20 overflow-hidden relative">
                {rx.isCurrent && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 font-medium rounded-bl-lg">
                    Current Rx
                  </div>
                )}
                <CardHeader className="pb-4 border-b bg-muted/20">
                  <div>
                    <CardTitle className="text-lg">Prescription: {rx.date}</CardTitle>
                    <CardDescription>{rx.doctor} · {rx.clinic} · PD: {rx.pd}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-sm border-b pb-2">Right Eye (OD)</h4>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div><span className="text-muted-foreground text-xs block mb-1">SPH</span><span className="font-medium">{rx.od.sph || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">CYL</span><span className="font-medium">{rx.od.cyl || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">AXIS</span><span className="font-medium">{rx.od.axis || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">ADD</span><span className="font-medium">{rx.od.add || "-"}</span></div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-sm border-b pb-2">Left Eye (OS)</h4>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div><span className="text-muted-foreground text-xs block mb-1">SPH</span><span className="font-medium">{rx.os.sph || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">CYL</span><span className="font-medium">{rx.os.cyl || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">AXIS</span><span className="font-medium">{rx.os.axis || "-"}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">ADD</span><span className="font-medium">{rx.os.add || "-"}</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 text-sm">
                    <div>
                      <span className="font-semibold">Lens recommendation:</span>
                      <span className="text-muted-foreground ml-2">{rx.lensTypeRecommendation || "Not set"}</span>
                    </div>
                    <div>
                      <span className="font-semibold">Expiry:</span>
                      <span className="text-muted-foreground ml-2">{rx.expiryDate}</span>
                    </div>
                    <div>
                      <span className="font-semibold">Distance:</span>
                      <span className="text-muted-foreground ml-2">{rx.distanceNotes || "—"}</span>
                    </div>
                    <div>
                      <span className="font-semibold">Intermediate:</span>
                      <span className="text-muted-foreground ml-2">{rx.intermediateNotes || "—"}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="font-semibold">Near / notes:</span>
                      <span className="text-muted-foreground ml-2">{rx.nearNotes || rx.notes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="invoices" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {customerInvoices.length === 0 ? (
            <Card className="border-dashed shadow-none">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FilePlus className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No invoices</h3>
                <p className="text-muted-foreground mb-4 text-center max-w-sm">Create an invoice to bill this customer.</p>
                <Button asChild variant="outline" data-testid="button-create-first-invoice">
                  <Link href={`/customers/${customer.id}/invoices/new`}>Create Invoice</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {customerInvoices.map((invoice) => (
                <Link key={invoice.id} href={`/invoices/${invoice.id}`} className="block" data-testid={`link-customer-invoice-${invoice.id}`}>
                  <Card className="shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer">
                    <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className="font-semibold">{invoice.invoiceNumber}</span>
                          <Badge variant="outline" className={
                            invoice.status === "Paid"
                              ? "text-emerald-600 border-emerald-200 bg-emerald-50"
                              : invoice.status === "Draft"
                                ? "text-slate-600 border-slate-200 bg-slate-50"
                                : "text-amber-600 border-amber-200 bg-amber-50"
                          }>
                            {invoice.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Visit date: {invoice.visitDate}</p>
                        <p className="text-sm text-muted-foreground mt-1">Paid ${getInvoicePaidTotal(invoice).toFixed(2)} · Balance ${getInvoiceBalance(invoice).toFixed(2)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">${invoice.grandTotal.toFixed(2)}</p>
                        <p className="text-xs text-primary mt-1 inline-flex items-center gap-1">
                          <Receipt className="h-3.5 w-3.5" />
                          View invoice details
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

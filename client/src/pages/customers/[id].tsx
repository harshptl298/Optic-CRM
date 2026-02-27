import { useParams, Link } from "wouter";
import { ArrowLeft, Edit, FilePlus, Calendar, Mail, Phone, MapPin, Glasses } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_CUSTOMERS, MOCK_PRESCRIPTIONS, MOCK_INVOICES } from "@/lib/mock-data";

export default function CustomerDetail() {
  const params = useParams();
  const id = params.id as string;
  
  const customer = MOCK_CUSTOMERS.find(c => c.id === id);
  const prescriptions = MOCK_PRESCRIPTIONS.filter(p => p.customerId === id);
  const invoices = MOCK_INVOICES.filter(i => i.customerId === id);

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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/customers" className="hover:text-primary transition-colors flex items-center">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to list
        </Link>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xl font-bold">
            {customer.fullName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              {customer.fullName}
              <Badge variant={customer.status === 'Active' ? 'default' : 'secondary'} className={customer.status === 'Active' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : ''}>
                {customer.status}
              </Badge>
            </h1>
            <p className="text-muted-foreground mt-1">ID: {customer.id} • Registered patient</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="btn-edit-customer">
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
          <Button data-testid="btn-new-rx">
            <FilePlus className="mr-2 h-4 w-4" /> New Rx
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" className="w-full mt-8">
        <TabsList className="grid w-full grid-cols-3 max-w-[400px]">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>
        
        <TabsContent value="details" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Email Address</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Phone Number</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Physical Address</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Date of Birth</p>
                  <p className="text-sm text-muted-foreground mt-1">{customer.dob}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {prescriptions.length === 0 ? (
            <Card className="border-dashed shadow-none">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Glasses className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No Prescriptions Found</h3>
                <p className="text-muted-foreground mb-4 text-center max-w-sm">There are no prescriptions on file for this patient.</p>
                <Button variant="outline"><FilePlus className="mr-2 h-4 w-4" /> Add First Rx</Button>
              </CardContent>
            </Card>
          ) : (
            prescriptions.map((rx) => (
              <Card key={rx.id} className="shadow-sm border-primary/20 overflow-hidden relative">
                {rx.isCurrent && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 font-medium rounded-bl-lg">
                    Current Rx
                  </div>
                )}
                <CardHeader className="pb-4 border-b bg-muted/20">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Prescription: {rx.date}</CardTitle>
                      <CardDescription>Prescribed by {rx.doctor} • PD: {rx.pd}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-sm border-b pb-2">Right Eye (OD)</h4>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div><span className="text-muted-foreground text-xs block mb-1">SPH</span><span className="font-medium">{rx.od.sph || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">CYL</span><span className="font-medium">{rx.od.cyl || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">AXIS</span><span className="font-medium">{rx.od.axis || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">ADD</span><span className="font-medium">{rx.od.add || '-'}</span></div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-sm border-b pb-2">Left Eye (OS)</h4>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div><span className="text-muted-foreground text-xs block mb-1">SPH</span><span className="font-medium">{rx.os.sph || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">CYL</span><span className="font-medium">{rx.os.cyl || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">AXIS</span><span className="font-medium">{rx.os.axis || '-'}</span></div>
                        <div><span className="text-muted-foreground text-xs block mb-1">ADD</span><span className="font-medium">{rx.os.add || '-'}</span></div>
                      </div>
                    </div>
                  </div>
                  {rx.notes && (
                    <div className="mt-6 pt-4 border-t text-sm">
                      <span className="font-semibold">Notes:</span> <span className="text-muted-foreground">{rx.notes}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="invoices" className="mt-6 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
           {invoices.length === 0 ? (
            <Card className="border-dashed shadow-none">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FilePlus className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No Invoices</h3>
                <p className="text-muted-foreground mb-4 text-center max-w-sm">Create an invoice to bill this customer.</p>
                <Button variant="outline">Create Invoice</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {invoices.map((inv) => (
                <Card key={inv.id} className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-semibold">{inv.invoiceNumber}</span>
                        <Badge variant="outline" className={
                          inv.status === 'Paid' ? 'text-emerald-600 border-emerald-200 bg-emerald-50' :
                          inv.status === 'Draft' ? 'text-slate-600 border-slate-200 bg-slate-50' :
                          'text-amber-600 border-amber-200 bg-amber-50'
                        }>{inv.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Date: {inv.visitDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">${inv.grandTotal.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground mt-1">{inv.items.length} items</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, UserPlus, ClipboardPlus, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";
import type { Customer } from "@/lib/mock-data";

type CustomerFormProps = {
  mode: "create" | "edit";
  customer?: Customer;
};

export default function CustomerForm({ mode, customer }: CustomerFormProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { addCustomer, updateCustomer } = useAppState();
  const [gender, setGender] = useState(customer?.gender || "Prefer not to say");
  const [preferredContactMethod, setPreferredContactMethod] = useState<Customer["preferredContactMethod"]>(customer?.preferredContactMethod || "Phone");
  const [marketingConsent, setMarketingConsent] = useState(customer?.marketingConsent ?? true);

  const title = mode === "create" ? "Add customer" : "Edit customer";
  const description = mode === "create"
    ? "Create a full patient record with contact and communication preferences."
    : "Update this patient record, including communication and contact details.";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const action = submitter?.dataset.action || "save";

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      primaryPhone: String(formData.get("primaryPhone") || ""),
      secondaryPhone: String(formData.get("secondaryPhone") || ""),
      email: String(formData.get("email") || ""),
      dob: String(formData.get("dob") || ""),
      gender: gender === "Prefer not to say" ? undefined : gender,
      street: String(formData.get("street") || ""),
      city: String(formData.get("city") || ""),
      state: String(formData.get("state") || ""),
      postcode: String(formData.get("postcode") || ""),
      country: String(formData.get("country") || ""),
      emergencyContact: String(formData.get("emergencyContact") || ""),
      preferredContactMethod,
      marketingConsent,
      internalNotes: String(formData.get("internalNotes") || ""),
    };

    const savedCustomer = mode === "create"
      ? addCustomer(payload)
      : updateCustomer(customer!.id, payload);

    if (!savedCustomer) {
      toast({
        title: "Unable to save customer",
        description: "The selected customer record could not be updated.",
      });
      return;
    }

    toast({
      title: mode === "create" ? "Customer added" : "Customer updated",
      description: `${savedCustomer.fullName} is ready for prescriptions and invoicing.`,
    });

    if (action === "save-add-rx") {
      setLocation(`/customers/${savedCustomer.id}/prescriptions/new`);
      return;
    }

    if (action === "save-add-invoice") {
      setLocation(`/customers/${savedCustomer.id}/invoices/new`);
      return;
    }

    setLocation(`/customers/${savedCustomer.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={customer ? `/customers/${customer.id}` : "/customers"} className="hover:text-primary transition-colors flex items-center" data-testid="link-back-customers">
          <ArrowLeft className="h-4 w-4 mr-1" />
          {customer ? "Back to customer" : "Back to customers"}
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground mt-1">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Basic details</CardTitle>
            <CardDescription>Save the main profile information used across visits, prescriptions, and invoices.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" name="fullName" defaultValue={customer?.fullName} required data-testid="input-customer-full-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primaryPhone">Primary phone</Label>
              <Input id="primaryPhone" name="primaryPhone" defaultValue={customer?.primaryPhone} required data-testid="input-customer-primary-phone" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="secondaryPhone">Secondary phone</Label>
              <Input id="secondaryPhone" name="secondaryPhone" defaultValue={customer?.secondaryPhone} data-testid="input-customer-secondary-phone" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" defaultValue={customer?.email} required data-testid="input-customer-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of birth</Label>
              <Input id="dob" name="dob" type="date" defaultValue={customer?.dob} required data-testid="input-customer-dob" />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger data-testid="select-customer-gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Non-binary">Non-binary</SelectItem>
                  <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Preferred contact method</Label>
              <Select value={preferredContactMethod} onValueChange={(value) => setPreferredContactMethod(value as Customer["preferredContactMethod"])}>
                <SelectTrigger data-testid="select-customer-contact-method">
                  <SelectValue placeholder="Choose contact method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Phone">Phone</SelectItem>
                  <SelectItem value="Email">Email</SelectItem>
                  <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  <SelectItem value="SMS">SMS</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Address and notes</CardTitle>
            <CardDescription>Keep complete patient contact information for reminders and delivery.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="street">Street address</Label>
              <Input id="street" name="street" defaultValue={customer?.address.street} required data-testid="input-customer-street" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={customer?.address.city} required data-testid="input-customer-city" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input id="state" name="state" defaultValue={customer?.address.state} required data-testid="input-customer-state" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postcode">Postcode</Label>
              <Input id="postcode" name="postcode" defaultValue={customer?.address.postcode} required data-testid="input-customer-postcode" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input id="country" name="country" defaultValue={customer?.address.country} required data-testid="input-customer-country" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="emergencyContact">Emergency contact</Label>
              <Input id="emergencyContact" name="emergencyContact" defaultValue={customer?.emergencyContact} placeholder="Name · phone" data-testid="input-customer-emergency-contact" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="internalNotes">Internal notes</Label>
              <Textarea id="internalNotes" name="internalNotes" defaultValue={customer?.internalNotes} placeholder="Chair-side notes, special fitting reminders, delivery preferences" data-testid="textarea-customer-notes" />
            </div>
            <label className="md:col-span-2 flex items-center gap-3 rounded-xl border bg-muted/30 px-4 py-3" data-testid="toggle-customer-marketing-consent">
              <input
                type="checkbox"
                checked={marketingConsent}
                onChange={(event) => setMarketingConsent(event.target.checked)}
                className="h-4 w-4 accent-[hsl(var(--primary))]"
              />
              <div>
                <div className="font-medium text-sm">Marketing consent</div>
                <div className="text-xs text-muted-foreground">Allow promotional reminders, offers, and follow-up campaigns.</div>
              </div>
            </label>
          </CardContent>
        </Card>

        <div className="flex flex-col-reverse lg:flex-row justify-between gap-3">
          <Button asChild variant="outline" data-testid="button-cancel-customer">
            <Link href={customer ? `/customers/${customer.id}` : "/customers"}>Cancel</Link>
          </Button>
          <div className="flex flex-col sm:flex-row gap-3">
            {mode === "create" && (
              <>
                <Button type="submit" variant="outline" data-action="save-add-rx" data-testid="button-save-add-prescription">
                  <ClipboardPlus className="mr-2 h-4 w-4" />
                  Save + Add Prescription
                </Button>
                <Button type="submit" variant="outline" data-action="save-add-invoice" data-testid="button-save-add-invoice">
                  <ReceiptText className="mr-2 h-4 w-4" />
                  Save + Add Invoice
                </Button>
              </>
            )}
            <Button type="submit" data-action="save" data-testid="button-save-customer">
              <UserPlus className="mr-2 h-4 w-4" />
              {mode === "create" ? "Save Customer" : "Save Changes"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

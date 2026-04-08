import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

type ClinicSettings = {
  clinicName: string;
  contactEmail: string;
  address: string;
};

type BillingSettings = {
  currency: string;
  taxRate: string;
  prefix: string;
  autoReminders: boolean;
};

const defaultClinicSettings: ClinicSettings = {
  clinicName: "OptiFlow Vision Care",
  contactEmail: "hello@optiflow.com",
  address: "123 Clear Vision Ave, Eye City, NY",
};

const defaultBillingSettings: BillingSettings = {
  currency: "usd",
  taxRate: "8.5",
  prefix: "INV-",
  autoReminders: true,
};

export default function Settings() {
  const { toast } = useToast();
  const [clinicSettings, setClinicSettings] = useState<ClinicSettings>(defaultClinicSettings);
  const [billingSettings, setBillingSettings] = useState<BillingSettings>(defaultBillingSettings);

  useEffect(() => {
    const storedClinic = localStorage.getItem("optiflow-clinic-settings");
    const storedBilling = localStorage.getItem("optiflow-billing-settings");

    if (storedClinic) {
      setClinicSettings(JSON.parse(storedClinic));
    }

    if (storedBilling) {
      setBillingSettings(JSON.parse(storedBilling));
    }
  }, []);

  const handleSaveClinic = () => {
    localStorage.setItem("optiflow-clinic-settings", JSON.stringify(clinicSettings));
    toast({
      title: "Clinic settings saved",
      description: "Your clinic details will stay in place for this prototype session.",
    });
  };

  const handleSaveBilling = () => {
    localStorage.setItem("optiflow-billing-settings", JSON.stringify(billingSettings));
    toast({
      title: "Billing settings saved",
      description: "Invoice defaults and reminder preferences were updated.",
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your clinic preferences and defaults.</p>
      </div>

      <div className="grid gap-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Clinic Information</CardTitle>
            <CardDescription>Update your shop details used on invoices and reports.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="clinicName">Clinic Name</Label>
                <Input
                  id="clinicName"
                  value={clinicSettings.clinicName}
                  onChange={(event) => setClinicSettings((current) => ({ ...current, clinicName: event.target.value }))}
                  data-testid="input-settings-clinic-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={clinicSettings.contactEmail}
                  onChange={(event) => setClinicSettings((current) => ({ ...current, contactEmail: event.target.value }))}
                  data-testid="input-settings-contact-email"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={clinicSettings.address}
                  onChange={(event) => setClinicSettings((current) => ({ ...current, address: event.target.value }))}
                  data-testid="input-settings-address"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 px-6 py-4">
            <Button onClick={handleSaveClinic} className="ml-auto" data-testid="button-save-clinic-settings">
              <Save className="mr-2 h-4 w-4" /> Save Changes
            </Button>
          </CardFooter>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Billing Preferences</CardTitle>
            <CardDescription>Configure currency, taxes, and invoice numbering.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select value={billingSettings.currency} onValueChange={(value) => setBillingSettings((current) => ({ ...current, currency: value }))}>
                  <SelectTrigger data-testid="select-settings-currency">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">USD ($)</SelectItem>
                    <SelectItem value="eur">EUR (€)</SelectItem>
                    <SelectItem value="gbp">GBP (£)</SelectItem>
                    <SelectItem value="aud">AUD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
                <Input
                  id="taxRate"
                  type="number"
                  value={billingSettings.taxRate}
                  onChange={(event) => setBillingSettings((current) => ({ ...current, taxRate: event.target.value }))}
                  data-testid="input-settings-tax-rate"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prefix">Invoice Prefix</Label>
                <Input
                  id="prefix"
                  value={billingSettings.prefix}
                  onChange={(event) => setBillingSettings((current) => ({ ...current, prefix: event.target.value }))}
                  data-testid="input-settings-prefix"
                />
              </div>
              <div className="rounded-xl border bg-muted/20 px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">Auto payment reminders</div>
                  <div className="text-xs text-muted-foreground">Keep reminder preferences saved for billing follow-ups.</div>
                </div>
                <Switch
                  checked={billingSettings.autoReminders}
                  onCheckedChange={(checked) => setBillingSettings((current) => ({ ...current, autoReminders: checked }))}
                  data-testid="switch-settings-auto-reminders"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t bg-muted/20 px-6 py-4">
            <Button onClick={handleSaveBilling} className="ml-auto" variant="outline" data-testid="button-save-billing-settings">
              <Save className="mr-2 h-4 w-4" /> Save Billing Settings
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

import { Link, useLocation, useParams } from "wouter";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";

function EyeFields({ side }: { side: "od" | "os" }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label htmlFor={`${side}-sph`}>SPH</Label>
        <Input id={`${side}-sph`} name={`${side}-sph`} data-testid={`input-${side}-sph`} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${side}-cyl`}>CYL</Label>
        <Input id={`${side}-cyl`} name={`${side}-cyl`} data-testid={`input-${side}-cyl`} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${side}-axis`}>AXIS</Label>
        <Input id={`${side}-axis`} name={`${side}-axis`} data-testid={`input-${side}-axis`} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${side}-add`}>ADD</Label>
        <Input id={`${side}-add`} name={`${side}-add`} data-testid={`input-${side}-add`} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${side}-prism`}>PRISM</Label>
        <Input id={`${side}-prism`} name={`${side}-prism`} data-testid={`input-${side}-prism`} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${side}-base`}>BASE</Label>
        <Input id={`${side}-base`} name={`${side}-base`} data-testid={`input-${side}-base`} />
      </div>
    </div>
  );
}

export default function PrescriptionCreate() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { customers, addPrescription } = useAppState();
  const customer = customers.find((item) => item.id === params.id);

  if (!customer) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-muted-foreground">Customer not found.</CardContent>
      </Card>
    );
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    addPrescription({
      customerId: customer.id,
      date: String(formData.get("date") || ""),
      doctor: String(formData.get("doctor") || ""),
      clinic: String(formData.get("clinic") || ""),
      pd: String(formData.get("pd") || ""),
      od: {
        sph: String(formData.get("od-sph") || ""),
        cyl: String(formData.get("od-cyl") || ""),
        axis: String(formData.get("od-axis") || ""),
        add: String(formData.get("od-add") || ""),
        prism: String(formData.get("od-prism") || ""),
        base: String(formData.get("od-base") || ""),
      },
      os: {
        sph: String(formData.get("os-sph") || ""),
        cyl: String(formData.get("os-cyl") || ""),
        axis: String(formData.get("os-axis") || ""),
        add: String(formData.get("os-add") || ""),
        prism: String(formData.get("os-prism") || ""),
        base: String(formData.get("os-base") || ""),
      },
      distanceNotes: String(formData.get("distanceNotes") || ""),
      intermediateNotes: String(formData.get("intermediateNotes") || ""),
      nearNotes: String(formData.get("nearNotes") || ""),
      lensTypeRecommendation: String(formData.get("lensTypeRecommendation") || ""),
      notes: String(formData.get("notes") || ""),
      isCurrent: true,
      expiryDate: String(formData.get("expiryDate") || ""),
    });

    toast({
      title: "Prescription saved",
      description: `A new prescription was added for ${customer.fullName}.`,
    });

    setLocation(`/customers/${customer.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href={`/customers/${customer.id}`} className="hover:text-primary transition-colors flex items-center" data-testid="link-back-customer-detail-from-prescription">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to customer
        </Link>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add prescription</h1>
        <p className="text-muted-foreground mt-1">Create a new prescription record for {customer.fullName}.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Prescription details</CardTitle>
            <CardDescription>Clinical details for the current visit and recommended lens type.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Prescription date</Label>
              <Input id="date" name="date" type="date" required data-testid="input-prescription-date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry date</Label>
              <Input id="expiryDate" name="expiryDate" type="date" required data-testid="input-prescription-expiry-date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor">Prescribing doctor</Label>
              <Input id="doctor" name="doctor" required data-testid="input-prescription-doctor" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clinic">Clinic</Label>
              <Input id="clinic" name="clinic" required data-testid="input-prescription-clinic" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="pd">Pupillary distance (PD)</Label>
              <Input id="pd" name="pd" required data-testid="input-prescription-pd" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>OD / OS values</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <h3 className="font-semibold">Right eye (OD)</h3>
              <EyeFields side="od" />
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Left eye (OS)</h3>
              <EyeFields side="os" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Lens and notes</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="lensTypeRecommendation">Lens type recommendation</Label>
              <Input id="lensTypeRecommendation" name="lensTypeRecommendation" data-testid="input-prescription-lens-type" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="distanceNotes">Distance notes</Label>
              <Textarea id="distanceNotes" name="distanceNotes" data-testid="textarea-prescription-distance-notes" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="intermediateNotes">Intermediate notes</Label>
              <Textarea id="intermediateNotes" name="intermediateNotes" data-testid="textarea-prescription-intermediate-notes" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="nearNotes">Near notes</Label>
              <Textarea id="nearNotes" name="nearNotes" data-testid="textarea-prescription-near-notes" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="notes">General notes</Label>
              <Textarea id="notes" name="notes" data-testid="textarea-prescription-notes" />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button asChild variant="outline" data-testid="button-cancel-prescription">
            <Link href={`/customers/${customer.id}`}>Cancel</Link>
          </Button>
          <Button type="submit" data-testid="button-save-prescription">
            <PlusCircle className="mr-2 h-4 w-4" />
            Save Prescription
          </Button>
        </div>
      </form>
    </div>
  );
}

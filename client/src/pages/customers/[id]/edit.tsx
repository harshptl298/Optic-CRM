import { useParams } from "wouter";
import CustomerForm from "@/components/customers/customer-form";
import { useAppState } from "@/lib/app-state";
import { Card, CardContent } from "@/components/ui/card";

export default function CustomerEdit() {
  const params = useParams();
  const { customers } = useAppState();
  const customer = customers.find((item) => item.id === params.id);

  if (!customer) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-muted-foreground">
          Customer not found.
        </CardContent>
      </Card>
    );
  }

  return <CustomerForm mode="edit" customer={customer} />;
}

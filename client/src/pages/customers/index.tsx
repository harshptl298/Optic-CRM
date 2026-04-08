import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { useAppState } from "@/lib/app-state";

export default function CustomersList() {
  const [search, setSearch] = useState("");
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { customers, deleteCustomer } = useAppState();

  const filteredCustomers = customers.filter((customer) => {
    const value = search.toLowerCase();
    const matchesSearch =
      customer.fullName.toLowerCase().includes(value) ||
      customer.email.toLowerCase().includes(value) ||
      customer.primaryPhone.toLowerCase().includes(value) ||
      customer.id.toLowerCase().includes(value);

    const matchesStatus = !showActiveOnly || customer.status === "Active";
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (customerId: string, fullName: string) => {
    const confirmed = window.confirm(`Delete ${fullName} and all related prescriptions and invoices?`);
    if (!confirmed) {
      return;
    }

    deleteCustomer(customerId);
    toast({
      title: "Customer deleted",
      description: `${fullName} and related records were removed from the prototype.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground mt-1">Manage your patient database and visit history.</p>
        </div>
        <Button asChild data-testid="btn-add-customer">
          <Link href="/customers/new">
            <Plus className="mr-2 h-4 w-4" /> Add Customer
          </Link>
        </Button>
      </div>

      <div className="bg-card border rounded-lg shadow-sm">
        <div className="p-4 border-b flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-xs group">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary" />
            <Input
              placeholder="Search by name, email, phone or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-search-customers"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => setShowActiveOnly((current) => !current)}
            data-testid="button-filter-customers"
          >
            <Filter className="mr-2 h-4 w-4" /> {showActiveOnly ? "Showing Active" : "Filter Active"}
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Preferred contact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[80px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.map((customer) => (
              <TableRow key={customer.id} className="hover:bg-muted/50 transition-colors">
                <TableCell>
                  <Link href={`/customers/${customer.id}`} className="font-medium text-primary hover:underline block" data-testid={`link-customer-${customer.id}`}>
                    {customer.fullName}
                  </Link>
                  <div className="text-xs text-muted-foreground mt-1">{customer.id}</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{customer.email}</div>
                  <div className="text-xs text-muted-foreground mt-1">{customer.primaryPhone}</div>
                </TableCell>
                <TableCell>{customer.preferredContactMethod}</TableCell>
                <TableCell>
                  <Badge variant={customer.status === "Active" ? "default" : "secondary"} className={customer.status === "Active" ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200" : ""}>
                    {customer.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0" data-testid={`button-customer-menu-${customer.id}`}>
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/customers/${customer.id}`}>View Details</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setLocation(`/customers/${customer.id}/edit`)}>Edit Customer</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(customer.id, customer.fullName)}>
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filteredCustomers.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No customers found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

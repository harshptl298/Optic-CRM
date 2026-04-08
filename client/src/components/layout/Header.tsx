import { useMemo, useState } from "react";
import { Bell, Search, Menu, Glasses, LayoutDashboard, Users, FileText, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Invoices", href: "/invoices", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Header() {
  const [location, setLocation] = useLocation();
  const [globalSearch, setGlobalSearch] = useState("");
  const { toast } = useToast();

  const notificationSummary = useMemo(() => {
    if (location.startsWith("/customers")) {
      return "Customer records are ready for edits, prescriptions, and new invoices.";
    }
    if (location.startsWith("/invoices")) {
      return "Outstanding invoices can be filtered, printed, and exported from this screen.";
    }
    return "Your dashboard is up to date with the latest customer and billing activity.";
  }, [location]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = globalSearch.trim();
    if (!value) {
      return;
    }
    setLocation("/customers");
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 sm:px-6 z-10 relative shadow-sm">
      <div className="flex flex-1 gap-4 md:gap-8">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" data-testid="mobile-menu-btn">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0">
            <div className="border-b px-6 py-5">
              <div className="flex items-center gap-3 text-primary">
                <div className="rounded-2xl bg-primary/10 p-2">
                  <Glasses className="h-5 w-5" />
                </div>
                <div>
                  <SheetHeader className="space-y-1 text-left">
                    <SheetTitle>OptiFlow</SheetTitle>
                    <SheetDescription>Optical shop CRM navigation</SheetDescription>
                  </SheetHeader>
                </div>
              </div>
            </div>
            <nav className="space-y-1 p-4">
              {navigation.map((item) => {
                const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>

        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden sm:block relative group">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="search"
            placeholder="Search customers, invoices..."
            value={globalSearch}
            onChange={(event) => setGlobalSearch(event.target.value)}
            className="w-full pl-9 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-primary focus-visible:border-primary transition-all"
            data-testid="global-search"
          />
        </form>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-primary/10 hover:text-primary transition-colors"
          onClick={() => toast({ title: "Notifications", description: notificationSummary })}
          data-testid="notifications-btn"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border border-card" />
        </Button>
      </div>
    </header>
  );
}

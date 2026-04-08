import { Link, useLocation } from "wouter";
import { 
  Users, 
  FileText, 
  LayoutDashboard, 
  Settings, 
  Glasses,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Invoices", href: "/invoices", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();

  return (
    <div className="hidden border-r bg-card md:flex md:w-64 md:flex-col shadow-sm z-10 relative">
      <div className="flex h-16 shrink-0 items-center px-6 border-b">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary cursor-pointer">
          <Glasses className="h-6 w-6" />
          <span>OptiFlow</span>
        </Link>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-6 pb-4">
        <nav className="flex-1 space-y-1 px-4">
          {navigation.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  "group flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors"
                )}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                <item.icon
                  className={cn(
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t space-y-3">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/30" data-testid="nav-profile">
          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shadow-sm">
            AD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">Admin User</span>
            <span className="text-xs text-muted-foreground mt-1">admin@optiflow.com</span>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => {
            toast({ title: "Signed out", description: "You have been returned to the OptiFlow login screen." });
            setLocation("/login");
          }}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-4 w-4" /> Log out
        </Button>
      </div>
    </div>
  );
}

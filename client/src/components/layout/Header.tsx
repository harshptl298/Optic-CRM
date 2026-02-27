import { Bell, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 sm:px-6 z-10 relative shadow-sm">
      <div className="flex flex-1 gap-4 md:gap-8">
        <Button variant="ghost" size="icon" className="md:hidden" data-testid="mobile-menu-btn">
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex-1 max-w-md hidden sm:block relative group">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="search"
            placeholder="Search customers, invoices..."
            className="w-full pl-9 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-primary focus-visible:border-primary transition-all"
            data-testid="global-search"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative hover:bg-primary/10 hover:text-primary transition-colors" data-testid="notifications-btn">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border border-card" />
        </Button>
      </div>
    </header>
  );
}

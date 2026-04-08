import { useState } from "react";
import { useLocation } from "wouter";
import { Glasses, Lock, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Welcome back!",
        description: "Successfully logged in to OptiFlow CRM.",
      });
      setLocation("/");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-3xl opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/30 blur-3xl opacity-50" />

      <div className="w-full max-w-md animate-in fade-in zoom-in-95 duration-500 z-10 relative">
        <div className="flex flex-col items-center mb-8">
          <div className="h-14 w-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20 ring-4 ring-primary/10">
            <Glasses size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">OptiFlow</h1>
          <p className="text-muted-foreground mt-2 font-medium">Optical Shop Management</p>
        </div>

        <Card className="border-border/50 shadow-xl shadow-black/5 bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-semibold tracking-tight">Sign in</CardTitle>
            <CardDescription>
              Enter your credentials to access the CRM
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="admin@optiflow.com" 
                    defaultValue="admin@optiflow.com"
                    className="pl-9" 
                    data-testid="input-email"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    className="text-sm font-medium text-primary hover:underline"
                    onClick={() => toast({ title: "Password reset", description: "Demo mode keeps the admin login pre-filled, so you can sign in directly." })}
                    data-testid="button-forgot-password"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    defaultValue="password123"
                    className="pl-9"
                    data-testid="input-password"
                    required
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full group mt-2" 
                disabled={isLoading}
                data-testid="button-login"
              >
                {isLoading ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col border-t bg-muted/20 px-6 py-4">
            <div className="text-sm text-center text-muted-foreground">
              Demo credentials pre-filled for this mockup.
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

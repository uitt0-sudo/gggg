import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-8 border border-border">
            <Shield className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium">Powered by Solana Pay</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            DMs that respect
            <br />
            <span className="bg-gradient-to-r from-accent to-[hsl(282,83%,68%)] bg-clip-text text-transparent">
              your time.
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Anyone can message you — but only by paying. Perfect for creators, developers, and agents. 
            Every message is verified, paid, and spam-free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" asChild className="bg-gradient-to-r from-accent to-[hsl(282,83%,68%)] hover:opacity-90 text-lg px-8 py-6">
              <Link to="/auth">
                Start Earning <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6">
              <Link to="/api-docs">View API Docs</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-2 p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow">
              <Shield className="h-8 w-8 text-accent mb-2" />
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm text-muted-foreground">Verified Messages</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow">
              <Zap className="h-8 w-8 text-accent mb-2" />
              <div className="text-3xl font-bold">Instant</div>
              <div className="text-sm text-muted-foreground">Payment Processing</div>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow">
              <div className="text-3xl font-bold">0</div>
              <div className="text-sm text-muted-foreground">Spam Messages</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

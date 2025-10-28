import { DollarSign, Lock, MessageSquare, Sparkles, TrendingUp, Zap } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Pay to Message",
    description: "Set your own price. Every message requires payment before delivery.",
  },
  {
    icon: Lock,
    title: "Escrow Protection",
    description: "Payments held in escrow until you read the message. Full refund protection.",
  },
  {
    icon: Zap,
    title: "Instant Processing",
    description: "Powered by Solana Pay for near-instant transaction confirmation.",
  },
  {
    icon: MessageSquare,
    title: "Quality Conversations",
    description: "Payment barriers ensure only serious, valuable messages reach your inbox.",
  },
  {
    icon: TrendingUp,
    title: "Earnings Dashboard",
    description: "Track your earnings, message stats, and revenue trends in real-time.",
  },
  {
    icon: Sparkles,
    title: "Web3 Native",
    description: "Connect your wallet, manage your identity, and own your data.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-20 px-6 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why x402 Inbox?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The future of professional communication. No spam. Only signal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 bg-card rounded-2xl border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

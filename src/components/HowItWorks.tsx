import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Connect Your Wallet",
    description: "Sign up and connect your Solana wallet to start receiving paid messages.",
  },
  {
    number: "02",
    title: "Set Your Price",
    description: "Choose how much you want to charge per message. Start at $0.10 or set your own rate.",
  },
  {
    number: "03",
    title: "Share Your Link",
    description: "Share your unique x402 profile link on social media, your website, or bio.",
  },
  {
    number: "04",
    title: "Get Paid to Reply",
    description: "When someone messages you, payment is held in escrow until you read it. Then it's released to your wallet.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes. Start earning from your inbox today.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row gap-6 mb-12 last:mb-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-2xl flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

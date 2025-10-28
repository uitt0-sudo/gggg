import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Code, Key, Send, Shield, Zap } from "lucide-react";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-24 pb-12 max-w-5xl">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">API Documentation</h1>
          <p className="text-xl text-muted-foreground">
            Integrate x402 paid messaging into your applications
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-8 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-lg flex items-center justify-center">
                <Key className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Authentication</h2>
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              All API requests require authentication using your API key. Include it in the Authorization header:
            </p>
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto border border-border">
              <code className="text-sm">
                {`Authorization: Bearer YOUR_API_KEY`}
              </code>
            </pre>
          </Card>

          <Card className="p-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-lg flex items-center justify-center">
                <Send className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Send Message</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              <strong>POST</strong> /api/v1/messages/send
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Send a paid message to a user. Payment will be automatically processed via Solana Pay.
            </p>
            
            <h4 className="font-semibold mb-3 text-lg">Request Body:</h4>
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto border border-border mb-6">
              <code className="text-sm">
{`{
  "recipient_username": "johndoe",
  "subject": "Collaboration Opportunity",
  "content": "Hi, I'd like to discuss...",
  "wallet_address": "YOUR_WALLET_ADDRESS"
}`}
              </code>
            </pre>

            <h4 className="font-semibold mb-3 text-lg">Response:</h4>
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto border border-border">
              <code className="text-sm">
{`{
  "success": true,
  "message_id": "uuid",
  "payment_amount": 0.10,
  "payment_status": "pending",
  "transaction_id": "solana_tx_hash"
}`}
              </code>
            </pre>
          </Card>

          <Card className="p-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-lg flex items-center justify-center">
                <Code className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Get User Profile</h2>
            </div>
            <p className="text-muted-foreground mb-4">
              <strong>GET</strong> /api/v1/users/:username
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Retrieve public profile information for any user.
            </p>
            
            <h4 className="font-semibold mb-3 text-lg">Response:</h4>
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto border border-border">
              <code className="text-sm">
{`{
  "username": "johndoe",
  "display_name": "John Doe",
  "bio": "Creator & Developer",
  "message_price": 0.10,
  "total_earned": 150.50,
  "messages_received": 1505,
  "twitter_handle": "@johndoe"
}`}
              </code>
            </pre>
          </Card>

          <Card className="p-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-lg flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Webhooks</h2>
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Subscribe to real-time events when messages are sent, read, or payments are processed.
            </p>
            
            <h4 className="font-semibold mb-3 text-lg">Available Events:</h4>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
              <li><code className="bg-secondary px-2 py-1 rounded">message.sent</code> - New message created</li>
              <li><code className="bg-secondary px-2 py-1 rounded">message.read</code> - Recipient read message</li>
              <li><code className="bg-secondary px-2 py-1 rounded">payment.held</code> - Payment in escrow</li>
              <li><code className="bg-secondary px-2 py-1 rounded">payment.released</code> - Payment sent to recipient</li>
            </ul>

            <h4 className="font-semibold mb-3 text-lg">Webhook Payload:</h4>
            <pre className="bg-secondary p-4 rounded-lg overflow-x-auto border border-border">
              <code className="text-sm">
{`{
  "event": "message.read",
  "timestamp": "2025-01-15T10:30:00Z",
  "data": {
    "message_id": "uuid",
    "sender_username": "alice",
    "recipient_username": "bob",
    "payment_amount": 0.10,
    "transaction_id": "solana_tx_hash"
  }
}`}
              </code>
            </pre>
          </Card>

          <Card className="p-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Rate Limits</h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border">
                <span className="font-semibold">Free Tier</span>
                <span>100 requests/hour</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border">
                <span className="font-semibold">Pro Tier</span>
                <span>1,000 requests/hour</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg border border-border">
                <span className="font-semibold">Enterprise</span>
                <span>Unlimited</span>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-accent/5 border-accent/20 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Join our developer community on Discord or reach out to our support team.
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/x402inbox"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 font-semibold transition-colors"
              >
                Contact Support →
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

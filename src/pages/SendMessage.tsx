import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { Send, Wallet } from "lucide-react";

const subjectSchema = z.string().min(1, "Subject is required").max(200, "Subject must be less than 200 characters");
const contentSchema = z.string().min(1, "Message is required").max(5000, "Message must be less than 5000 characters");
const usernameSchema = z.string().min(1, "Username is required");

export default function SendMessage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState<any>(null);
  const [username, setUsername] = useState(searchParams.get("to") || "");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (username) {
      searchUser();
    }
  }, []);

  const searchUser = async () => {
    if (!username.trim()) {
      toast.error("Please enter a username");
      return;
    }

    try {
      usernameSchema.parse(username);
      setSearching(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("username", username.trim())
        .single();

      if (error) throw new Error("User not found");
      setRecipient(data);
      toast.success(`Found ${data.display_name || data.username}`);
    } catch (error: any) {
      toast.error(error.message || "User not found");
      setRecipient(null);
    } finally {
      setSearching(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Please sign in to send messages");
      navigate("/auth");
      return;
    }

    if (!recipient) {
      toast.error("Please search for a recipient first");
      return;
    }

    try {
      subjectSchema.parse(subject);
      contentSchema.parse(content);

      setLoading(true);

      // In a real implementation, this would integrate with Solana Pay
      // For now, we'll create the message with pending payment
      const { data: senderProfile } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", session.user.id)
        .single();

      if (!senderProfile) {
        throw new Error("Sender profile not found");
      }

      const { error: messageError } = await supabase
        .from("messages")
        .insert({
          sender_id: senderProfile.id,
          recipient_id: recipient.id,
          subject: subject.trim(),
          content: content.trim(),
          payment_amount: recipient.message_price,
          payment_status: "pending",
        });

      if (messageError) throw messageError;

      toast.success(`Message sent to ${recipient.username}! Payment: $${recipient.message_price}`);
      navigate("/dashboard");
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error(error.message || "Error sending message");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-24 pb-12 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Send Message</h1>
          <p className="text-muted-foreground">Send a paid message to any x402 user</p>
        </div>

        <Card className="p-8 mb-6">
          <Label htmlFor="username" className="text-lg mb-2">Recipient Username</Label>
          <div className="flex gap-3 mt-2">
            <Input
              id="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchUser()}
              maxLength={50}
            />
            <Button onClick={searchUser} disabled={searching}>
              {searching ? "Searching..." : "Search"}
            </Button>
          </div>

          {recipient && (
            <div className="mt-6 p-4 bg-secondary/50 rounded-lg border border-border animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg">{recipient.display_name}</div>
                  <div className="text-sm text-muted-foreground">@{recipient.username}</div>
                  {recipient.bio && (
                    <p className="text-sm text-muted-foreground mt-2">{recipient.bio}</p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent">${recipient.message_price}</div>
                  <div className="text-xs text-muted-foreground">per message</div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {recipient && (
          <Card className="p-8">
            <form onSubmit={handleSend} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="What's this about?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  maxLength={200}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Message</Label>
                <Textarea
                  id="content"
                  placeholder="Write your message here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  maxLength={5000}
                  rows={10}
                  className="resize-none"
                />
                <div className="text-xs text-muted-foreground text-right">
                  {content.length}/5000 characters
                </div>
              </div>

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Wallet className="h-5 w-5 text-accent" />
                  <span className="font-semibold">Payment Required</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  This message requires a payment of ${recipient.message_price}. 
                  Payment will be held in escrow until the recipient reads your message.
                </p>
                <div className="text-xs text-muted-foreground">
                  Note: In production, this would integrate with Solana Pay for real payments
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-accent to-[hsl(282,83%,68%)] hover:opacity-90"
                disabled={loading}
                size="lg"
              >
                {loading ? "Sending..." : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Message (${recipient.message_price})
                  </>
                )}
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}

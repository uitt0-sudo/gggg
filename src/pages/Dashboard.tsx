import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { DollarSign, Inbox, Send, Settings, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    totalEarned: 0,
    messagesReceived: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    loadProfile(session.user.id);
  };

  const loadProfile = async (userId: string) => {
    try {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError) throw profileError;
      setProfile(profileData);

      const { data: messages, error: messagesError } = await supabase
        .from("messages")
        .select("*")
        .eq("recipient_id", userId);

      if (messagesError) throw messagesError;

      const unread = messages?.filter((m) => !m.is_read).length || 0;

      setStats({
        totalEarned: Number(profileData?.total_earned || 0),
        messagesReceived: profileData?.messages_received || 0,
        unreadMessages: unread,
      });
    } catch (error: any) {
      toast.error("Error loading profile");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {profile?.username}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border border-border hover:shadow-lg transition-shadow animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total Earned</div>
                <div className="text-3xl font-bold">${stats.totalEarned.toFixed(2)}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-border hover:shadow-lg transition-shadow animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-xl flex items-center justify-center">
                <Inbox className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Messages Received</div>
                <div className="text-3xl font-bold">{stats.messagesReceived}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-border hover:shadow-lg transition-shadow animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-[hsl(282,83%,68%)] rounded-xl flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Unread Messages</div>
                <div className="text-3xl font-bold">{stats.unreadMessages}</div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" size="lg" asChild className="h-24 flex-col gap-2">
            <Link to="/inbox">
              <Inbox className="h-6 w-6" />
              <span>View Inbox</span>
            </Link>
          </Button>

          <Button variant="outline" size="lg" asChild className="h-24 flex-col gap-2">
            <Link to="/send">
              <Send className="h-6 w-6" />
              <span>Send Message</span>
            </Link>
          </Button>

          <Button variant="outline" size="lg" asChild className="h-24 flex-col gap-2">
            <Link to="/profile">
              <Settings className="h-6 w-6" />
              <span>Profile Settings</span>
            </Link>
          </Button>

          <Button variant="outline" size="lg" className="h-24 flex-col gap-2">
            <Wallet className="h-6 w-6" />
            <span>Connect Wallet</span>
          </Button>
        </div>

        <Card className="mt-8 p-6 border border-border">
          <h3 className="text-xl font-semibold mb-4">Your x402 Profile Link</h3>
          <div className="flex gap-4">
            <Input 
              value={`${window.location.origin}/u/${profile?.username}`} 
              readOnly 
              className="flex-1"
            />
            <Button 
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/u/${profile?.username}`);
                toast.success("Link copied to clipboard!");
              }}
            >
              Copy Link
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Share this link to receive paid messages at ${profile?.message_price}/message
          </p>
        </Card>
      </div>
    </div>
  );
}

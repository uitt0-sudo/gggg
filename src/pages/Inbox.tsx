import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, MailOpen } from "lucide-react";
import { toast } from "sonner";

export default function Inbox() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  useEffect(() => {
    checkAuthAndLoadMessages();

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
        },
        () => {
          loadMessages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const checkAuthAndLoadMessages = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    loadMessages();
  };

  const loadMessages = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return;

      const { data, error } = await supabase
        .from("messages")
        .select(`
          *,
          sender:profiles!messages_sender_id_fkey(username, display_name, avatar_url)
        `)
        .eq("recipient_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMessages(data || []);
    } catch (error: any) {
      toast.error("Error loading messages");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from("messages")
        .update({ is_read: true, read_at: new Date().toISOString() })
        .eq("id", messageId);

      if (error) throw error;
      
      toast.success("Message marked as read - payment released!");
      loadMessages();
    } catch (error: any) {
      toast.error("Error marking message as read");
      console.error(error);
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
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Inbox</h1>
          <p className="text-muted-foreground">{messages.length} total messages</p>
        </div>

        {messages.length === 0 ? (
          <Card className="p-12 text-center">
            <Mail className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No messages yet</h3>
            <p className="text-muted-foreground">
              Share your profile link to start receiving paid messages!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {messages.map((message) => (
                <Card
                  key={message.id}
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow border border-border"
                  onClick={() => setSelectedMessage(message)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {message.is_read ? (
                        <MailOpen className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Mail className="h-5 w-5 text-accent" />
                      )}
                      <div>
                        <div className="font-semibold">{message.sender?.display_name}</div>
                        <div className="text-sm text-muted-foreground">
                          @{message.sender?.username}
                        </div>
                      </div>
                    </div>
                    <Badge variant={message.is_read ? "secondary" : "default"}>
                      ${message.payment_amount}
                    </Badge>
                  </div>
                  <h4 className="font-semibold mb-2">{message.subject}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {message.content}
                  </p>
                  <div className="text-xs text-muted-foreground mt-3">
                    {new Date(message.created_at).toLocaleDateString()}
                  </div>
                </Card>
              ))}
            </div>

            {selectedMessage && (
              <Card className="p-8 h-fit sticky top-24">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="font-semibold text-lg">
                      {selectedMessage.sender?.display_name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      @{selectedMessage.sender?.username}
                    </div>
                  </div>
                  <Badge variant={selectedMessage.is_read ? "secondary" : "default"}>
                    ${selectedMessage.payment_amount}
                  </Badge>
                </div>

                <h3 className="text-2xl font-bold mb-4">{selectedMessage.subject}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {selectedMessage.content}
                </p>

                {!selectedMessage.is_read && (
                  <Button
                    className="w-full bg-gradient-to-r from-accent to-[hsl(282,83%,68%)] hover:opacity-90"
                    onClick={() => markAsRead(selectedMessage.id)}
                  >
                    Mark as Read & Release Payment
                  </Button>
                )}

                {selectedMessage.is_read && (
                  <div className="text-sm text-muted-foreground text-center">
                    Read on {new Date(selectedMessage.read_at).toLocaleString()}
                  </div>
                )}
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";

const usernameSchema = z.string().min(3, "Username must be at least 3 characters").max(50);
const displayNameSchema = z.string().max(100);
const bioSchema = z.string().max(500);
const priceSchema = z.number().min(0.01, "Price must be at least $0.01").max(1000);
const walletSchema = z.string().max(100);
const twitterSchema = z.string().max(50);

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [messagePrice, setMessagePrice] = useState("0.10");
  const [walletAddress, setWalletAddress] = useState("");
  const [twitterHandle, setTwitterHandle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    checkAuthAndLoadProfile();
  }, []);

  const checkAuthAndLoadProfile = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    loadProfile(session.user.id);
  };

  const loadProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) throw error;

      setProfile(data);
      setUsername(data.username || "");
      setDisplayName(data.display_name || "");
      setBio(data.bio || "");
      setMessagePrice(data.message_price?.toString() || "0.10");
      setWalletAddress(data.wallet_address || "");
      setTwitterHandle(data.twitter_handle || "");
    } catch (error: any) {
      toast.error("Error loading profile");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      usernameSchema.parse(username);
      displayNameSchema.parse(displayName);
      bioSchema.parse(bio);
      priceSchema.parse(parseFloat(messagePrice));
      walletSchema.parse(walletAddress);
      twitterSchema.parse(twitterHandle);

      const { error } = await supabase
        .from("profiles")
        .update({
          username: username.trim(),
          display_name: displayName.trim(),
          bio: bio.trim(),
          message_price: parseFloat(messagePrice),
          wallet_address: walletAddress.trim(),
          twitter_handle: twitterHandle.trim(),
        })
        .eq("id", profile.id);

      if (error) throw error;

      toast.success("Profile updated successfully!");
      loadProfile(profile.id);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else if (error.code === "23505") {
        toast.error("Username already taken");
      } else {
        toast.error(error.message || "Error updating profile");
      }
    } finally {
      setSaving(false);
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
      
      <div className="container mx-auto px-6 pt-24 pb-12 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Profile Settings</h1>
          <p className="text-muted-foreground">Manage your x402 Inbox profile</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                maxLength={50}
              />
              <p className="text-xs text-muted-foreground">
                Your unique identifier. People will use this to send you messages.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                placeholder="John Doe"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={100}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell people about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={500}
                rows={4}
              />
              <div className="text-xs text-muted-foreground text-right">
                {bio.length}/500 characters
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="messagePrice">Message Price (USD)</Label>
              <Input
                id="messagePrice"
                type="number"
                step="0.01"
                min="0.01"
                max="1000"
                placeholder="0.10"
                value={messagePrice}
                onChange={(e) => setMessagePrice(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                How much you charge per message (minimum $0.01)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="walletAddress">Solana Wallet Address</Label>
              <Input
                id="walletAddress"
                placeholder="Your Solana wallet address"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                maxLength={100}
              />
              <p className="text-xs text-muted-foreground">
                Where you'll receive payments (connect wallet or enter manually)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitterHandle">Twitter Handle (optional)</Label>
              <Input
                id="twitterHandle"
                placeholder="@yourhandle"
                value={twitterHandle}
                onChange={(e) => setTwitterHandle(e.target.value)}
                maxLength={50}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-accent to-[hsl(282,83%,68%)] hover:opacity-90"
              disabled={saving}
              size="lg"
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

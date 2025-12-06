"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Copy,
  ArrowRight,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Sparkles,
  Check,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

const platforms = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "#0A66C2", checked: true },
  { id: "twitter", name: "Twitter/X", icon: Twitter, color: "#000000", checked: true },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "#E4405F", checked: false },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "#1877F2", checked: false },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000", checked: false },
];

export default function MultiplyPage() {
  const [originalContent, setOriginalContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState(
    platforms.filter((p) => p.checked).map((p) => p.id)
  );
  const [multipliedContent, setMultipliedContent] = useState<Record<string, string>>({});
  const [isMultiplying, setIsMultiplying] = useState(false);

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleMultiply = async () => {
    if (!originalContent.trim()) {
      toast.error("Please enter content to multiply");
      return;
    }

    if (selectedPlatforms.length === 0) {
      toast.error("Select at least one platform");
      return;
    }

    setIsMultiplying(true);

    // Simulate API call with demo content
    setTimeout(() => {
      const results: Record<string, string> = {};
      
      selectedPlatforms.forEach((platform) => {
        switch (platform) {
          case "linkedin":
            results.linkedin = `🚀 ${originalContent}\n\nThis is adapted for LinkedIn's professional audience with a compelling hook and structured format.\n\n✅ Key takeaway for professionals\n✅ Actionable insight\n✅ Call to engagement\n\nWhat are your thoughts? Let me know in the comments! 👇\n\n#Leadership #Innovation #Business`;
            break;
          case "twitter":
            results.twitter = `${originalContent.slice(0, 200)}...\n\n🧵 Thread below 👇`;
            break;
          case "instagram":
            results.instagram = `✨ ${originalContent}\n\n📸 Swipe for more insights!\n\n💡 Save this post for later\n❤️ Double tap if you agree\n💬 Comment your thoughts\n\n#contentcreation #marketing #socialmedia #tips #instagood`;
            break;
          case "facebook":
            results.facebook = `${originalContent}\n\nWhat do you think about this? Share your experience in the comments! 🙌`;
            break;
          case "youtube":
            results.youtube = `📺 Video Title: ${originalContent.slice(0, 60)}...\n\n📝 Description:\n${originalContent}\n\nTimestamps:\n0:00 Introduction\n1:30 Main Content\n5:00 Key Insights\n8:00 Conclusion\n\n🔔 Subscribe for more content!`;
            break;
        }
      });

      setMultipliedContent(results);
      setIsMultiplying(false);
      toast.success(`Content adapted for ${selectedPlatforms.length} platforms!`);
    }, 1500);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          <span className="gradient-text">Content</span> Multiplier
        </h1>
        <p className="mt-1 text-zinc-400">
          Transform one piece of content into platform-optimized versions
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader>
            <CardTitle className="text-white">Original Content</CardTitle>
            <CardDescription>
              Paste your content and select target platforms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Textarea
              placeholder="Enter your original content here. It can be a blog post excerpt, a thought, or any content you want to repurpose..."
              className="min-h-[200px] border-zinc-700 bg-zinc-800 text-white"
              value={originalContent}
              onChange={(e) => setOriginalContent(e.target.value)}
            />

            {/* Platform Selection */}
            <div className="space-y-3">
              <Label className="text-white">Target Platforms</Label>
              <div className="grid gap-3 sm:grid-cols-2">
                {platforms.map((platform) => (
                  <div
                    key={platform.id}
                    className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${
                      selectedPlatforms.includes(platform.id)
                        ? "border-violet-500/50 bg-violet-500/10"
                        : "border-zinc-700 bg-zinc-800/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <platform.icon
                        className="h-5 w-5"
                        style={{ color: platform.color }}
                      />
                      <span className="text-sm text-white">{platform.name}</span>
                    </div>
                    <Switch
                      checked={selectedPlatforms.includes(platform.id)}
                      onCheckedChange={() => handlePlatformToggle(platform.id)}
                      className="data-[state=checked]:bg-violet-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
              onClick={handleMultiply}
              disabled={isMultiplying}
            >
              {isMultiplying ? (
                <>Multiplying...</>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Multiply Content
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader>
            <CardTitle className="text-white">Multiplied Content</CardTitle>
            <CardDescription>
              Platform-optimized versions of your content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.keys(multipliedContent).length === 0 ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-zinc-500">
                <Sparkles className="mb-3 h-10 w-10" />
                <p>Multiplied content will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(multipliedContent).map(([platform, content]) => {
                  const platformData = platforms.find((p) => p.id === platform);
                  if (!platformData) return null;

                  return (
                    <div
                      key={platform}
                      className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <platformData.icon
                            className="h-5 w-5"
                            style={{ color: platformData.color }}
                          />
                          <span className="font-medium text-white">
                            {platformData.name}
                          </span>
                          <Badge variant="outline" className="border-green-500/50 text-green-400">
                            <Check className="mr-1 h-3 w-3" />
                            Ready
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-zinc-400 hover:text-white"
                            onClick={() => handleCopy(content)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-zinc-400 hover:text-white"
                          >
                            <Calendar className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <pre className="whitespace-pre-wrap text-sm text-zinc-300">
                        {content}
                      </pre>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


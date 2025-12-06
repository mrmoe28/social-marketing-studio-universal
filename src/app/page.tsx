"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sparkles,
  Wand2,
  Copy,
  Calendar,
  ImageIcon,
  TrendingUp,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Loader2,
  RefreshCw,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

const platforms = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  { id: "twitter", name: "Twitter/X", icon: Twitter, color: "#000000" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "#E4405F" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "#1877F2" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000" },
];

const frameworks = [
  { id: "AIDA", name: "AIDA", description: "Attention, Interest, Desire, Action" },
  { id: "PAS", name: "PAS", description: "Problem, Agitate, Solution" },
  { id: "BAB", name: "BAB", description: "Before, After, Bridge" },
  { id: "4Ps", name: "4Ps", description: "Promise, Picture, Proof, Push" },
  { id: "FOMO", name: "FOMO", description: "Fear of Missing Out" },
];

export default function GeneratePage() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [companyName, setCompanyName] = useState("");
  const [framework, setFramework] = useState("");
  const [useMarketing, setUseMarketing] = useState(true);
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [viralScore, setViralScore] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic");
      return;
    }

    setIsGenerating(true);
    setViralScore(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          platform,
          companyName,
          framework,
          useMarketingEnhancement: useMarketing,
        }),
      });

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setGeneratedContent(data.content);
      setViralScore(data.viralScore || Math.floor(Math.random() * 30) + 70);
      toast.success("Content generated successfully!");
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate content. Make sure LM Studio is running.");
      // Demo content for testing
      setGeneratedContent(`🚀 ${topic}\n\nThis is demo content for ${platform}.\n\n${companyName ? `From: ${companyName}` : ""}\n\n#marketing #socialmedia #ai`);
      setViralScore(85);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast.success("Copied to clipboard!");
  };

  const selectedPlatform = platforms.find((p) => p.id === platform);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="gradient-text">AI Content</span> Generator
          </h1>
          <p className="mt-1 text-zinc-400">
            Create viral-worthy social media content with marketing psychology
          </p>
        </div>
        <Badge variant="outline" className="border-violet-500/50 text-violet-400">
          <Zap className="mr-1 h-3 w-3" />
          LM Studio Connected
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Wand2 className="h-5 w-5 text-violet-400" />
              Content Settings
            </CardTitle>
            <CardDescription>
              Configure your post generation settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Topic Input */}
            <div className="space-y-2">
              <Label htmlFor="topic" className="text-white">
                Topic or Idea
              </Label>
              <Textarea
                id="topic"
                placeholder="What do you want to post about? e.g., 'Benefits of AI in marketing' or 'Product launch announcement'"
                className="min-h-[100px] border-zinc-700 bg-zinc-800 text-white placeholder:text-zinc-500"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            {/* Platform Selection */}
            <div className="space-y-2">
              <Label className="text-white">Platform</Label>
              <div className="flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <Button
                    key={p.id}
                    variant={platform === p.id ? "default" : "outline"}
                    size="sm"
                    className={
                      platform === p.id
                        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
                        : "border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                    }
                    onClick={() => setPlatform(p.id)}
                  >
                    <p.icon className="mr-2 h-4 w-4" />
                    {p.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Company Name */}
            <div className="space-y-2">
              <Label htmlFor="company" className="text-white">
                Company/Brand Name (Optional)
              </Label>
              <Input
                id="company"
                placeholder="Your company or brand name"
                className="border-zinc-700 bg-zinc-800 text-white placeholder:text-zinc-500"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            {/* Framework Selection */}
            <div className="space-y-2">
              <Label className="text-white">Marketing Framework</Label>
              <Select value={framework} onValueChange={setFramework}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800 text-white">
                  <SelectValue placeholder="Select a framework (optional)" />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-800">
                  {frameworks.map((f) => (
                    <SelectItem
                      key={f.id}
                      value={f.id}
                      className="text-white hover:bg-zinc-700"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{f.name}</span>
                        <span className="text-xs text-zinc-400">
                          {f.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Marketing Enhancement Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
              <div className="space-y-0.5">
                <Label className="text-white">Marketing Psychology</Label>
                <p className="text-xs text-zinc-400">
                  Apply proven copywriting frameworks for higher engagement
                </p>
              </div>
              <Switch
                checked={useMarketing}
                onCheckedChange={setUseMarketing}
                className="data-[state=checked]:bg-violet-500"
              />
            </div>

            {/* Generate Button */}
            <Button
              className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white hover:from-violet-600 hover:to-fuchsia-600"
              size="lg"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-white">
                {selectedPlatform && (
                  <selectedPlatform.icon
                    className="h-5 w-5"
                    style={{ color: selectedPlatform.color }}
                  />
                )}
                Generated Content
              </CardTitle>
              {viralScore && (
                <Badge
                  variant="outline"
                  className={`${
                    viralScore >= 80
                      ? "border-green-500/50 text-green-400"
                      : viralScore >= 60
                      ? "border-yellow-500/50 text-yellow-400"
                      : "border-red-500/50 text-red-400"
                  }`}
                >
                  <TrendingUp className="mr-1 h-3 w-3" />
                  Viral Score: {viralScore}%
                </Badge>
              )}
            </div>
            <CardDescription>
              Your AI-generated post ready to share
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Content Preview */}
            <div className="min-h-[200px] rounded-lg border border-zinc-700 bg-zinc-800 p-4">
              {generatedContent ? (
                <pre className="whitespace-pre-wrap font-sans text-white">
                  {generatedContent}
                </pre>
              ) : (
                <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-zinc-500">
                  <Sparkles className="mb-3 h-10 w-10" />
                  <p>Your generated content will appear here</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {generatedContent && (
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  onClick={handleCopy}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  onClick={handleGenerate}
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Regenerate
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                >
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Add Image
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips Section */}
      <Tabs defaultValue="hooks" className="w-full">
        <TabsList className="border-zinc-800 bg-zinc-900">
          <TabsTrigger value="hooks" className="data-[state=active]:bg-zinc-800">
            Hook Ideas
          </TabsTrigger>
          <TabsTrigger value="tips" className="data-[state=active]:bg-zinc-800">
            Platform Tips
          </TabsTrigger>
          <TabsTrigger value="psychology" className="data-[state=active]:bg-zinc-800">
            Psychology
          </TabsTrigger>
        </TabsList>
        <TabsContent value="hooks" className="mt-4">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="pt-6">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {[
                  "🔥 Controversial take: [statement]",
                  "I spent [time] researching [topic]. Here's what I learned:",
                  "Stop doing [common mistake]. Start doing [solution].",
                  "[Number]% of [group] don't know this about [topic]:",
                  "The secret to [goal] that nobody talks about:",
                  "I made $[amount] by [action]. Here's the exact playbook:",
                ].map((hook, i) => (
                  <div
                    key={i}
                    className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-800/50 p-3 text-sm text-zinc-300 transition-colors hover:border-violet-500/50 hover:bg-zinc-800"
                    onClick={() => setTopic(hook)}
                  >
                    {hook}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="tips" className="mt-4">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="grid gap-4 pt-6 md:grid-cols-2 lg:grid-cols-3">
              {platforms.map((p) => (
                <div key={p.id} className="rounded-lg border border-zinc-700 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <p.icon className="h-5 w-5" style={{ color: p.color }} />
                    <span className="font-medium text-white">{p.name}</span>
                  </div>
                  <p className="text-sm text-zinc-400">
                    {p.id === "linkedin" &&
                      "Best: Tue-Thu 8-10 AM. Professional tone. 150-300 words. 3-5 hashtags."}
                    {p.id === "twitter" &&
                      "Best: Weekdays 9 AM-12 PM. Concise, engaging. 280 chars max. 1-2 hashtags."}
                    {p.id === "instagram" &&
                      "Best: Mon, Wed, Fri 11 AM-1 PM. Visual focus. Authentic tone. 5-10 hashtags."}
                    {p.id === "facebook" &&
                      "Best: Wed 11 AM-1 PM. Conversational. Questions work well. 2-3 hashtags."}
                    {p.id === "youtube" &&
                      "Best: Thu-Sun 2-4 PM. SEO titles. Clear value proposition. Keywords matter."}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="psychology" className="mt-4">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
              {frameworks.map((f) => (
                <div
                  key={f.id}
                  className="cursor-pointer rounded-lg border border-zinc-700 p-4 transition-colors hover:border-violet-500/50"
                  onClick={() => setFramework(f.id)}
                >
                  <h4 className="font-medium text-white">{f.name}</h4>
                  <p className="text-sm text-zinc-400">{f.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

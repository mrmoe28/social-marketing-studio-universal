"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageSquare,
  Send,
  Sparkles,
  Zap,
  Wand2,
  Hash,
  TrendingUp,
  Loader2,
  Bot,
  User,
  Copy,
} from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const quickActions = [
  { id: "hook", label: "Generate hooks", icon: Zap },
  { id: "improve", label: "Improve content", icon: Wand2 },
  { id: "hashtags", label: "Suggest hashtags", icon: Hash },
  { id: "viral", label: "Make it viral", icon: TrendingUp },
];

const suggestions = [
  "Make my post more engaging",
  "Generate 5 hook variations",
  "Adapt this for Twitter",
  "Add a call to action",
  "Analyze viral potential",
];

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "👋 Hi! I'm your AI Co-Pilot for social media marketing. I can help you:\n\n• Refine and improve your content\n• Generate engaging hooks and CTAs\n• Adapt content for different platforms\n• Suggest hashtags and strategies\n• Analyze viral potential\n\nPaste your content or ask me anything!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Great question! Here's how I'd approach this:\n\n1. **Start with a hook** - Use a surprising fact or question\n2. **Add value** - Share actionable insights\n3. **End with a CTA** - Encourage engagement\n\nWould you like me to rewrite your content with these principles?",
        "I've analyzed your content and here are some suggestions:\n\n✅ **Strengths:**\n- Clear message\n- Good structure\n\n💡 **Improvements:**\n- Add more emotional triggers\n- Include a specific number or statistic\n- Make the CTA more compelling\n\nShall I create an improved version?",
        "Here are 5 hook variations for your post:\n\n1. 🔥 \"90% of marketers get this wrong...\"\n2. 💡 \"I discovered something that changed everything:\"\n3. 🚀 \"Want to 10x your engagement? Here's how:\"\n4. ❌ \"Stop doing this one thing:\"\n5. 📈 \"The secret top creators don't share:\"\n\nWhich style resonates with your brand?",
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    const prompts: Record<string, string> = {
      hook: "Generate 5 compelling hook variations for my content",
      improve: "Improve this content for better engagement",
      hashtags: "Suggest relevant hashtags for this post",
      viral: "Rewrite this to maximize viral potential",
    };
    setInput(prompts[action] || "");
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          <span className="gradient-text">AI</span> Co-Pilot
        </h1>
        <p className="mt-1 text-zinc-400">
          Your intelligent assistant for content refinement and strategy
        </p>
      </div>

      <div className="grid flex-1 gap-6 lg:grid-cols-4">
        {/* Chat Area */}
        <Card className="flex flex-col border-zinc-800 bg-zinc-900/50 lg:col-span-3">
          <CardHeader className="border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-white">Marketing Co-Pilot</CardTitle>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  <span className="text-xs text-zinc-400">Online</span>
                </div>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      message.role === "user"
                        ? "bg-violet-500"
                        : "bg-zinc-700"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Bot className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`group max-w-[80%] rounded-lg p-3 ${
                      message.role === "user"
                        ? "bg-violet-500/20 text-white"
                        : "bg-zinc-800 text-zinc-200"
                    }`}
                  >
                    <pre className="whitespace-pre-wrap font-sans text-sm">
                      {message.content}
                    </pre>
                    {message.role === "assistant" && (
                      <Button
                        size="icon"
                        variant="ghost"
                        className="mt-2 h-6 w-6 opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-white"
                        onClick={() => handleCopy(message.content)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-700">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="rounded-lg bg-zinc-800 p-3">
                    <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="border-t border-zinc-800 p-4">
            <div className="flex gap-2">
              <Input
                placeholder="Ask anything about your content..."
                className="border-zinc-700 bg-zinc-800 text-white"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <Button
                className="bg-gradient-to-r from-violet-500 to-fuchsia-500"
                onClick={handleSend}
                disabled={isLoading}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickActions.map((action) => (
                <Button
                  key={action.id}
                  variant="outline"
                  className="w-full justify-start border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  onClick={() => handleQuickAction(action.id)}
                >
                  <action.icon className="mr-2 h-4 w-4 text-violet-400" />
                  {action.label}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Suggestions */}
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white">Try asking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestions.map((suggestion, i) => (
                <div
                  key={i}
                  className="cursor-pointer rounded-lg bg-zinc-800/50 p-2 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  onClick={() => setInput(suggestion)}
                >
                  {suggestion}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


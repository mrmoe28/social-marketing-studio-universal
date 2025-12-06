"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Zap,
  Plus,
  Play,
  Pause,
  Clock,
  Calendar,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

interface Topic {
  id: string;
  topic: string;
  platforms: string[];
  priority: number;
  isActive: boolean;
}

const mockTopics: Topic[] = [
  { id: "1", topic: "AI in Marketing", platforms: ["linkedin", "twitter"], priority: 1, isActive: true },
  { id: "2", topic: "Social Media Tips", platforms: ["instagram", "facebook"], priority: 2, isActive: true },
  { id: "3", topic: "Product Updates", platforms: ["linkedin"], priority: 3, isActive: false },
];

export default function AutopilotPage() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"review" | "autonomous">("review");
  const [topics, setTopics] = useState(mockTopics);
  const [postsPerDay, setPostsPerDay] = useState("3");
  const [newTopic, setNewTopic] = useState("");

  const handleToggle = () => {
    setEnabled(!enabled);
    toast.success(enabled ? "Auto-pilot disabled" : "Auto-pilot enabled!");
  };

  const handleAddTopic = () => {
    if (!newTopic.trim()) {
      toast.error("Please enter a topic");
      return;
    }
    setTopics((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        topic: newTopic,
        platforms: ["linkedin", "twitter"],
        priority: prev.length + 1,
        isActive: true,
      },
    ]);
    setNewTopic("");
    toast.success("Topic added!");
  };

  const handleDeleteTopic = (id: string) => {
    setTopics((prev) => prev.filter((t) => t.id !== id));
    toast.success("Topic deleted!");
  };

  const handleToggleTopic = (id: string) => {
    setTopics((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isActive: !t.isActive } : t))
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="gradient-text">Auto-Pilot</span> Engine
          </h1>
          <p className="mt-1 text-zinc-400">
            Automated content generation and scheduling
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge
            className={
              enabled
                ? "bg-green-500/20 text-green-400 border-green-500/50"
                : "bg-zinc-500/20 text-zinc-400 border-zinc-500/50"
            }
          >
            {enabled ? (
              <>
                <Play className="mr-1 h-3 w-3" /> Running
              </>
            ) : (
              <>
                <Pause className="mr-1 h-3 w-3" /> Paused
              </>
            )}
          </Badge>
          <Switch
            checked={enabled}
            onCheckedChange={handleToggle}
            className="data-[state=checked]:bg-violet-500"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Configuration */}
        <Card className="border-zinc-800 bg-zinc-900/50 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Zap className="h-5 w-5 text-violet-400" />
              Configuration
            </CardTitle>
            <CardDescription>
              Set up your automated content engine
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Mode Selection */}
            <div className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
              <Label className="text-white">Operation Mode</Label>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div
                  className={`cursor-pointer rounded-lg border p-4 transition-colors ${
                    mode === "review"
                      ? "border-violet-500 bg-violet-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                  onClick={() => setMode("review")}
                >
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-violet-400" />
                    <span className="font-medium text-white">Review Mode</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">
                    Content goes to queue for approval before posting
                  </p>
                </div>
                <div
                  className={`cursor-pointer rounded-lg border p-4 transition-colors ${
                    mode === "autonomous"
                      ? "border-violet-500 bg-violet-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                  onClick={() => setMode("autonomous")}
                >
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <span className="font-medium text-white">Autonomous</span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">
                    Content is scheduled and posted automatically
                  </p>
                </div>
              </div>
            </div>

            {/* Schedule Settings */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-white">Posts Per Day</Label>
                <Select value={postsPerDay} onValueChange={setPostsPerDay}>
                  <SelectTrigger className="border-zinc-700 bg-zinc-800 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-700 bg-zinc-800">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={n.toString()} className="text-white">
                        {n} posts per day
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Posting Hours</Label>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-zinc-400" />
                  <span className="text-sm text-zinc-300">9:00 AM, 12:00 PM, 5:00 PM</span>
                </div>
              </div>
            </div>

            {/* Topics */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-white">Content Topics</Label>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-zinc-700 text-zinc-300"
                  onClick={handleAddTopic}
                >
                  <Plus className="mr-1 h-4 w-4" />
                  Add Topic
                </Button>
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Enter a new topic..."
                  className="border-zinc-700 bg-zinc-800 text-white"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTopic()}
                />
              </div>

              <div className="space-y-2">
                {topics.map((topic) => (
                  <div
                    key={topic.id}
                    className={`flex items-center justify-between rounded-lg border p-3 ${
                      topic.isActive
                        ? "border-zinc-700 bg-zinc-800/50"
                        : "border-zinc-800 bg-zinc-900/50 opacity-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={topic.isActive}
                        onCheckedChange={() => handleToggleTopic(topic.id)}
                        className="data-[state=checked]:bg-violet-500"
                      />
                      <div>
                        <p className="font-medium text-white">{topic.topic}</p>
                        <div className="flex gap-1 mt-1">
                          {topic.platforms.map((p) => (
                            <Badge
                              key={p}
                              variant="outline"
                              className="text-xs border-zinc-600 text-zinc-400"
                            >
                              {p}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-zinc-400 hover:text-white"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-400 hover:text-red-300"
                        onClick={() => handleDeleteTopic(topic.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats & Queue */}
        <div className="space-y-6">
          {/* Stats */}
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Posts Generated</span>
                <span className="font-semibold text-white">156</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Posts Published</span>
                <span className="font-semibold text-white">142</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">In Queue</span>
                <span className="font-semibold text-white">14</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Avg. Engagement</span>
                <span className="font-semibold text-green-400">+23%</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { action: "Post scheduled", topic: "AI Tips", status: "success" },
                { action: "Content generated", topic: "Marketing", status: "success" },
                { action: "Awaiting review", topic: "Product Update", status: "pending" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-2">
                  {activity.status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-green-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 text-yellow-400" />
                  )}
                  <div>
                    <p className="text-sm text-white">{activity.action}</p>
                    <p className="text-xs text-zinc-500">{activity.topic}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Clock,
  Edit,
  Trash2,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Send,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Plus,
  Filter,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const platformIcons = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
};

const platformColors = {
  linkedin: "#0A66C2",
  twitter: "#000000",
  instagram: "#E4405F",
  facebook: "#1877F2",
  youtube: "#FF0000",
};

// Mock data for demonstration
const mockPosts = [
  {
    id: "1",
    content: "🚀 Just launched our new AI-powered marketing tool! Here's how it can help you 10x your content creation...\n\n#marketing #AI #startup",
    platform: "linkedin",
    scheduledTime: new Date(Date.now() + 3600000).toISOString(),
    status: "scheduled",
    imageUrl: null,
  },
  {
    id: "2",
    content: "The future of content creation is here. Our AI assistant just helped me create 50 posts in 10 minutes. 🤯\n\n#productivity",
    platform: "twitter",
    scheduledTime: new Date(Date.now() + 7200000).toISOString(),
    status: "scheduled",
    imageUrl: null,
  },
  {
    id: "3",
    content: "Behind the scenes of our product development process. Swipe to see how we built this! ➡️",
    platform: "instagram",
    scheduledTime: null,
    status: "draft",
    imageUrl: null,
  },
  {
    id: "4",
    content: "We hit 10,000 users! 🎉 Thank you to everyone who believed in us from day one.",
    platform: "facebook",
    scheduledTime: new Date(Date.now() - 86400000).toISOString(),
    status: "posted",
    imageUrl: null,
  },
];

export default function PostsPage() {
  const [posts] = useState(mockPosts);
  const [activeTab, setActiveTab] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "posted":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      case "draft":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "failed":
        return "bg-red-500/20 text-red-400 border-red-500/50";
      default:
        return "bg-zinc-500/20 text-zinc-400 border-zinc-500/50";
    }
  };

  const filteredPosts = posts.filter((post) => {
    if (activeTab === "all") return true;
    return post.status === activeTab;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="gradient-text">Post</span> Management
          </h1>
          <p className="mt-1 text-zinc-400">
            Schedule, manage, and track your social media posts
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-zinc-700 text-zinc-300">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button className="bg-gradient-to-r from-violet-500 to-fuchsia-500">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Scheduled", count: 5, icon: Clock, color: "text-blue-400" },
          { label: "Posted", count: 23, icon: CheckCircle2, color: "text-green-400" },
          { label: "Drafts", count: 3, icon: Edit, color: "text-yellow-400" },
          { label: "Failed", count: 1, icon: XCircle, color: "text-red-400" },
        ].map((stat) => (
          <Card key={stat.label} className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.count}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Posts List */}
      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-zinc-800">
              <TabsTrigger value="all">All Posts</TabsTrigger>
              <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
              <TabsTrigger value="posted">Posted</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons];
              const platformColor = platformColors[post.platform as keyof typeof platformColors];

              return (
                <div
                  key={post.id}
                  className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 transition-colors hover:border-zinc-700"
                >
                  {/* Platform Icon */}
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${platformColor}20` }}
                  >
                    <PlatformIcon className="h-5 w-5" style={{ color: platformColor }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge className={getStatusColor(post.status)}>
                        {post.status}
                      </Badge>
                      {post.scheduledTime && (
                        <span className="flex items-center text-sm text-zinc-400">
                          <Calendar className="mr-1 h-3 w-3" />
                          {new Date(post.scheduledTime).toLocaleDateString()}{" "}
                          {new Date(post.scheduledTime).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      )}
                    </div>
                    <p className="line-clamp-2 text-sm text-zinc-300">
                      {post.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-zinc-400 hover:bg-zinc-800"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="border-zinc-700 bg-zinc-800"
                    >
                      <DropdownMenuItem className="text-zinc-300 hover:bg-zinc-700">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      {post.status === "draft" && (
                        <DropdownMenuItem className="text-zinc-300 hover:bg-zinc-700">
                          <Clock className="mr-2 h-4 w-4" />
                          Schedule
                        </DropdownMenuItem>
                      )}
                      {post.status === "scheduled" && (
                        <DropdownMenuItem className="text-zinc-300 hover:bg-zinc-700">
                          <Send className="mr-2 h-4 w-4" />
                          Post Now
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-red-400 hover:bg-zinc-700">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              );
            })}

            {filteredPosts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
                <Calendar className="mb-3 h-10 w-10" />
                <p>No posts found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  CheckCircle2,
  XCircle,
  ExternalLink,
  RefreshCw,
  Unlink,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { signIn } from "next-auth/react";

const platforms = [
  {
    id: "google",
    name: "Google / YouTube",
    description: "Connect to post videos and shorts",
    icon: Youtube,
    color: "#FF0000",
    bgColor: "#FF000020",
    connected: false,
    profile: null,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Share professional updates and articles",
    icon: Linkedin,
    color: "#0A66C2",
    bgColor: "#0A66C220",
    connected: true,
    profile: {
      name: "John Doe",
      username: "@johndoe",
      image: null,
    },
  },
  {
    id: "twitter",
    name: "Twitter / X",
    description: "Post tweets and threads",
    icon: Twitter,
    color: "#000000",
    bgColor: "#00000020",
    connected: false,
    profile: null,
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Share posts to your page or profile",
    icon: Facebook,
    color: "#1877F2",
    bgColor: "#1877F220",
    connected: false,
    profile: null,
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Share photos, reels, and stories",
    icon: Instagram,
    color: "#E4405F",
    bgColor: "#E4405F20",
    connected: false,
    profile: null,
  },
];

export default function AccountsPage() {
  const handleConnect = (platformId: string) => {
    signIn(platformId);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          <span className="gradient-text">Connected</span> Accounts
        </h1>
        <p className="mt-1 text-zinc-400">
          Connect your social media accounts to enable posting
        </p>
      </div>

      {/* Connection Status */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20">
              <CheckCircle2 className="h-6 w-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">1</p>
              <p className="text-sm text-zinc-400">Connected</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-500/20">
              <XCircle className="h-6 w-6 text-zinc-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">4</p>
              <p className="text-sm text-zinc-400">Not Connected</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20">
              <RefreshCw className="h-6 w-6 text-violet-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">0</p>
              <p className="text-sm text-zinc-400">Need Refresh</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Cards */}
      <div className="space-y-4">
        {platforms.map((platform) => (
          <Card key={platform.id} className="border-zinc-800 bg-zinc-900/50">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                {/* Platform Icon */}
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{ backgroundColor: platform.bgColor }}
                >
                  <platform.icon
                    className="h-7 w-7"
                    style={{ color: platform.color }}
                  />
                </div>

                {/* Platform Info */}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{platform.name}</h3>
                    <Badge
                      variant="outline"
                      className={
                        platform.connected
                          ? "border-green-500/50 bg-green-500/20 text-green-400"
                          : "border-zinc-600 text-zinc-400"
                      }
                    >
                      {platform.connected ? "Connected" : "Not Connected"}
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-400">{platform.description}</p>

                  {/* Connected Profile */}
                  {platform.connected && platform.profile && (
                    <div className="mt-3 flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={platform.profile.image || ""} />
                        <AvatarFallback className="bg-zinc-700 text-xs">
                          {platform.profile.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-zinc-300">
                        {platform.profile.name}
                      </span>
                      <span className="text-sm text-zinc-500">
                        {platform.profile.username}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {platform.connected ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                    >
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Refresh
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-500/50 text-red-400 hover:bg-red-500/20"
                    >
                      <Unlink className="mr-2 h-4 w-4" />
                      Disconnect
                    </Button>
                  </>
                ) : (
                  <Button
                    className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white"
                    onClick={() => handleConnect(platform.id)}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Connect
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Setup Guide */}
      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-white">Need Help Connecting?</CardTitle>
          <CardDescription>
            Follow our setup guides to connect your accounts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
            <h4 className="mb-2 font-medium text-white">Google / YouTube (Recommended)</h4>
            <ol className="list-inside list-decimal space-y-1 text-sm text-zinc-400">
              <li>Go to Google Cloud Console</li>
              <li>Create a new project or select existing</li>
              <li>Enable YouTube Data API v3</li>
              <li>Create OAuth 2.0 credentials</li>
              <li>Add redirect URI: http://localhost:3000/api/auth/callback/google</li>
              <li>Copy Client ID and Client Secret to .env file</li>
            </ol>
          </div>
          <p className="text-sm text-zinc-500">
            For other platforms, check the documentation for specific setup instructions.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}


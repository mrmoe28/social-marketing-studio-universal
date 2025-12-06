"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Settings,
  Key,
  Database,
  Bell,
  Palette,
  Shield,
  Zap,
  Save,
  ExternalLink,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [llmUrl, setLlmUrl] = useState("http://localhost:1234/v1");
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          <span className="gradient-text">App</span> Settings
        </h1>
        <p className="mt-1 text-zinc-400">
          Configure your application preferences and integrations
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-zinc-900">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="llm">LLM Config</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Settings className="h-5 w-5 text-violet-400" />
                General Settings
              </CardTitle>
              <CardDescription>
                Basic application preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-white">Dark Mode</Label>
                  <p className="text-sm text-zinc-400">
                    Use dark theme for the application
                  </p>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                  className="data-[state=checked]:bg-violet-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-white">Notifications</Label>
                  <p className="text-sm text-zinc-400">
                    Receive notifications for scheduled posts
                  </p>
                </div>
                <Switch
                  checked={notifications}
                  onCheckedChange={setNotifications}
                  className="data-[state=checked]:bg-violet-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-white">Auto-save Drafts</Label>
                  <p className="text-sm text-zinc-400">
                    Automatically save content while editing
                  </p>
                </div>
                <Switch
                  checked={autoSave}
                  onCheckedChange={setAutoSave}
                  className="data-[state=checked]:bg-violet-500"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* LLM Configuration */}
        <TabsContent value="llm" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Zap className="h-5 w-5 text-violet-400" />
                LLM Configuration
              </CardTitle>
              <CardDescription>
                Configure your local LLM connection (LM Studio)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">LLM Base URL</Label>
                <div className="flex gap-2">
                  <Input
                    value={llmUrl}
                    onChange={(e) => setLlmUrl(e.target.value)}
                    className="border-zinc-700 bg-zinc-800 text-white"
                    placeholder="http://localhost:1234/v1"
                  />
                  <Button variant="outline" className="border-zinc-700 text-zinc-300">
                    Test
                  </Button>
                </div>
                <p className="text-xs text-zinc-500">
                  Default: http://localhost:1234/v1 (LM Studio)
                </p>
              </div>

              <div className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="font-medium text-white">LM Studio Setup</h4>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                    Recommended
                  </Badge>
                </div>
                <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-400">
                  <li>Download LM Studio from lmstudio.ai</li>
                  <li>Load a model (Llama 3, Mistral 7B recommended)</li>
                  <li>Start the local server (default port 1234)</li>
                  <li>Ensure the server is running before generating content</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Keys */}
        <TabsContent value="api" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Key className="h-5 w-5 text-violet-400" />
                API Keys
              </CardTitle>
              <CardDescription>
                Configure external service integrations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Stock Photo APIs */}
              <div className="space-y-4">
                <h4 className="font-medium text-white">Stock Photo Services</h4>
                
                {[
                  { name: "Unsplash", env: "UNSPLASH_ACCESS_KEY", connected: false },
                  { name: "Pexels", env: "PEXELS_API_KEY", connected: false },
                  { name: "Pixabay", env: "PIXABAY_API_KEY", connected: false },
                ].map((service) => (
                  <div key={service.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-zinc-800">
                        {service.connected ? (
                          <CheckCircle2 className="h-4 w-4 text-green-400" />
                        ) : (
                          <XCircle className="h-4 w-4 text-zinc-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm text-white">{service.name}</p>
                        <p className="text-xs text-zinc-500">{service.env}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-zinc-700 text-zinc-300"
                    >
                      <ExternalLink className="mr-2 h-3 w-3" />
                      Get Key
                    </Button>
                  </div>
                ))}
              </div>

              {/* Image Generation */}
              <div className="space-y-4">
                <h4 className="font-medium text-white">Image Generation</h4>
                <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                    <span className="font-medium text-green-400">Pollinations AI</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                      Free
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-400">
                    No API key required. Free unlimited image generation.
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-zinc-800">
                      <XCircle className="h-4 w-4 text-zinc-500" />
                    </div>
                    <div>
                      <p className="text-sm text-white">Google Imagen 3</p>
                      <p className="text-xs text-zinc-500">Optional, premium quality</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-zinc-700 text-zinc-300"
                  >
                    <ExternalLink className="mr-2 h-3 w-3" />
                    Get Key
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Database */}
        <TabsContent value="database" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Database className="h-5 w-5 text-violet-400" />
                Database
              </CardTitle>
              <CardDescription>
                Database management and backup options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg border border-zinc-700 bg-zinc-800/50 p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-medium text-white">SQLite Database</h4>
                    <p className="text-sm text-zinc-400">prisma/dev.db</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                    Connected
                  </Badge>
                </div>
                <div className="grid gap-4 sm:grid-cols-3 text-center">
                  <div className="rounded bg-zinc-900 p-3">
                    <p className="text-2xl font-bold text-white">156</p>
                    <p className="text-xs text-zinc-400">Posts</p>
                  </div>
                  <div className="rounded bg-zinc-900 p-3">
                    <p className="text-2xl font-bold text-white">42</p>
                    <p className="text-xs text-zinc-400">Templates</p>
                  </div>
                  <div className="rounded bg-zinc-900 p-3">
                    <p className="text-2xl font-bold text-white">5</p>
                    <p className="text-xs text-zinc-400">Connections</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="border-zinc-700 text-zinc-300">
                  Export Data
                </Button>
                <Button variant="outline" className="border-zinc-700 text-zinc-300">
                  Import Data
                </Button>
                <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/20">
                  Reset Database
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          className="bg-gradient-to-r from-violet-500 to-fuchsia-500"
          onClick={handleSave}
        >
          <Save className="mr-2 h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}


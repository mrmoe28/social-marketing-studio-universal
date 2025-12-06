"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Upload,
  Sparkles,
  Heart,
  Download,
  Trash2,
  Grid,
  List,
  ImageIcon,
  Wand2,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

// Mock images for demonstration
const mockImages = [
  { id: "1", url: "https://picsum.photos/400/400?random=1", source: "generated", isFavorite: true },
  { id: "2", url: "https://picsum.photos/400/400?random=2", source: "unsplash", isFavorite: false },
  { id: "3", url: "https://picsum.photos/400/400?random=3", source: "pexels", isFavorite: false },
  { id: "4", url: "https://picsum.photos/400/400?random=4", source: "generated", isFavorite: true },
  { id: "5", url: "https://picsum.photos/400/400?random=5", source: "upload", isFavorite: false },
  { id: "6", url: "https://picsum.photos/400/400?random=6", source: "pixabay", isFavorite: false },
];

export default function LibraryPage() {
  const [images] = useState(mockImages);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [generatePrompt, setGeneratePrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!generatePrompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      toast.success("Image generated successfully!");
      setIsGenerating(false);
    }, 2000);
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case "generated":
        return "bg-violet-500/20 text-violet-400 border-violet-500/50";
      case "unsplash":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      case "pexels":
        return "bg-orange-500/20 text-orange-400 border-orange-500/50";
      case "pixabay":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      default:
        return "bg-zinc-500/20 text-zinc-400 border-zinc-500/50";
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="gradient-text">Image</span> Library
          </h1>
          <p className="mt-1 text-zinc-400">
            Generate, search, and manage your marketing images
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            className={viewMode === "grid" ? "bg-violet-500" : "border-zinc-700"}
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            className={viewMode === "list" ? "bg-violet-500" : "border-zinc-700"}
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="library" className="space-y-6">
        <TabsList className="bg-zinc-900">
          <TabsTrigger value="library">My Library</TabsTrigger>
          <TabsTrigger value="generate">AI Generate</TabsTrigger>
          <TabsTrigger value="stock">Stock Photos</TabsTrigger>
        </TabsList>

        {/* Library Tab */}
        <TabsContent value="library" className="space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <Input
              placeholder="Search images..."
              className="border-zinc-700 bg-zinc-800 pl-10 text-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { label: "Total Images", value: 156, icon: ImageIcon },
              { label: "AI Generated", value: 42, icon: Sparkles },
              { label: "Favorites", value: 23, icon: Heart },
              { label: "Stock Photos", value: 91, icon: Download },
            ].map((stat) => (
              <Card key={stat.label} className="border-zinc-800 bg-zinc-900/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <stat.icon className="h-8 w-8 text-violet-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-zinc-400">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((image) => (
              <Card
                key={image.id}
                className="group overflow-hidden border-zinc-800 bg-zinc-900/50"
              >
                <div className="relative aspect-square">
                  <img
                    src={image.url}
                    alt=""
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 transition-opacity group-hover:opacity-100">
                    <Badge className={getSourceColor(image.source)}>
                      {image.source}
                    </Badge>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-white hover:bg-white/20"
                      >
                        <Heart
                          className={`h-4 w-4 ${image.isFavorite ? "fill-red-500 text-red-500" : ""}`}
                        />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-white hover:bg-white/20"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-white hover:bg-white/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Generate Tab */}
        <TabsContent value="generate" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Wand2 className="h-5 w-5 text-violet-400" />
                AI Image Generator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Input
                  placeholder="Describe the image you want to generate..."
                  className="border-zinc-700 bg-zinc-800 text-white"
                  value={generatePrompt}
                  onChange={(e) => setGeneratePrompt(e.target.value)}
                />
                <p className="text-xs text-zinc-500">
                  Powered by Pollinations AI (free, no API key required)
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Product showcase", "Team collaboration", "Success story", "Innovation", "Growth chart"].map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    className="border-zinc-700 text-zinc-400 hover:bg-zinc-800"
                    onClick={() => setGeneratePrompt(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>

              <Button
                className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>Generating...</>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Image
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stock Photos Tab */}
        <TabsContent value="stock" className="space-y-6">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">Search Stock Photos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  placeholder="Search Unsplash, Pexels, Pixabay..."
                  className="border-zinc-700 bg-zinc-800 pl-10 text-white"
                />
              </div>

              <div className="flex flex-wrap gap-4">
                {["Unsplash", "Pexels", "Pixabay"].map((source) => (
                  <Button
                    key={source}
                    variant="outline"
                    className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    {source}
                  </Button>
                ))}
              </div>

              <p className="text-sm text-zinc-500">
                Connect your API keys in Settings to enable stock photo search
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


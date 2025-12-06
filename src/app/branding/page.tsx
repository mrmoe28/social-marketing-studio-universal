"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Plus,
  Star,
  Edit,
  Trash2,
  Check,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

interface BrandTemplate {
  id: string;
  name: string;
  companyName: string;
  companyHandle: string;
  textColor: string;
  bgColor: string;
  isDefault: boolean;
}

const mockTemplates: BrandTemplate[] = [
  {
    id: "1",
    name: "Main Brand",
    companyName: "Acme Corp",
    companyHandle: "@acmecorp",
    textColor: "#1F2937",
    bgColor: "#ffffff",
    isDefault: true,
  },
  {
    id: "2",
    name: "Dark Mode",
    companyName: "Acme Corp",
    companyHandle: "@acmecorp",
    textColor: "#ffffff",
    bgColor: "#1F2937",
    isDefault: false,
  },
];

export default function BrandingPage() {
  const [templates, setTemplates] = useState(mockTemplates);
  const [editingTemplate, setEditingTemplate] = useState<BrandTemplate | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    companyHandle: "",
    textColor: "#1F2937",
    bgColor: "#ffffff",
  });

  const handleCreate = () => {
    setIsCreating(true);
    setEditingTemplate(null);
    setFormData({
      name: "",
      companyName: "",
      companyHandle: "",
      textColor: "#1F2937",
      bgColor: "#ffffff",
    });
  };

  const handleEdit = (template: BrandTemplate) => {
    setEditingTemplate(template);
    setIsCreating(false);
    setFormData({
      name: template.name,
      companyName: template.companyName,
      companyHandle: template.companyHandle,
      textColor: template.textColor,
      bgColor: template.bgColor,
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.companyName) {
      toast.error("Please fill in required fields");
      return;
    }

    if (editingTemplate) {
      setTemplates((prev) =>
        prev.map((t) =>
          t.id === editingTemplate.id
            ? { ...t, ...formData }
            : t
        )
      );
      toast.success("Template updated!");
    } else {
      setTemplates((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          ...formData,
          isDefault: prev.length === 0,
        },
      ]);
      toast.success("Template created!");
    }

    setIsCreating(false);
    setEditingTemplate(null);
  };

  const handleSetDefault = (id: string) => {
    setTemplates((prev) =>
      prev.map((t) => ({ ...t, isDefault: t.id === id }))
    );
    toast.success("Default template updated!");
  };

  const handleDelete = (id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    toast.success("Template deleted!");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            <span className="gradient-text">Brand</span> Templates
          </h1>
          <p className="mt-1 text-zinc-400">
            Create consistent branding across all your posts
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-violet-500 to-fuchsia-500"
          onClick={handleCreate}
        >
          <Plus className="mr-2 h-4 w-4" />
          New Template
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Templates List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Your Templates</h2>
          {templates.map((template) => (
            <Card
              key={template.id}
              className={`border-zinc-800 bg-zinc-900/50 ${
                editingTemplate?.id === template.id
                  ? "ring-2 ring-violet-500"
                  : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {/* Color Preview */}
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-600 text-lg font-bold"
                      style={{
                        backgroundColor: template.bgColor,
                        color: template.textColor,
                      }}
                    >
                      {template.companyName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-white">
                          {template.name}
                        </h3>
                        {template.isDefault && (
                          <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/50">
                            <Star className="mr-1 h-3 w-3" />
                            Default
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-zinc-400">
                        {template.companyName}
                      </p>
                      <p className="text-sm text-zinc-500">
                        {template.companyHandle}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    {!template.isDefault && (
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-zinc-400 hover:text-white"
                        onClick={() => handleSetDefault(template.id)}
                      >
                        <Star className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-zinc-400 hover:text-white"
                      onClick={() => handleEdit(template)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => handleDelete(template.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {templates.length === 0 && (
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardContent className="flex flex-col items-center justify-center py-12 text-zinc-500">
                <Palette className="mb-3 h-10 w-10" />
                <p>No templates yet</p>
                <p className="text-sm">Create your first brand template</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Edit/Create Form */}
        {(isCreating || editingTemplate) && (
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader>
              <CardTitle className="text-white">
                {editingTemplate ? "Edit Template" : "Create Template"}
              </CardTitle>
              <CardDescription>
                Configure your brand settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-white">Template Name *</Label>
                <Input
                  placeholder="e.g., Main Brand"
                  className="border-zinc-700 bg-zinc-800 text-white"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Company Name *</Label>
                <Input
                  placeholder="Your company name"
                  className="border-zinc-700 bg-zinc-800 text-white"
                  value={formData.companyName}
                  onChange={(e) =>
                    setFormData({ ...formData, companyName: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Social Handle</Label>
                <Input
                  placeholder="@yourhandle"
                  className="border-zinc-700 bg-zinc-800 text-white"
                  value={formData.companyHandle}
                  onChange={(e) =>
                    setFormData({ ...formData, companyHandle: e.target.value })
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-white">Text Color</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={formData.textColor}
                      onChange={(e) =>
                        setFormData({ ...formData, textColor: e.target.value })
                      }
                      className="h-10 w-10 cursor-pointer rounded border border-zinc-700 bg-zinc-800"
                    />
                    <Input
                      value={formData.textColor}
                      onChange={(e) =>
                        setFormData({ ...formData, textColor: e.target.value })
                      }
                      className="border-zinc-700 bg-zinc-800 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Background Color</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={formData.bgColor}
                      onChange={(e) =>
                        setFormData({ ...formData, bgColor: e.target.value })
                      }
                      className="h-10 w-10 cursor-pointer rounded border border-zinc-700 bg-zinc-800"
                    />
                    <Input
                      value={formData.bgColor}
                      onChange={(e) =>
                        setFormData({ ...formData, bgColor: e.target.value })
                      }
                      className="border-zinc-700 bg-zinc-800 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Company Logo</Label>
                <Button
                  variant="outline"
                  className="w-full border-dashed border-zinc-700 text-zinc-400"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Logo
                </Button>
              </div>

              {/* Preview */}
              <div className="space-y-2">
                <Label className="text-white">Preview</Label>
                <div
                  className="rounded-lg border border-zinc-600 p-4"
                  style={{ backgroundColor: formData.bgColor }}
                >
                  <p
                    className="text-lg font-semibold"
                    style={{ color: formData.textColor }}
                  >
                    {formData.companyName || "Company Name"}
                  </p>
                  <p
                    className="text-sm opacity-70"
                    style={{ color: formData.textColor }}
                  >
                    {formData.companyHandle || "@handle"}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-zinc-700 text-zinc-300"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingTemplate(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"
                  onClick={handleSave}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Save Template
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}


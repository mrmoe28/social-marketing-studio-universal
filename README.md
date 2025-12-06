# Social Marketing Studio Universal

A modern, AI-powered social media content generation and scheduling platform built with Next.js 14, TypeScript, and Tailwind CSS.

![Social Marketing Studio](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-7.0-2D3748?style=flat-square&logo=prisma)

## ✨ Features

### 🤖 AI-Powered Content Generation
- **Local LLM Integration** - Works with LM Studio (OpenAI-compatible API)
- **Marketing Psychology** - AIDA, PAS, BAB, 4Ps, FOMO frameworks
- **Platform-Specific Optimization** - Tailored content for LinkedIn, Twitter, Instagram, Facebook, YouTube
- **Viral Potential Analysis** - Score your content before posting

### 📅 Post Scheduling & Management
- **Visual Calendar** - See all scheduled posts at a glance
- **Multi-Platform Posting** - Schedule across multiple platforms simultaneously
- **Draft System** - Save and refine content before scheduling
- **Post Status Tracking** - Monitor scheduled, posted, and failed posts

### 🔐 Multi-Platform OAuth
- Google/YouTube
- Twitter/X
- LinkedIn
- Facebook
- Instagram (via Facebook)
- TikTok

### 🎨 Image Generation & Library
- **AI Image Generation** - Pollinations AI (free, no API key required)
- **Stock Photo Search** - Unsplash, Pexels, Pixabay integration
- **Image Library** - Save, organize, and reuse images
- **Collections** - Group images for easy access

### 🔄 Content Multiplier
- Transform one piece of content into platform-optimized versions
- Automatic adaptation for each platform's best practices
- Batch scheduling capabilities

### 🎯 Brand Templates
- Company branding presets
- Color schemes and logos
- Consistent brand voice across platforms

### 🚀 Auto-Pilot Engine
- **Review Mode** - Content goes to queue for approval
- **Autonomous Mode** - Fully automated posting
- Topic-based content generation
- Optimal posting time calculation

### 💬 AI Co-Pilot
- Interactive content refinement
- Hook generation variations
- Hashtag suggestions
- Strategy consultation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0 + shadcn/ui
- **Database**: SQLite (Prisma ORM)
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **AI/LLM**: LM Studio (local) / OpenAI-compatible
- **Image Generation**: Pollinations AI (free)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- LM Studio (for AI content generation)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mrmoe28/social-marketing-studio-universal.git
   cd social-marketing-studio-universal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Configure your `.env` file:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-here"
   
   # LLM Configuration
   LLM_BASE_URL="http://localhost:1234/v1"
   LLM_API_KEY="lm-studio"
   
   # OAuth (optional)
   GOOGLE_CLIENT_ID=""
   GOOGLE_CLIENT_SECRET=""
   ```

4. **Initialize database**
   ```bash
   npx prisma db push
   ```

5. **Start LM Studio**
   - Download from [lmstudio.ai](https://lmstudio.ai)
   - Load a model (Llama 3, Mistral 7B recommended)
   - Start the local server on port 1234

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open the app**
   Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
social-marketing-studio-universal/
├── prisma/
│   └── schema.prisma       # Database schema
├── src/
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── (pages)/        # App pages
│   │   └── layout.tsx      # Root layout
│   ├── components/
│   │   ├── layout/         # Layout components
│   │   ├── providers/      # Context providers
│   │   └── ui/             # shadcn/ui components
│   └── lib/
│       ├── auth.ts         # NextAuth config
│       ├── db.ts           # Prisma client
│       ├── llm.ts          # LLM utilities
│       └── image-generation.ts
├── public/
└── ...config files
```

## 🔧 Configuration

### LLM Setup (LM Studio)

1. Download LM Studio from [lmstudio.ai](https://lmstudio.ai)
2. Load a compatible model:
   - Llama 3 8B (recommended)
   - Mistral 7B
   - Any OpenAI-compatible model
3. Start the local server (default: port 1234)
4. The app will automatically connect

### OAuth Setup (Optional)

For social media posting, configure OAuth:

1. **Google/YouTube**: [Google Cloud Console](https://console.cloud.google.com/)
2. **Twitter/X**: [Twitter Developer Portal](https://developer.twitter.com/)
3. **LinkedIn**: [LinkedIn Developers](https://www.linkedin.com/developers/)
4. **Facebook/Instagram**: [Meta for Developers](https://developers.facebook.com/)

## 📝 API Reference

### Generate Content

```typescript
POST /api/generate
{
  topic: string,
  platform: "linkedin" | "twitter" | "instagram" | "facebook" | "youtube",
  companyName?: string,
  framework?: "AIDA" | "PAS" | "BAB" | "4Ps" | "FOMO",
  useMarketingEnhancement?: boolean
}
```

### Copilot Chat

```typescript
POST /api/copilot
{
  message: string,
  context?: {
    currentDraft?: string,
    platform?: string
  },
  conversationHistory?: Array<{role: string, content: string}>
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [LM Studio](https://lmstudio.ai) for local LLM capabilities
- [Pollinations AI](https://pollinations.ai) for free image generation
- [shadcn/ui](https://ui.shadcn.com) for beautiful UI components
- [Vercel](https://vercel.com) for Next.js framework

---

Built with ❤️ for content creators and marketers

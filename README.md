# Simple Admin Dashboard

Admin dashboard สำหรับจัดการระบบ พัฒนาด้วย Next.js 16 และ shadcn/ui

## Features

- ✅ Login page with default credentials
- ✅ Responsive sidebar with toggle functionality
- ✅ Dynamic page title in header
- ✅ Dashboard with revenue and user statistics
- ✅ Settings page with profile and notification settings
- ✅ Modern UI with Tailwind CSS and shadcn/ui components
- 🔄 Supabase authentication (coming soon)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Package Manager:** Bun

## Getting Started

### Prerequisites

- Node.js 20.9.0+ (LTS) or Bun
- npm, yarn, pnpm, or bun

### Installation

```bash
# Fork the repository on GitHub first, then clone your fork
git clone https://github.com/YOUR_USERNAME/simple-admin-dashboard.git
cd simple-admin-dashboard

# Install dependencies
bun install
# or
npm install
```

> **Tip:** Click the "Fork" button at the top right of the GitHub repository page to create your own copy.

### Development

```bash
bun dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the login page.

### Default Login Credentials

- **Email:** admin@example.com
- **Password:** password123

> Note: Authentication is currently a placeholder. Supabase authentication with cookies will be implemented soon.

## Project Structure

```
app/
├── (admin)/
│   ├── dashboard/       # Dashboard page
│   ├── settings/        # Settings page
│   └── layout.tsx       # Admin layout with sidebar
├── login/
│   └── page.tsx         # Login page
└── page.tsx             # Root page (redirects to login)
components/
├── layout/
│   ├── header.tsx       # Header with toggle and user menu
│   └── sidebar.tsx      # Sidebar navigation
└── ui/                  # shadcn/ui components
```

## Available Pages

- `/` - Redirects to login page
- `/login` - Login page (default credentials provided)
- `/dashboard` - Dashboard with statistics
- `/settings` - User settings and preferences
- `/products` - Products page (coming soon)

## Customization

### Adding New Pages

1. Create a new folder in `app/(admin)/`
2. Add `page.tsx` file
3. Update `pageNames` in `app/(admin)/layout.tsx`
4. Add navigation link in `components/layout/sidebar.tsx`

### Changing Page Titles

Edit the `pageNames` object in `app/(admin)/layout.tsx`:

```typescript
const pageNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/settings": "Settings",
  "/your-page": "Your Page Name",
};
```

## Deploy

Deploy easily on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## License

MIT

# Moving Bharat - B2B Logistics Marketplace

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-2.0-green)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-blue)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

Moving Bharat is a barebones B2B logistics marketplace that connects shippers (enterprises) with providers (logistics companies, cargo services, packers & movers, contractors, vehicle owners) via simple load listings and WhatsApp connections.

## 🚀 Features

- **Simple Load Listings**: Post cargo requirements with origin, destination, weight, and timeline
- **WhatsApp Integration**: Connect directly with providers via WhatsApp for quick negotiations
- **Mobile-First Design**: Progressive Web App that works seamlessly on mobile devices
- **Role-Based Access**: Separate interfaces for shippers and providers
- **Secure Authentication**: Mobile OTP verification via Supabase Auth
- **Indian Market Focus**: Built specifically for India's logistics sector
- **Data Privacy Compliant**: Follows DPDP Act guidelines

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Supabase (Auth, Database, Storage)
- **Forms**: React Hook Form + Zod validation
- **State Management**: Tanstack Query
- **PWA**: Progressive Web App with offline capabilities

## 📱 Theme Colors

- **Primary Orange**: `#FF6600`
- **Secondary Blue**: `#003366`
- **Background**: `#F5F5F5`

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### 1. Clone and Setup

```bash
git clone <repository-url>
cd moving-bharat
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup

Run the migration to set up the database schema:

```bash
# Install Supabase CLI if you haven't already
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your_project_ref

# Run migrations
supabase db push
```

Alternatively, you can run the SQL from `supabase/migrations/20250120000000_initial_schema.sql` directly in your Supabase SQL editor.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📊 Database Schema

### Tables

1. **users**
   - `id` (UUID, Primary Key)
   - `phone` (Text, Unique)
   - `role` (Text: 'shipper' | 'provider')
   - `created_at`, `updated_at` (Timestamps)

2. **profiles**
   - `user_id` (UUID, Foreign Key to users)
   - `gst` (Text, Optional)
   - `location` (Text)
   - `services` (Text Array)
   - `whatsapp_number` (Text)
   - `company_name` (Text, Optional)

3. **listings**
   - `id` (UUID, Primary Key)
   - `shipper_id` (UUID, Foreign Key to users)
   - `origin`, `destination` (Text)
   - `cargo_type` (Text)
   - `weight` (Decimal)
   - `timeline` (Text: 'spot' | 'contract')
   - `description`, `requirements` (Text, Optional)

### Row Level Security (RLS)

- Users can only access their own data
- Profiles are publicly viewable for browsing
- Listings are publicly viewable
- Only shippers can create and manage listings

## 🔐 Authentication

The app uses Supabase Auth with mobile OTP verification:

- Users register with their phone number
- OTP sent via SMS for verification
- Role-based access (shipper/provider)
- Secure session management

## 📱 PWA Features

- Installable on mobile devices
- Offline-capable
- Responsive design
- Native app-like experience

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Manual Deployment

```bash
npm run build
npm start
```

## 📁 Project Structure

```
moving-bharat/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── auth/           # Authentication pages
│   │   ├── listings/       # Listings pages
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── components/         # Reusable components
│   │   └── ui/            # shadcn/ui components
│   ├── lib/               # Utilities and configurations
│   │   ├── auth.ts        # Auth utilities
│   │   ├── supabase.ts    # Supabase client
│   │   └── database.types.ts # TypeScript types
│   └── types/             # Additional TypeScript types
├── supabase/
│   └── migrations/        # Database migrations
├── public/               # Static assets
│   └── manifest.json     # PWA manifest
└── .env.example         # Environment variables template
```

## 🎯 Key Features Implementation

### User Registration & Profiles
- [ ] Mobile OTP authentication
- [ ] Role selection (shipper/provider)
- [ ] Profile completion with GST, location, services
- [ ] WhatsApp number integration

### Load Listings
- [ ] Create listings with cargo details
- [ ] Browse and filter listings
- [ ] WhatsApp connection links
- [ ] Listing management for shippers

### PWA & Mobile Experience
- [ ] Install prompt
- [ ] Offline functionality
- [ ] Responsive design
- [ ] Native app-like experience

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint

# Database
supabase start          # Start local Supabase
supabase db reset       # Reset local database
supabase studio         # Open Supabase dashboard

# Type checking
npm run type-check      # Run TypeScript check
```

## 📈 Performance Optimizations

- Server-side rendering for listings
- Image optimization with Next.js
- Efficient database queries with indexes
- PWA caching strategies
- Mobile-first responsive design

## 🔒 Security Features

- Row Level Security (RLS) on all tables
- Input validation with Zod schemas
- Secure authentication flow
- Data privacy compliance (DPDP Act)
- Environment variable protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Email: support@movingbharat.com
- Documentation: [Link to docs]

---

**Moving Bharat** - Fast Forward India's Logistics Sector 🚛

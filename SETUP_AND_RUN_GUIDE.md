# 🚀 PORTFOLIO SETUP & RUN GUIDE

## ✅ CHANGES COMPLETED

I've updated your portfolio with:

### 1. **Database Schema** (`shared/schema.ts`)
✅ Created 7 new tables:
- `portfolio_info` - Your personal details
- `skills` - Technical skills
- `experience` - Work experience
- `education` - Education info
- `projects` - Portfolio projects
- `certifications` - Certifications
- `contacts` - Contact form submissions (already existed)

### 2. **Backend Storage** (`server/storage.ts`)
✅ Added methods for all CRUD operations:
- getPortfolioInfo(), updatePortfolioInfo()
- getSkills(), createSkill(), updateSkill(), deleteSkill()
- getExperience(), createExperience(), updateExperience(), deleteExperience()
- getEducation(), createEducation(), updateEducation(), deleteEducation()
- getProjects(), createProject(), updateProject(), deleteProject()
- getCertifications(), createCertification(), updateCertification(), deleteCertification()

### 3. **API Endpoints** (`server/routes.ts`)
✅ Created 6 API routes with admin CRUD:
- `GET /api/portfolio` - Get your info
- `POST /api/portfolio` - Update your info (admin)
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Add skill (admin)
- `PUT /api/skills/:id` - Update skill (admin)
- `DELETE /api/skills/:id` - Delete skill (admin)
- `GET /api/experience` - Get all experience
- `POST /api/experience` - Add experience (admin)
- `PUT /api/experience/:id` - Update experience (admin)
- `DELETE /api/experience/:id` - Delete experience (admin)
- Plus similar endpoints for education, projects, certifications
- `POST /api/contact` - Contact form (existing, unchanged)

### 4. **Frontend Components** 
✅ Updated components to fetch from API:
- `hero.tsx` - Fetches portfolio name/title from `/api/portfolio`
- `skills.tsx` - Fetches skills from `/api/skills`

### 5. **Seed Data** (`server/seed-data.ts`)
✅ Created seed data with your CV info:
- Name: Abu Bakar
- Email: **UPDATE THIS** (your-email@example.com)
- Phone: **UPDATE THIS** (+92-3XX-XXXXXXX)
- Title: MERN Stack Developer
- 8 Skills with descriptions
- 2 Internship experiences
- 8 Certifications
- 5 Projects

---

## 📋 SETUP INSTRUCTIONS

### Step 1: Create Neon Database (FREE PostgreSQL)

1. Go to **https://console.neon.tech**
2. Sign up with GitHub or email
3. Create a new project
4. Copy your connection string (looks like):
   ```
   postgresql://user:password@ep-xxxxx.region.neon.sql.aleph.cloud/portfolio
   ```

### Step 2: Set Environment Variables

Create a `.env.local` file in your project root:

```bash
DATABASE_URL=postgresql://user:password@ep-xxxxx.region.neon.sql.aleph.cloud/portfolio
NODE_ENV=development
PORT=3000
```

**On Replit:**
1. Click "Secrets" (lock icon)
2. Add: `DATABASE_URL` = your connection string
3. Add: `NODE_ENV` = development
4. Add: `PORT` = 3000

### Step 3: Update Seed Data with Your Information

**IMPORTANT!** Edit `server/seed-data.ts` and update:

```typescript
export const seedData = {
  portfolioInfo: {
    firstName: "Abu",
    lastName: "Bakar",
    title: "MERN Stack Developer",
    bio: "Your bio here...",
    email: "YOUR_EMAIL@example.com",  // ← UPDATE THIS
    phone: "YOUR_PHONE_NUMBER",        // ← UPDATE THIS
    location: "Swabi, KPK",
    profileImage: "/src/public/profile5.jpg"
  },
  // ... rest of data
};
```

---

## 🏗️ BUILD & RUN INSTRUCTIONS

### Option A: Development Mode (Recommended for Testing)

```bash
# Install dependencies (if not already done)
npm install

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

Then open: **http://localhost:5000**

The dev server includes:
- Hot module reloading (auto-refresh on code changes)
- Vite development server for frontend
- Express server for backend
- TypeScript type checking

### Option B: Production Build

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start
```

---

## 🌐 ACCESS YOUR PORTFOLIO

Once running:
- **Frontend**: http://localhost:3000 (or 5000 on Replit)
- **API**: http://localhost:3000/api/portfolio
- **All Data**: http://localhost:3000/api/skills, /api/experience, etc.

---

## 📝 TEST API ENDPOINTS

You can test these directly in browser or with curl:

```bash
# Get portfolio info
curl http://localhost:3000/api/portfolio

# Get all skills
curl http://localhost:3000/api/skills

# Get all projects
curl http://localhost:3000/api/projects

# Get all certifications
curl http://localhost:3000/api/certifications

# Get all experience
curl http://localhost:3000/api/experience

# Submit contact form
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","message":"Hello"}'
```

---

## 🔧 TROUBLESHOOTING

### Issue: "DATABASE_URL not found"
**Solution:** Make sure you set the environment variable in `.env.local` or Replit Secrets

### Issue: "Cannot find module @shared/schema"
**Solution:** Run `npm install` to ensure dependencies are installed

### Issue: Port 3000 is already in use
**Solution:** Change PORT to 3001 or 5000 in `.env.local`

### Issue: Migrations fail
**Solution:** 
1. Ensure DATABASE_URL is correct
2. Run `npm run db:push` again
3. Check Neon dashboard for connection issues

### Issue: Frontend not loading data
**Solution:**
1. Check browser console for errors (F12)
2. Verify API endpoints respond: `curl http://localhost:3000/api/portfolio`
3. Ensure database has data (check seed data)

---

## 📁 PROJECT STRUCTURE NOW

```
Portfolio/
├── shared/
│   └── schema.ts          ← Database tables (UPDATED)
├── server/
│   ├── index.ts           ← Express server
│   ├── routes.ts          ← API endpoints (UPDATED)
│   ├── storage.ts         ← Database queries (UPDATED)
│   ├── seed-data.ts       ← Your CV data (NEW)
│   └── vite.ts
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── sections/
│   │   │   │   ├── hero.tsx      ← Now fetches name/title (UPDATED)
│   │   │   │   ├── skills.tsx    ← Now fetches skills (UPDATED)
│   │   │   │   ├── about.tsx     ← Ready to update
│   │   │   │   ├── projects.tsx  ← Ready to update
│   │   │   │   ├── experience.tsx ← Ready to update
│   │   │   │   ├── certifications.tsx ← Ready to update
│   │   │   │   └── ... other sections
│   │   │   └── ui/
│   │   ├── pages/
│   │   │   └── portfolio.tsx
│   │   ├── lib/
│   │   │   └── queryClient.ts    ← React Query setup
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── index.html
├── package.json
├── drizzle.config.ts
├── tsconfig.json
├── vite.config.ts
└── .env.local                    ← Add this with your DATABASE_URL
```

---

## 🎯 NEXT STEPS (After Getting It Running)

### 1. Update More Components
The following components are ready to be updated to fetch from API:
- `about.tsx` - Fetch bio from `/api/portfolio`
- `projects.tsx` - Fetch from `/api/projects`
- `experience.tsx` - Fetch from `/api/experience`
- `certifications.tsx` - Fetch from `/api/certifications`

Pattern to follow (same as hero.tsx and skills.tsx):
```typescript
const { data } = useQuery({
  queryKey: ["dataName"],
  queryFn: async () => {
    const res = await fetch("/api/endpoint");
    return res.json();
  },
});
```

### 2. Create Admin Panel
Once all components are fetching from API, you can build an admin page to:
- Edit portfolio info
- Add/edit/delete skills
- Add/edit/delete projects
- Manage certifications
- View contact form submissions

### 3. Add Project Images
The projects table has `imageUrl` field. Currently set to `/api/placeholder/400/300`.
Update with actual image URLs in `seed-data.ts`

### 4. Deploy to Production
When ready:
```bash
npm run build
npm start
```

---

## 💡 QUICK START (TL;DR)

```bash
# 1. Set DATABASE_URL in .env.local
echo "DATABASE_URL=your_neon_url" > .env.local

# 2. Update seed data with your info
# Edit: server/seed-data.ts (email, phone)

# 3. Install & run
npm install
npm run db:push
npm run dev

# 4. Open browser
# http://localhost:5000
```

---

## 📞 COMMON COMMANDS

```bash
# Start development server
npm run dev

# Check for TypeScript errors
npm run check

# Run migrations
npm run db:push

# Build for production
npm run build

# Start production server
npm start
```

---

## 🎉 YOU'RE READY!

Everything is set up. Just:
1. Create Neon database
2. Add DATABASE_URL to .env.local
3. Update your email/phone in seed-data.ts
4. Run `npm run dev`
5. Go to http://localhost:5000

**Questions? Check the troubleshooting section or let me know!**

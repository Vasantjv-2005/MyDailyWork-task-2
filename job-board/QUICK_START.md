# JobBoard - Quick Start Guide

## 🚀 Start Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# http://localhost:3000
```

## 📝 What's Built

### ✅ Completed Features

1. **Authentication System**
   - Signup page with role selection (Employer/Candidate)
   - Login page with persistent authentication
   - Protected dashboard routes
   - Logout functionality

2. **Homepage & Job Listings**
   - Beautiful job card grid layout
   - Search and filter functionality
   - Responsive design (mobile, tablet, desktop)
   - Job count display

3. **Job Detail Page**
   - Full job description display
   - Company and location information
   - Salary display (if available)
   - Apply button with success state

4. **Employer Dashboard**
   - Create new job postings
   - Job form with validation
   - Display all posted jobs
   - Job management interface

5. **Candidate Dashboard**
   - View applied jobs (UI ready)
   - Application tracking interface

6. **Design System**
   - Modern dark theme
   - Reusable components
   - Smooth animations and transitions
   - Card-based layouts
   - Fully responsive

## 🎨 Key Components

```tsx
// Navigation
import Navbar from '@/components/navbar'

// Job Listing
import JobCard from '@/components/job-card'

// Form Inputs
import { 
  Input, 
  Select, 
  Textarea, 
  Button 
} from '@/components/form-components'
```

## 🔌 API Endpoints

Connect your backend to these endpoints:

```typescript
// Authentication
POST /auth/signup
POST /auth/login

// Jobs
GET /jobs
GET /jobs/{id}
POST /jobs
POST /jobs/{id}/apply
```

## 📂 File Structure

```
JobBoard/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Styles & tokens
│   ├── login/page.tsx        # Login page
│   ├── signup/page.tsx       # Signup page
│   ├── dashboard/page.tsx    # Dashboard
│   └── jobs/[id]/page.tsx    # Job detail
├── components/
│   ├── navbar.tsx            # Navigation
│   ├── job-card.tsx          # Job card
│   └── form-components.tsx   # Form inputs
├── lib/
│   ├── api.ts                # API helpers
│   └── mock-data.ts          # Mock data
├── public/                   # Static assets
├── SETUP.md                  # Full setup guide
└── package.json
```

## 🎯 How to Use

### Login/Signup
1. Click "Sign Up" or go to `/signup`
2. Enter your details and select your role
3. Choose between "Employer" or "Job Seeker"
4. Redirects to dashboard after login

### Browse Jobs (As Candidate)
1. Go to homepage `/`
2. Search or scroll through job listings
3. Click job card to see full details
4. Click "Apply Now" to apply

### Post Jobs (As Employer)
1. Go to dashboard `/dashboard`
2. Click "+ New Job" button
3. Fill in job details form
4. Click "Post Job"
5. Job appears in your listings

### Job Details
1. From homepage, click any job card
2. See full description and requirements
3. Apply with the button
4. Success message appears

## 🎨 Customization

### Change Theme Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #3b82f6;        /* Change primary color */
  --accent: #06b6d4;         /* Change accent color */
  --background: #0f1419;     /* Change background */
}
```

### Add New Pages
Create file in `app/` folder:
```tsx
// app/new-page/page.tsx
export default function NewPage() {
  return <main>Content</main>
}
```

### Create Custom Components
Add to `components/` folder and import:
```tsx
import CustomComponent from '@/components/custom'
```

## 🔐 Authentication Notes

- Tokens stored in localStorage
- User data saved on login
- Protected routes check for token
- Logout clears all data

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🧪 Testing

### Mock Data
Mock jobs and users available in `lib/mock-data.ts`

### Test Credentials
Any email/password combination works with demo backend.

### API Testing
- Check Network tab in DevTools
- Verify endpoints match backend
- Check response structure

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git push

# Connect in Vercel dashboard
# Auto-deploys on push
```

### Other Platforms
1. Build production version:
   ```bash
   npm run build
   ```
2. Deploy the `.next` folder
3. Set environment variables
4. Configure backend URL

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Docs](https://react.dev)

## ⚠️ Important Notes

1. **Backend Required**
   - App won't function without running backend server
   - Set backend URL in `lib/api.ts`

2. **Environment Variables**
   - Create `.env.local` for any API keys
   - Backend URL: `NEXT_PUBLIC_API_URL`

3. **Production Security**
   - Use httpOnly cookies instead of localStorage
   - Implement CSRF protection
   - Validate all inputs on backend
   - Use HTTPS only

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Blank page | Check browser console for errors |
| API errors | Ensure backend is running on port 5000 |
| Auth not working | Clear localStorage and retry |
| Styles broken | Restart dev server, clear `.next` |
| CORS errors | Configure backend CORS headers |

## 📞 Need Help?

Check `SETUP.md` for detailed documentation or review component files for examples.

---

**Happy building! 🎉**

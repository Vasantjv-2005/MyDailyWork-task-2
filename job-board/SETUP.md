# JobBoard - Setup Guide

A modern, production-ready job board application built with Next.js 16 and Tailwind CSS.

## Features

✨ **Modern Dark Theme** - Sleek, professional interface with smooth animations
🔐 **Authentication** - Signup and login with role-based access (Employer/Candidate)
💼 **Job Management** - Employers can post and manage job listings
🔍 **Job Discovery** - Candidates can search and filter job opportunities
📱 **Responsive Design** - Fully responsive across all devices
🎨 **Reusable Components** - Well-structured, maintainable component architecture

## Project Structure

```
app/
├── login/               # Login page
├── signup/              # Signup page
├── dashboard/           # User dashboard (employer/candidate)
├── jobs/
│   └── [id]/           # Job detail page
├── page.tsx            # Homepage with job listings
├── layout.tsx          # Root layout
└── globals.css         # Design tokens & utilities

components/
├── navbar.tsx          # Navigation bar
├── job-card.tsx        # Job listing card
└── form-components.tsx # Reusable form inputs

lib/
└── api.ts              # API helper functions
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn installed
- A running backend server (http://localhost:5000)

### Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Configuration

The application connects to a backend at `http://localhost:5000`. Make sure your backend implements these endpoints:

### Authentication Endpoints
- `POST /auth/signup` - Create new user account
- `POST /auth/login` - User login

### Job Endpoints
- `GET /jobs` - Get all jobs
- `GET /jobs/{id}` - Get job details
- `POST /jobs` - Create new job (requires authentication)
- `POST /jobs/{id}/apply` - Apply for a job (requires authentication)

## Available Routes

### Public Routes
- `/` - Homepage with job listings
- `/login` - User login page
- `/signup` - User registration page
- `/jobs/[id]` - Job details page

### Protected Routes (Authentication Required)
- `/dashboard` - User dashboard (employer/candidate)

## Testing

### Test Credentials

You can use any credentials for testing (the frontend is prepared for this):

**Employer Account:**
- Email: employer@example.com
- Password: password123
- Role: Employer

**Candidate Account:**
- Email: candidate@example.com
- Password: password123
- Role: Job Seeker

## Design System

### Colors (Modern Dark Theme)
- **Background**: `#0f1419` - Deep navy background
- **Card**: `#1a1f2e` - Elevated card surface
- **Primary**: `#3b82f6` - Blue accent
- **Accent**: `#06b6d4` - Cyan highlight
- **Muted**: `#334155` - Subtle text
- **Foreground**: `#e4e6eb` - Primary text

### Typography
- **Font**: Geist (UI) and Geist Mono (code)
- **Body**: 14-16px with 1.5 line-height
- **Headings**: Bold weights from 600-900

### Spacing & Radius
- **Radius**: 0.625rem (10px) - Consistent throughout
- **Spacing**: Tailwind scale (4px increments)

## Component APIs

### JobCard
```tsx
import JobCard from '@/components/job-card';

<JobCard job={jobData} />
```

### Form Components
```tsx
import { Input, Select, Textarea, Button } from '@/components/form-components';

<Input label="Email" type="email" placeholder="you@example.com" />
<Select label="Role" options={[...]} />
<Textarea label="Description" rows={4} />
<Button isLoading={false}>Submit</Button>
```

## API Helper Functions

```tsx
import { 
  signup, 
  login, 
  getJobs, 
  getJobById, 
  createJob, 
  applyJob 
} from '@/lib/api';

// Signup
const { token, user } = await signup({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  role: 'employer'
});

// Login
const { token, user } = await login({
  email: 'john@example.com',
  password: 'password123'
});

// Get all jobs
const jobs = await getJobs();

// Get job details
const job = await getJobById('job-id');

// Create job (employer only)
const newJob = await createJob({
  title: 'Senior Developer',
  company: 'Tech Co',
  description: '...',
  location: 'San Francisco, CA',
  salary: '$100k - $150k'
}, token);

// Apply for job
await applyJob('job-id', token);
```

## Production Deployment

### Using Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with a single click

### Using Other Platforms

Update the API base URL in `lib/api.ts`:
```tsx
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
```

## Customization

### Change Theme Colors

Edit `app/globals.css` and update the CSS variables:

```css
:root {
  --primary: #your-color;
  --accent: #your-color;
  /* ... other colors ... */
}
```

### Modify Form Fields

Edit individual form fields in `components/form-components.tsx` or create custom variants.

### Add New Pages

Follow the folder structure in `app/` directory. All new pages should:
1. Use `'use client'` directive for client-side features
2. Inherit styles from design tokens
3. Use reusable components

## Troubleshooting

### Backend Connection Issues
- Ensure backend server is running on `http://localhost:5000`
- Check browser console for CORS errors
- Verify API endpoints match backend implementation

### Authentication Errors
- Clear browser localStorage: Open DevTools → Application → Storage → Local Storage → Clear
- Check that token is properly stored after login
- Verify authentication headers in network requests

### Styling Issues
- Clear Next.js cache: `rm -rf .next`
- Restart development server
- Ensure Tailwind CSS is properly configured

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Performance Tips

1. Use the built-in Image component for images
2. Implement code-splitting for large components
3. Use React.memo for expensive components
4. Leverage Next.js caching strategies

## Security Notes

⚠️ **Important:**
- Tokens are stored in localStorage (for demo purposes)
- In production, use httpOnly cookies for better security
- Implement CSRF protection
- Validate all user inputs on the backend
- Use HTTPS in production

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [React Documentation](https://react.dev)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

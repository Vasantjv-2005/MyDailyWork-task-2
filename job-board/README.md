# JobBoard - Modern Job Board Application

A production-ready job board platform built with **Next.js 16**, **Tailwind CSS**, and modern React patterns. Features role-based authentication, employer job posting, and candidate job searching.

![Modern Dark Theme](https://img.shields.io/badge/Theme-Dark-0f1419?style=flat-square)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square)

## 🎯 Overview

JobBoard is a full-featured job marketplace with separate interfaces for employers and job candidates. The application emphasizes clean UI/UX with a modern dark theme, smooth animations, and intuitive navigation.

### Key Features

✨ **Modern Dark Theme** - Professional, sleek interface with smooth animations  
🔐 **Role-Based Auth** - Separate experiences for employers and candidates  
💼 **Job Management** - Post, edit, and manage job listings  
🔍 **Advanced Search** - Filter jobs by title, company, and location  
📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop  
🎨 **Reusable Components** - Well-architected, maintainable codebase  
⚡ **Production Ready** - Optimized performance and security  

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm/pnpm/yarn
- A running backend server (http://localhost:5000)

### Installation

```bash
# Clone and install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

That's it! Your job board is now running.

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get started in 5 minutes
- **[SETUP.md](./SETUP.md)** - Comprehensive setup and configuration guide
- **[API_REFERENCE.md](./API_REFERENCE.md)** - Complete API specification

## 🏗️ Project Structure

```
jobboard/
├── app/                          # Next.js App Router pages
│   ├── (auth)/
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Signup page
│   ├── dashboard/page.tsx        # User dashboard
│   ├── jobs/
│   │   └── [id]/page.tsx        # Job details page
│   ├── page.tsx                 # Homepage (job listings)
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Design tokens & utilities
│
├── components/                   # Reusable components
│   ├── navbar.tsx               # Navigation bar
│   ├── job-card.tsx             # Job listing card
│   ├── form-components.tsx      # Form inputs (Input, Select, etc)
│   └── ui/                      # Shadcn UI components
│
├── lib/
│   ├── api.ts                   # API helper functions
│   ├── mock-data.ts             # Sample data for testing
│   └── utils.ts                 # Utility functions
│
├── public/                      # Static assets
├── SETUP.md                     # Setup guide
├── QUICK_START.md               # Quick start
├── API_REFERENCE.md             # API docs
└── package.json
```

## 🎨 Design System

### Color Palette

```css
--background: #0f1419;      /* Deep navy */
--card: #1a1f2e;            /* Card surface */
--primary: #3b82f6;         /* Blue */
--accent: #06b6d4;          /* Cyan */
--muted: #334155;           /* Subtle text */
--foreground: #e4e6eb;      /* Primary text */
```

### Typography

- **Font Family**: Geist (UI), Geist Mono (code)
- **Line Height**: 1.5 (body text)
- **Font Scale**: From 12px to 48px

### Components

All components follow a consistent design language with:
- Smooth hover states
- Proper contrast ratios
- Accessible interactions
- Mobile-first responsive design

## 🔌 API Integration

The application connects to a Node.js/Express backend. See [API_REFERENCE.md](./API_REFERENCE.md) for complete endpoint specifications.

### Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Supported Endpoints

```
POST /auth/signup           - User registration
POST /auth/login            - User login
GET  /jobs                  - List all jobs
GET  /jobs/{id}             - Get job details
POST /jobs                  - Create job (employer only)
POST /jobs/{id}/apply       - Apply for job (candidate only)
```

## 💻 Development

### Running the Development Server

```bash
npm run dev
# Runs on http://localhost:3000 with hot reload
```

### Building for Production

```bash
npm run build
npm start
```

### Code Quality

```bash
# The project uses:
- TypeScript for type safety
- ESLint for code linting
- Tailwind CSS for styling
- Shadcn UI components
```

## 📖 Usage Examples

### Login

```tsx
import { login } from '@/lib/api';

const { token, user } = await login({
  email: 'user@example.com',
  password: 'password'
});

localStorage.setItem('token', token);
```

### Create Job (Employer)

```tsx
import { createJob } from '@/lib/api';

const newJob = await createJob({
  title: 'Senior Developer',
  company: 'Tech Corp',
  location: 'San Francisco, CA',
  description: 'Job description...',
  salary: '$100k - $150k'
}, token);
```

### Search Jobs

```tsx
const jobs = await getJobs();
const filtered = jobs.filter(job => 
  job.title.includes(searchTerm)
);
```

### Apply for Job

```tsx
import { applyJob } from '@/lib/api';

await applyJob('job-id', token);
```

## 🎓 Learning Resources

This project demonstrates:
- Modern Next.js 16 patterns with App Router
- Server and client component optimization
- Responsive design with Tailwind CSS
- Form handling and validation
- API integration best practices
- Component composition and reusability
- State management and data fetching
- Authentication flows
- Type safety with TypeScript

## 🧪 Testing

### Mock Data

Sample job listings and user data available in `lib/mock-data.ts`.

### Test Credentials

Use any email/password combination for testing (when backend supports it):

```
Email: test@example.com
Password: password123
Role: employer or candidate
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push

# Connect in Vercel dashboard and deploy
```

### Other Platforms

1. Build the application:
```bash
npm run build
```

2. Deploy the `.next` directory

3. Set environment variables

4. Point to your backend API

## 🔒 Security

⚠️ **Important Security Notes:**

1. **Tokens**: Currently stored in localStorage (for demo). Use httpOnly cookies in production.
2. **HTTPS**: Always use HTTPS in production
3. **Validation**: All inputs must be validated on both frontend and backend
4. **CORS**: Configure proper CORS headers on backend
5. **Rate Limiting**: Implement rate limiting to prevent abuse

See [SETUP.md](./SETUP.md#security-notes) for complete security guidelines.

## 📈 Performance

The application is optimized for performance:
- Code splitting with Next.js
- Image optimization
- CSS minification
- Lazy loading components
- Efficient re-renders with React

## 🐛 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Blank page | Check browser console for errors |
| API errors | Ensure backend is running on port 5000 |
| Auth not working | Clear localStorage: `localStorage.clear()` |
| Styles broken | Restart dev server, clear `.next` folder |
| CORS errors | Configure backend CORS headers |

See [SETUP.md](./SETUP.md#troubleshooting) for more solutions.

## 📦 Dependencies

Core dependencies:
- `next` - React framework
- `react` - UI library
- `tailwindcss` - CSS utility framework
- `typescript` - Type safety
- `geist` - Font family

See `package.json` for complete dependency list.

## 🤝 Contributing

To extend this project:

1. Create new pages in `app/` directory
2. Add components to `components/` folder
3. Update API helpers in `lib/api.ts`
4. Follow existing code patterns and style
5. Test thoroughly before deployment

## 📄 License

MIT License - Use freely for personal or commercial projects.

## 🙌 Credits

Built with:
- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Shadcn UI](https://ui.shadcn.com) - Component library
- [Geist](https://vercel.com/font) - Font family

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review component implementations
3. Check backend API response formats
4. Enable debug logging in browser console

---

## 🎉 Next Steps

1. **[Get Started](./QUICK_START.md)** - Start the development server
2. **[Setup Guide](./SETUP.md)** - Configure your environment
3. **[API Reference](./API_REFERENCE.md)** - Integrate with backend
4. **Build Features** - Extend with custom functionality

**Ready to build? Let's go! 🚀**

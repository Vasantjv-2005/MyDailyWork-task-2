# JobBoard - Deployment Guide

Complete guide for deploying the JobBoard application to production.

## 🚀 Quick Deploy (Vercel)

The easiest way to deploy is using Vercel (created by Next.js authors).

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: JobBoard application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/jobboard.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select your JobBoard repository
5. Configure settings:
   - **Project Name**: jobboard (or your choice)
   - **Framework**: Next.js
   - **Root Directory**: ./
6. Set environment variables (see below)
7. Click "Deploy"

### Step 3: Set Environment Variables

In Vercel dashboard:

1. Go to your project
2. Settings → Environment Variables
3. Add these variables:

```
NEXT_PUBLIC_API_URL=https://your-backend-api.com
```

### Step 4: Deploy

Click the "Deploy" button. Vercel will:
- Build your Next.js application
- Run optimizations
- Deploy to global CDN
- Provide you with a live URL

Your site is now live! 🎉

---

## 🐳 Docker Deployment

Deploy with Docker for more control.

### Step 1: Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY next.config.mjs ./

EXPOSE 3000
CMD ["npm", "start"]
```

### Step 2: Build Docker Image

```bash
docker build -t jobboard:latest .
```

### Step 3: Run Container

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.example.com \
  jobboard:latest
```

### Step 4: Deploy to Docker Registry

```bash
# Tag image
docker tag jobboard:latest your-registry/jobboard:latest

# Push to registry
docker push your-registry/jobboard:latest
```

---

## 🌐 Traditional Server Deployment

Deploy to AWS, DigitalOcean, Heroku, or similar services.

### Step 1: Build Application

```bash
npm run build
```

### Step 2: Install Dependencies

```bash
npm install --production
```

### Step 3: Create Startup Script

Create `ecosystem.config.js` for PM2:

```javascript
module.exports = {
  apps: [{
    name: 'jobboard',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      NEXT_PUBLIC_API_URL: 'https://api.example.com'
    }
  }]
}
```

### Step 4: Deploy Files

```bash
# Copy to server
scp -r .next public package.json package-lock.json user@server:/app/

# SSH into server
ssh user@server

# Install and start
cd /app
npm install
npm start
```

---

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript errors resolved
- [ ] No console errors in browser
- [ ] No console warnings about missing keys
- [ ] All images optimized
- [ ] All links working
- [ ] All forms validated

### Functionality
- [ ] Signup page working
- [ ] Login page working
- [ ] Job listings displaying
- [ ] Job details page working
- [ ] Apply button functional
- [ ] Search functionality working
- [ ] Dashboard accessible
- [ ] Create job form working

### Security
- [ ] Removed test credentials
- [ ] Updated API endpoint
- [ ] Set up HTTPS
- [ ] Configured CORS headers
- [ ] Removed debug code
- [ ] Added environment variables
- [ ] Validated backend auth

### Performance
- [ ] Built and tested production build
- [ ] Checked bundle size
- [ ] Verified image optimization
- [ ] Tested on slow connection
- [ ] Verified Core Web Vitals

### Documentation
- [ ] Updated README with deployment link
- [ ] Added setup instructions
- [ ] Documented environment variables
- [ ] Created user guide
- [ ] Added FAQ section

### Testing
- [ ] Tested on Chrome/Firefox/Safari
- [ ] Tested on mobile devices
- [ ] Tested with slow network
- [ ] Tested authentication flow
- [ ] Tested job creation
- [ ] Tested search functionality

---

## 🔐 Security Checklist

Before deploying to production:

### Frontend Security
- [ ] Remove all console.log statements
- [ ] Use environment variables for API URLs
- [ ] Never hardcode secrets
- [ ] Validate all user inputs
- [ ] Use HTTPS only
- [ ] Set secure headers

### Backend Requirements
- [ ] Implement HTTPS/TLS
- [ ] Use httpOnly cookies (not localStorage)
- [ ] Implement CSRF protection
- [ ] Add rate limiting
- [ ] Validate all inputs server-side
- [ ] Hash passwords with bcrypt
- [ ] Use JWT with expiration
- [ ] Implement refresh tokens
- [ ] Add database encryption
- [ ] Set up logging/monitoring

### API Security
```typescript
// Ensure API uses these headers
headers: {
  'Content-Type': 'application/json',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Strict-Transport-Security': 'max-age=31536000'
}
```

---

## 📊 Environment Variables

### Development (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Production (.env.production)
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

### Vercel Dashboard
1. Settings → Environment Variables
2. Add variables for each environment

---

## 🔍 Post-Deployment Testing

### Check Your Deployment

1. **Visit your URL**
   - Verify site loads
   - Check for errors in console
   - Verify images load

2. **Test Authentication**
   - Test signup flow
   - Test login flow
   - Verify tokens work
   - Test logout

3. **Test Features**
   - Browse jobs
   - Click job details
   - Apply for job
   - Create job (as employer)

4. **Performance**
   - Check load time
   - Check Core Web Vitals
   - Test on slow connection
   - Test on mobile

5. **Cross-Browser**
   - Test on Chrome
   - Test on Firefox
   - Test on Safari
   - Test on mobile browsers

---

## 📈 Monitoring & Analytics

### Set Up Monitoring

1. **Error Tracking** (Sentry, DataDog)
   ```javascript
   import * as Sentry from "@sentry/nextjs"
   
   Sentry.init({
     dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
   })
   ```

2. **Analytics** (Google Analytics, Vercel Analytics)
   ```tsx
   import { Analytics } from '@vercel/analytics/react'
   
   export default function App() {
     return <Analytics />
   }
   ```

3. **Performance** (Web Vitals)
   ```typescript
   import { reportWebVitals } from 'next/web-vitals'
   
   reportWebVitals(metric => console.log(metric))
   ```

### Monitor Metrics
- [ ] Page load time
- [ ] Time to interactive
- [ ] Largest contentful paint
- [ ] Cumulative layout shift
- [ ] First input delay

---

## 🔄 Continuous Deployment

### GitHub Actions (Auto-Deploy)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Setup Instructions

1. Get your Vercel tokens:
   - Go to vercel.com/account/tokens
   - Create new token

2. Add secrets to GitHub:
   - Settings → Secrets and variables → Actions
   - Add VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID

3. Push to main branch to auto-deploy

---

## 🆘 Troubleshooting Deployment

### Build Errors

```bash
# Clear cache and rebuild
npm install
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

### Environment Variables Not Working

```bash
# Verify in Vercel dashboard
# Settings → Environment Variables

# Redeploy after changing variables
# Deployments → Redeploy
```

### API Connection Issues

1. Check backend is running
2. Verify API URL in environment variables
3. Check CORS headers from backend
4. Test API with curl/Postman

```bash
curl https://api.example.com/jobs
```

### Slow Performance

1. Check bundle size: `npm run build`
2. Verify images are optimized
3. Check database queries
4. Enable caching headers

### High Memory Usage

```javascript
// next.config.mjs
export default {
  swcMinify: true,
  compress: true,
  productionBrowserSourceMaps: false,
}
```

---

## 📚 Deployment Resources

### Vercel
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Environment Variables](https://vercel.com/docs/projects/environment-variables)

### Docker
- [Docker Documentation](https://docs.docker.com/)
- [Docker Hub](https://hub.docker.com/)

### Cloud Providers
- [AWS Deployment](https://aws.amazon.com/getting-started/hands-on/deploy-nodejs-web-app/)
- [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform/)
- [Heroku Deployment](https://devcenter.heroku.com/articles/deploying-nextjs)

---

## ✅ Deployment Validation

After deployment, verify:

```
✓ Site loads without errors
✓ All pages accessible
✓ API calls working
✓ Database connected
✓ Authentication functional
✓ Images displaying
✓ Styles applied correctly
✓ Mobile responsive
✓ Search functionality works
✓ Forms submit successfully
✓ Error handling displays
✓ Performance acceptable
```

---

## 📞 Support

If deployment issues occur:

1. Check Vercel/hosting provider logs
2. Verify environment variables
3. Test backend API endpoints
4. Check browser console for errors
5. Review backend logs
6. Test locally first

---

## 🎉 Deployment Complete!

Your JobBoard application is now live! 

**Next Steps:**
- Monitor performance metrics
- Collect user feedback
- Plan feature improvements
- Scale infrastructure as needed
- Keep dependencies updated

---

**Happy deploying! 🚀**

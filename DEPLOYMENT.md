# Deployment Guide

This guide covers how to deploy the Photography Studio website to production.

## 🚀 Deploy on Vercel (Recommended)

Vercel is the best platform for Next.js applications.

### Option 1: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
3. Click "New Project" and select this repository
4. Vercel automatically detects the Next.js configuration
5. Click "Deploy"

### Option 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
vercel

# For production deployment
vercel --prod
```

### Environment Variables on Vercel

1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add any required variables (e.g., API keys)
4. Redeploy to apply changes

## 🌐 Deploy on Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=.next

# Or interactive deployment
netlify deploy
```

## 🐳 Deploy with Docker

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY pnpm-lock.yaml ./

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build application
RUN pnpm build

# Expose port
EXPOSE 3000

# Start application
CMD ["pnpm", "start"]
```

### Build and Deploy

```bash
# Build Docker image
docker build -t photography-studio .

# Run container
docker run -p 3000:3000 photography-studio

# Deploy to Docker Hub
docker tag photography-studio yourusername/photography-studio:latest
docker push yourusername/photography-studio:latest
```

## ☁️ Other Deployment Options

### AWS Amplify

```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
amplify publish
```

### DigitalOcean App Platform

1. Connect your GitHub repository
2. Select the repository
3. Configure build settings
4. Deploy

### GitHub Pages

For static export (if no server-side rendering):

```bash
# In next.config.mjs
output: 'export'

# Build and deploy
npm run build
```

## 🔧 Production Optimization

### Build Optimization

```bash
# Analyze bundle size
npm run build -- --analyze

# Build with profiling
NODE_ENV=production pnpm build
```

### Performance Tips

1. **Image Optimization**: Use Next.js Image component
2. **Code Splitting**: Leverage Next.js automatic code splitting
3. **Caching**: Configure appropriate cache headers
4. **Compression**: Enable gzip compression
5. **CDN**: Use Vercel Edge Network or similar

## 🔒 Security Checklist

- [ ] Set up environment variables correctly
- [ ] Remove sensitive data from code
- [ ] Enable HTTPS only
- [ ] Configure CORS if needed
- [ ] Set security headers in next.config.mjs
- [ ] Regular dependency updates: `npm audit`
- [ ] Enable two-factor authentication on deployment platform

## 📊 Monitoring & Analytics

### Vercel Analytics

Built-in with Vercel deployment:
- Real User Monitoring (RUM)
- Performance metrics
- Error tracking

### Custom Analytics

```typescript
// In your page or component
import { useEffect } from 'react'

export default function Page() {
  useEffect(() => {
    // Track page views, events, etc.
    console.log('Page loaded')
  }, [])
  
  return <div>Your content</div>
}
```

## 🚨 Troubleshooting

### Build Failures

```bash
# Clear cache
rm -rf .next node_modules

# Reinstall and rebuild
pnpm install
pnpm build
```

### Performance Issues

1. Check bundle size: `npm run build`
2. Monitor Core Web Vitals
3. Enable compression
4. Optimize images

### Environment Variable Issues

- Verify variables are set in deployment platform
- Check `.env.local` is NOT committed to git
- Ensure variables are prefixed with `NEXT_PUBLIC_` if needed on client

## 📝 Deployment Checklist

- [ ] Update version in `package.json`
- [ ] Run linting: `pnpm lint`
- [ ] Test locally: `pnpm dev`
- [ ] Build production: `pnpm build`
- [ ] Test production build: `pnpm start`
- [ ] Commit all changes
- [ ] Push to main branch
- [ ] Verify deployment
- [ ] Test on production URL
- [ ] Monitor logs and analytics

## 📞 Support

For deployment issues, refer to:
- [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- Open an issue in this repository

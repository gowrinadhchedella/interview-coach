# interview-Coach Deployment Guide

Complete guide for deploying to production environments.

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Local Build Optimization](#local-build-optimization)
3. [Vercel Deployment](#vercel-deployment)
4. [Netlify Deployment](#netlify-deployment)
5. [Docker Deployment](#docker-deployment)
6. [AWS Deployment](#aws-deployment)
7. [Performance Optimization](#performance-optimization)
8. [Monitoring & Analytics](#monitoring--analytics)
9. [Security Best Practices](#security-best-practices)

---

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Node modules updated: `npm update`
- [ ] Build tested locally: `npm run build`
- [ ] Bundle size analyzed
- [ ] All pages responsive tested
- [ ] Cross-browser testing completed
- [ ] Performance metrics reviewed
- [ ] SEO meta tags in place
- [ ] Error boundaries implemented
- [ ] Analytics setup ready
- [ ] CDN configuration ready
- [ ] Database backups scheduled
- [ ] SSL certificate obtained
- [ ] Domain DNS configured

---

## Local Build Optimization

### 1. Analyze Bundle Size

```bash
npm run build
npm install -g vite-plugin-visualizer

# Check output
ls -lh dist/
```

**Expected sizes:**
- Total: ~100-150KB (gzipped)
- JS: ~70-100KB
- CSS: ~20-30KB

### 2. Build Configuration

**vite.config.js:**
```javascript
export default defineConfig({
  build: {
    // Target modern browsers
    target: 'es2020',
    
    // Minify with Terser
    minify: 'terser',
    
    // No sourcemaps in production
    sourcemap: false,
    
    // Code splitting
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom'],
          'framer': ['framer-motion'],
          'ui': ['lucide-react'],
        }
      }
    }
  }
})
```

### 3. CSS Optimization

**tailwind.config.js:**
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  // Purges unused CSS in production
}
```

### 4. Image Optimization

- Use WebP format for images
- Compress PNG/JPG to <100KB each
- Use srcset for responsive images
- Lazy load images below fold

---

## Vercel Deployment

### Recommended Platform ⭐

**Advantages:**
- One-click deployment
- Automatic SSL
- Edge functions
- Analytics included
- Serverless functions
- Environment variables UI

### Steps

**1. Install Vercel CLI**
```bash
npm install -g vercel
```

**2. Login to Vercel**
```bash
vercel login
```

**3. Deploy**
```bash
vercel --prod
```

### Environment Setup

Create `.env.production.local`:
```
VITE_API_URL=https://api.interview-coach.app
VITE_ANALYTICS_ID=ua-xxxxx-x
```

### Vercel Configuration

**vercel.json:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_URL": "@api_url",
    "VITE_ANALYTICS_ID": "@analytics_id"
  },
  "redirects": [
    {
      "source": "/old-path/:path*",
      "destination": "/new-path/:path*"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## Netlify Deployment

### Setup

**1. Install Netlify CLI**
```bash
npm install -g netlify-cli
```

**2. Login**
```bash
netlify login
```

**3. Deploy**
```bash
netlify deploy --prod
```

### Netlify Configuration

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    Strict-Transport-Security = "max-age=31536000; includeSubDomains"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

---

## Docker Deployment

### Build Docker Image

```bash
docker build -t interview-coach:latest .
```

### Run Locally

```bash
docker run -p 3000:3000 interview-coach:latest
```

### Push to Registry

```bash
# Docker Hub
docker tag interview-coach:latest username/interview-coach:latest
docker push username/interview-coach:latest

# AWS ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com

docker tag interview-coach:latest \
  123456789.dkr.ecr.us-east-1.amazonaws.com/interview-coach:latest

docker push \
  123456789.dkr.ecr.us-east-1.amazonaws.com/interview-coach:latest
```

### Docker Compose

```bash
docker-compose up -d
```

---

## AWS Deployment

### Option 1: S3 + CloudFront

**1. Build Project**
```bash
npm run build
```

**2. Create S3 Bucket**
```bash
aws s3 mb s3://interview-coach-prod
```

**3. Upload Files**
```bash
aws s3 sync dist/ s3://interview-coach-prod/ --delete
```

**4. Create CloudFront Distribution**
```bash
# Use AWS Console or AWS CLI
aws cloudfront create-distribution \
  --origin-domain-name interview-coach-prod.s3.amazonaws.com \
  --default-root-object index.html
```

**5. Set CNAME Record**
```
interview-coach.app -> d111111abcdef8.cloudfront.net
```

### Option 2: Elastic Beanstalk

**1. Initialize**
```bash
eb init -p "Node.js 18" interview-coach
```

**2. Create Environment**
```bash
eb create production-env
```

**3. Deploy**
```bash
eb deploy
```

### Option 3: ECS + Fargate

**1. Create ECR Repository**
```bash
aws ecr create-repository --repository-name interview-coach
```

**2. Push Docker Image**
```bash
docker tag interview-coach:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/interview-coach:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/interview-coach:latest
```

**3. Create ECS Cluster**
```bash
aws ecs create-cluster --cluster-name interview-coach-prod
```

---

## Performance Optimization

### 1. Enable Compression

**nginx.conf:**
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
gzip_min_length 1000;
brotli on;
```

### 2. Caching Strategy

```html
<!-- index.html - No cache -->
Cache-Control: no-cache, no-store, must-revalidate

<!-- /assets/* - Cache forever -->
Cache-Control: public, max-age=31536000, immutable

<!-- API responses - Short cache -->
Cache-Control: public, max-age=300
```

### 3. Database Indexing

For backend:
```sql
CREATE INDEX idx_user_id ON interviews(user_id);
CREATE INDEX idx_interview_date ON interviews(created_at);
CREATE INDEX idx_user_email ON users(email);
```

### 4. CDN Setup

Use CloudFront, Cloudflare, or similar:
- Edge locations near users
- Automatic compression
- Cache purging on deploys
- DDoS protection

### 5. Performance Monitoring

```javascript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

---

## Monitoring & Analytics

### 1. Error Tracking (Sentry)

```bash
npm install @sentry/react
```

**Setup:**
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://<key>@sentry.io/<project>",
  environment: "production",
  tracesSampleRate: 0.1,
});
```

### 2. Analytics (Google Analytics 4)

```html
<!-- In index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 3. Performance Monitoring (Datadog)

```javascript
import { datadogRum } from '@datadog/browser-rum';

datadogRum.init({
  applicationId: 'YOUR_APP_ID',
  clientToken: 'YOUR_CLIENT_TOKEN',
  site: 'datadoghq.com',
  service: 'interview-coach',
  env: 'production',
});

datadogRum.startSessionReplayRecording();
```

### 4. Uptime Monitoring

Use UptimeRobot, Pingdom, or similar:
- Monitor endpoint: `https://interview-coach.app/api/health`
- Check interval: 5 minutes
- Alerts on downtime

---

## Security Best Practices

### 1. HTTPS/SSL

- Obtain SSL certificate (Let's Encrypt, AWS ACM)
- Redirect HTTP to HTTPS
- Implement HSTS headers

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

### 2. Security Headers

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'
Referrer-Policy: strict-origin-when-cross-origin
```

### 3. Environment Variables

Never commit secrets:
```bash
# .env (never commit this)
VITE_API_URL=https://api.interview-coach.app
VITE_API_KEY=sk-xxx

# Add to .gitignore
echo ".env.local" >> .gitignore
```

### 4. Rate Limiting

Implement on backend:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 5. Input Validation

```javascript
import { z } from 'zod';

const interviewSchema = z.object({
  company: z.string().min(1).max(100),
  role: z.string().min(1).max(100),
  seniority: z.enum(['Junior', 'Mid-Level', 'Senior']),
});

const validation = interviewSchema.safeParse(data);
```

### 6. CORS Configuration

```javascript
const cors = require('cors');

app.use(cors({
  origin: 'https://interview-coach.app',
  methods: ['GET', 'POST'],
  credentials: true
}));
```

---

## Rollback Procedure

### Vercel
```bash
vercel rollback
```

### Netlify
Use Netlify UI or:
```bash
netlify deploy --prod --message "Rollback to previous version"
```

### Docker
```bash
# Tag previous version before deploying
docker tag interview-coach:previous interview-coach:stable
docker run -p 3000:3000 interview-coach:stable
```

---

## Monitoring Dashboard

Set up a dashboard monitoring:
- Request rate
- Error rate
- Response time (p50, p95, p99)
- CPU usage
- Memory usage
- Disk space
- Database connections

**Tools:**
- Grafana
- Datadog
- New Relic
- AWS CloudWatch

---

## Troubleshooting Production Issues

### High Memory Usage
```bash
# Check memory limits
docker stats

# Increase memory limit
docker run -m 1024m interview-coach:latest
```

### Slow Response Times
- Check database query performance
- Enable caching
- Scale horizontally
- Optimize images
- Use CDN

### SSL Certificate Errors
```bash
# Check certificate expiry
openssl s_client -connect interview-coach.app:443 -showcerts

# Renew with Let's Encrypt
certbot renew
```

---

## Post-Deployment

1. **Verify Deployment**
   - Test all pages
   - Check mobile responsiveness
   - Verify API connectivity
   - Test user flows

2. **Monitor Metrics**
   - Watch error logs
   - Monitor performance
   - Track user behavior

3. **Schedule Backups**
   - Daily database backups
   - Weekly full system backups
   - Store off-site

4. **Plan Maintenance**
   - Dependency updates
   - Security patches
   - Performance optimization

---

**Last Updated:** August 2024

For questions, contact: devops@interview-coach.app

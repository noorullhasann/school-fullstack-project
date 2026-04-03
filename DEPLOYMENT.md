# Rainbow Bridge School Management System - Deployment Guide

## 📦 Build Status
- ✅ Frontend: Production build created (`build/` folder)
- ✅ Backend: JAR package created (`target/school-0.0.1-SNAPSHOT.jar`)

## 🚀 Deployment Options

### Option 1: Deploy to Heroku (Recommended for Quick Start)

#### Prerequisites:
- Create a free Heroku account at https://www.heroku.com
- Install Heroku CLI: `brew install heroku/brew/heroku`
- Login: `heroku login`

#### Backend Deployment:

```bash
# Navigate to backend
cd backend

# Create Heroku app
heroku create rainbow-bridge-school-api

# Configure database (using cloud MySQL or Postgres)
heroku addons:create jawsdb:kitefin
# or
heroku addons:create heroku-postgresql:mini

# Update application.properties for production
# Add to end of application.properties:
# spring.jpa.hibernate.ddl-auto=validate
# spring.datasource.url=jdbc:${JAWSDB_URL}

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Frontend Deployment:

```bash
# Deploy to Netlify (Easiest for React)
npm install -g netlify-cli
cd frontend
netlify deploy --prod --dir=build
```

### Option 2: Docker Deployment (Production-Ready)

#### Create Docker files:

**Dockerfile.backend** (already prepared):
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/school-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

**Dockerfile.frontend**:
```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Deploy with Docker Compose:
```bash
docker-compose up --build
```

### Option 3: AWS Deployment

#### Backend - AWS Elastic Beanstalk:
```bash
# Install EB CLI
pip install awsebcli

# Create application
eb init -p java-17 rainbow-bridge-school

# Create environment
eb create production

# Deploy
eb deploy
```

#### Frontend - AWS S3 + CloudFront:
```bash
# Upload build folder to S3
aws s3 sync build/ s3://your-bucket-name --delete

# Create CloudFront distribution for HTTPS
```

### Option 4: Manual Deployment to VPS (DigitalOcean, Linode, etc.)

#### Backend:
```bash
# Upload JAR to server
scp target/school-0.0.1-SNAPSHOT.jar user@your-server:/home/user/

# Run on server
ssh user@your-server
java -jar school-0.0.1-SNAPSHOT.jar
```

#### Frontend:
```bash
# Install Node & Nginx
apt-get install nodejs npm nginx

# Copy build folder
scp -r frontend/build user@your-server:/var/www/rainbow-bridge/

# Configure Nginx to serve React app
```

---

## 🔧 Production Configuration

### Backend Environment Variables:
```properties
spring.datasource.url=jdbc:mysql://host:3306/school_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=validate
server.port=8080
server.servlet.context-path=/api
```

### Frontend Environment Variables:
```
REACT_APP_API_URL=https://your-backend-domain.com/api
```

---

## 📋 Deployment Checklist

- [ ] Update database URL to production
- [ ] Update CORS settings for production domain
- [ ] Set environment variables
- [ ] Enable HTTPS/SSL
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Set up monitoring/alerts
- [ ] Test all API endpoints
- [ ] Test authentication (Admin & User)
- [ ] Load testing
- [ ] Security audit

---

## 🎯 Quick Start - Recommended: Netlify + Railway

**Frontend (Netlify):**
1. Push code to GitHub
2. Connect repo to Netlify
3. Deploy automatically

**Backend (Railway):**
1. Push code to GitHub
2. Connect to Railway
3. Set environment variables
4. Deploy with one click

---

## 📞 Support
For deployment issues, check:
- Backend logs: `docker logs app-name`
- Frontend console: Browser DevTools
- Server logs: `/var/log/app.log`

---

**Built with ❤️ for Rainbow Bridge School**

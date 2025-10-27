# School Management System - Setup Guide

## Option 1: Docker Setup (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Docker daemon running

### Quick Start
```bash
# Make the start script executable
chmod +x start.sh

# Start production environment
./start.sh prod

# Or start development environment
./start.sh dev
```

### Troubleshooting Docker Issues

If you encounter permission issues:

```bash
# Add your user to docker group (Linux)
sudo usermod -aG docker $USER
newgrp docker

# Or run with sudo (not recommended for production)
sudo ./start.sh prod
```

### Docker Commands Reference
```bash
# Development
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose -f docker-compose.prod.yml up --build -d

# Stop all
docker-compose down

# View logs
docker-compose logs -f

# Clean everything
docker system prune -a
```

## Option 2: Manual Setup (No Docker)

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation Steps

1. **Install dependencies**:
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client && npm install && cd ..
   ```

2. **Start the application**:
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start them separately:
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   npm run client
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Option 3: Production Build (No Docker)

### Build and Serve

1. **Build the frontend**:
   ```bash
   cd client && npm run build && cd ..
   ```

2. **Start the backend** (serves both API and frontend):
   ```bash
   npm run server
   ```

3. **Access the application**:
   - Application: http://localhost:5000

## Verification

After starting the application:

1. **Open your browser** and go to the application URL
2. **Login with demo accounts**:
   - Teacher: `teacher1` / `password123`
   - Student: `student1` / `password123`
   - Parent: `parent1` / `password123`
   - Admin: `admin` / `password123`

3. **Test the features**:
   - View schedules
   - Create assignments (teacher)
   - Record attendance (teacher)
   - View grades (student)
   - Check report cards

## Common Issues and Solutions

### Port Already in Use
```bash
# Find what's using the port
lsof -i :3000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Permission Denied (Docker)
```bash
# Fix Docker permissions
sudo chmod 666 /var/run/docker.sock
# Or add user to docker group
sudo usermod -aG docker $USER
```

### Node Modules Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json
npm install
cd client && npm install && cd ..
```

### Database Issues
```bash
# Clear database data
rm -rf server/data
# Restart the application
```

## Environment Variables

Create a `.env` file in the root directory:

```env
# Backend
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key-change-in-production

# Frontend
REACT_APP_API_URL=http://localhost:5000
```

## Development Workflow

1. **Make changes** to the code
2. **Hot reloading** automatically updates the application
3. **Check browser console** for any errors
4. **Test functionality** with different user roles
5. **Commit changes** when ready

## Production Deployment

### With Docker
```bash
# Build and start production containers
./start.sh prod

# Check status
./start.sh status

# View logs
./start.sh logs
```

### Without Docker
```bash
# Build frontend
cd client && npm run build && cd ..

# Start backend (serves everything)
NODE_ENV=production npm run server
```

## Monitoring and Maintenance

### Check Application Health
```bash
# Check if backend is responding
curl http://localhost:5000/api/profile

# Check if frontend is loading
curl http://localhost:3000
```

### View Logs
```bash
# Docker logs
docker-compose logs -f

# Manual logs (check terminal output)
```

### Backup Data
```bash
# Docker backup
docker run --rm -v school-data:/data -v $(pwd):/backup alpine tar czf /backup/school-data-backup.tar.gz -C /data .

# Manual backup
cp -r server/data school-data-backup
```

## Support

If you encounter issues:

1. **Check the logs** for error messages
2. **Verify all services** are running
3. **Check port availability**
4. **Review this setup guide**
5. **Check the main README.md** for additional information

## Next Steps

After successful setup:

1. **Explore the application** with different user roles
2. **Customize the interface** to match your needs
3. **Add more sample data** for testing
4. **Configure authentication** for production use
5. **Set up monitoring** and logging
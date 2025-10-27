# Docker Deployment Guide

This guide explains how to run the School Management System using Docker containers.

## Prerequisites

- Docker (version 20.10 or higher)
- Docker Compose (version 2.0 or higher)

## Quick Start

### Development Environment

For development with hot reloading:

```bash
# Start development environment
npm run docker:dev

# Or using docker-compose directly
docker-compose -f docker-compose.dev.yml up --build
```

This will start:
- Backend API server on port 5000
- Frontend development server on port 3000
- Hot reloading enabled for both services

### Production Environment

For production deployment:

```bash
# Start production environment
npm run docker:prod

# Or using docker-compose directly
docker-compose -f docker-compose.prod.yml up --build -d
```

This will start:
- Backend API server on port 5000
- Frontend served by Nginx on port 80
- Health checks enabled
- Data persistence with named volumes

## Accessing the Application

### Development
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production
- Frontend: http://localhost
- Backend API: http://localhost:5000

## Demo Accounts

The system comes with pre-configured demo accounts:

- **Teacher**: `teacher1` / `password123`
- **Student**: `student1` / `password123`
- **Parent**: `parent1` / `password123`
- **Admin**: `admin` / `password123`

## Docker Commands

### Basic Commands

```bash
# Start services
docker-compose up

# Start services in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs

# View logs for specific service
docker-compose logs backend
docker-compose logs frontend
```

### Development Commands

```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up --build

# Stop development environment
docker-compose -f docker-compose.dev.yml down

# Rebuild and start
docker-compose -f docker-compose.dev.yml up --build --force-recreate
```

### Production Commands

```bash
# Start production environment
docker-compose -f docker-compose.prod.yml up -d --build

# Stop production environment
docker-compose -f docker-compose.prod.yml down

# View production logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Maintenance Commands

```bash
# Clean up everything (containers, images, volumes)
docker-compose down -v --rmi all

# Remove unused containers and images
docker system prune

# View running containers
docker ps

# Access container shell
docker exec -it school-backend sh
docker exec -it school-frontend sh
```

## Data Persistence

### Development
- Data is stored in `./server/data` directory
- Changes persist between container restarts

### Production
- Data is stored in Docker named volume `school-data`
- Data persists even if containers are removed
- To backup data: `docker run --rm -v school-data:/data -v $(pwd):/backup alpine tar czf /backup/school-data-backup.tar.gz -C /data .`

## Environment Variables

### Backend
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 5000)

### Frontend
- `REACT_APP_API_URL`: Backend API URL
- `CHOKIDAR_USEPOLLING`: Enable file watching in Docker

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using the port
   lsof -i :3000
   lsof -i :5000
   
   # Kill the process or change ports in docker-compose.yml
   ```

2. **Permission denied errors**
   ```bash
   # Fix file permissions
   sudo chown -R $USER:$USER ./server/data
   ```

3. **Container won't start**
   ```bash
   # Check logs
   docker-compose logs backend
   docker-compose logs frontend
   
   # Rebuild containers
   docker-compose up --build --force-recreate
   ```

4. **Database not persisting**
   ```bash
   # Check volume mounts
   docker volume ls
   docker volume inspect school-data
   ```

### Health Checks

Production setup includes health checks:

```bash
# Check container health
docker ps

# Manual health check
curl http://localhost:5000/api/profile
curl http://localhost/
```

## Scaling

To scale the application:

```bash
# Scale backend (if using load balancer)
docker-compose up --scale backend=3

# Scale frontend (if using load balancer)
docker-compose up --scale frontend=2
```

## Security Considerations

1. **Change default passwords** in production
2. **Use environment variables** for sensitive data
3. **Enable HTTPS** in production
4. **Regular security updates** for base images
5. **Network isolation** using custom networks

## Monitoring

```bash
# Monitor resource usage
docker stats

# Monitor logs in real-time
docker-compose logs -f

# Check container health
docker inspect school-backend | grep Health
```

## Backup and Restore

### Backup
```bash
# Backup data volume
docker run --rm -v school-data:/data -v $(pwd):/backup alpine tar czf /backup/school-data-backup.tar.gz -C /data .
```

### Restore
```bash
# Restore data volume
docker run --rm -v school-data:/data -v $(pwd):/backup alpine tar xzf /backup/school-data-backup.tar.gz -C /data
```

## Development Workflow

1. **Make code changes** in your local files
2. **Hot reloading** automatically updates the containers
3. **View logs** to debug issues
4. **Test changes** in the browser
5. **Commit changes** when ready

## Production Deployment

1. **Build production images**
2. **Deploy to production server**
3. **Configure reverse proxy** (if needed)
4. **Set up SSL certificates**
5. **Configure monitoring and logging**
6. **Set up automated backups**

## Support

For issues or questions:
1. Check the logs: `docker-compose logs`
2. Verify container health: `docker ps`
3. Check resource usage: `docker stats`
4. Review this documentation
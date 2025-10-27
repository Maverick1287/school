#!/bin/bash

# School Management System Docker Startup Script

echo "🏫 School Management System"
echo "=========================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Function to display help
show_help() {
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  dev     Start development environment (with hot reloading)"
    echo "  prod    Start production environment"
    echo "  stop    Stop all containers"
    echo "  clean   Stop and remove all containers, images, and volumes"
    echo "  logs    Show logs from all containers"
    echo "  status  Show status of all containers"
    echo "  help    Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 dev     # Start development environment"
    echo "  $0 prod    # Start production environment"
    echo "  $0 stop    # Stop all containers"
}

# Function to start development environment
start_dev() {
    echo "🚀 Starting development environment..."
    docker-compose -f docker-compose.dev.yml up --build
}

# Function to start production environment
start_prod() {
    echo "🚀 Starting production environment..."
    docker-compose -f docker-compose.prod.yml up --build -d
    echo ""
    echo "✅ Production environment started!"
    echo "🌐 Frontend: http://localhost"
    echo "🔧 Backend API: http://localhost:5000"
    echo ""
    echo "Demo accounts:"
    echo "  Teacher: teacher1 / password123"
    echo "  Student: student1 / password123"
    echo "  Parent: parent1 / password123"
    echo "  Admin: admin / password123"
}

# Function to stop containers
stop_containers() {
    echo "🛑 Stopping all containers..."
    docker-compose -f docker-compose.dev.yml down 2>/dev/null
    docker-compose -f docker-compose.prod.yml down 2>/dev/null
    echo "✅ All containers stopped!"
}

# Function to clean up
clean_up() {
    echo "🧹 Cleaning up containers, images, and volumes..."
    docker-compose -f docker-compose.dev.yml down -v --rmi all 2>/dev/null
    docker-compose -f docker-compose.prod.yml down -v --rmi all 2>/dev/null
    echo "✅ Cleanup completed!"
}

# Function to show logs
show_logs() {
    echo "📋 Showing logs from all containers..."
    docker-compose -f docker-compose.dev.yml logs 2>/dev/null || docker-compose -f docker-compose.prod.yml logs
}

# Function to show status
show_status() {
    echo "📊 Container status:"
    docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
}

# Main script logic
case "${1:-help}" in
    dev)
        start_dev
        ;;
    prod)
        start_prod
        ;;
    stop)
        stop_containers
        ;;
    clean)
        clean_up
        ;;
    logs)
        show_logs
        ;;
    status)
        show_status
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "❌ Unknown option: $1"
        echo ""
        show_help
        exit 1
        ;;
esac
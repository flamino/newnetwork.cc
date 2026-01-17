# Docker Setup Guide

This guide explains how to build and run the newnetwork.cc application using Docker.

## Prerequisites

### Install Docker Desktop

**Docker Desktop must be installed and running before you can use Docker commands.**

1. **Download Docker Desktop:**
   - **macOS**: Download from [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
   - Or install via Homebrew: `brew install --cask docker`

2. **Install and Start Docker Desktop:**
   - Open the downloaded `.dmg` file
   - Drag Docker to Applications folder
   - Launch Docker Desktop from Applications
   - Wait for Docker to start (you'll see a Docker icon in your menu bar)

3. **Verify Installation:**
   ```bash
   docker --version
   docker compose version
   ```
   
   If these commands work, Docker is installed correctly.

**Note**: Docker Desktop includes both Docker and Docker Compose, so no separate installation is needed.

## Quick Start

### Using Docker Compose (Recommended)

1. **Build and run the container:**
   ```bash
   docker compose up --build
   ```

2. **Run in detached mode:**
   ```bash
   docker compose up -d --build
   ```

3. **View logs:**
   ```bash
   docker compose logs -f
   ```

4. **Stop the container:**
   ```bash
   docker compose down
   ```

### Using Docker Commands

1. **Build the Docker image:**
   ```bash
   docker build -t newnetwork-cc .
   ```

2. **Run the container:**
   ```bash
   docker run -p 3000:3000 --name newnetwork-cc newnetwork-cc
   ```

3. **Run in detached mode:**
   ```bash
   docker run -d -p 3000:3000 --name newnetwork-cc newnetwork-cc
   ```

4. **View logs:**
   ```bash
   docker logs -f newnetwork-cc
   ```

5. **Stop and remove the container:**
   ```bash
   docker stop newnetwork-cc
   docker rm newnetwork-cc
   ```

## Accessing the Application

Once the container is running, access the application at:
- **Local**: http://localhost:3000
- **Network**: http://your-ip-address:3000

## Environment Variables

You can pass environment variables to the container:

### Using Docker Compose

Edit `docker-compose.yml` and add environment variables:

```yaml
environment:
  - NODE_ENV=production
  - NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Using Docker Run

```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_PUBLIC_APP_URL=http://localhost:3000 \
  --name newnetwork-cc \
  newnetwork-cc
```

## Building for Different Environments

### Development Build

The Dockerfile builds for production by default. For development:

1. Modify the Dockerfile to use `npm run dev` instead of `npm run build`
2. Or use the local development server: `npm run dev`

### Production Build

The current Dockerfile is optimized for production:
- Multi-stage build for smaller image size
- Standalone Next.js output
- Non-root user for security
- Minimal dependencies

## Image Size Optimization

The Dockerfile uses a multi-stage build to minimize the final image size:
- **Stage 1 (deps)**: Installs dependencies
- **Stage 2 (builder)**: Builds the application
- **Stage 3 (runner)**: Creates minimal runtime image

## Troubleshooting

### "command not found: docker" Error

If you see `zsh: command not found: docker` or similar errors:

1. **Docker Desktop is not installed:**
   - Download and install Docker Desktop from [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
   - Or install via Homebrew: `brew install --cask docker`

2. **Docker Desktop is not running:**
   - Open Docker Desktop from Applications
   - Wait for it to fully start (check the menu bar icon)
   - The Docker icon should be visible in your menu bar when running

3. **Verify Docker is working:**
   ```bash
   docker --version
   ```
   If this works, Docker is installed and running correctly.

4. **Restart your terminal:**
   - After installing Docker Desktop, close and reopen your terminal
   - This ensures the PATH is updated

### Container won't start

1. **Check logs:**
   ```bash
   docker logs newnetwork-cc
   ```

2. **Verify port is available:**
   ```bash
   lsof -i :3000
   ```

3. **Rebuild the image:**
   ```bash
   docker compose build --no-cache
   ```

### Build fails

1. **Clear Docker cache:**
   ```bash
   docker system prune -a
   ```

2. **Check Node.js version compatibility:**
   - The Dockerfile uses Node.js 20
   - Ensure your local Node.js version is compatible

### Permission issues

The container runs as a non-root user (`nextjs`) for security. If you encounter permission issues:

1. Check file permissions in the container
2. Verify the user has access to necessary directories

## Health Check

The docker-compose.yml includes a health check that verifies the application is responding. Check health status:

```bash
docker ps
```

Look for the `STATUS` column to see health check results.

## Stopping and Cleaning Up

### Stop containers:
```bash
docker compose down
```

### Remove containers and volumes:
```bash
docker compose down -v
```

### Remove the image:
```bash
docker rmi newnetwork-cc
```

## Next Steps

After testing locally with Docker:

1. Test the application at http://localhost:3000
2. Verify all features work correctly
3. Check that the domain parking page displays properly
4. Test with different domain names (if using host headers)

## Production Deployment

For production deployment to Digital Ocean:

1. Build the image on the server or use CI/CD
2. Use the static export configuration for Nginx-only deployment
3. Or use this Docker setup with a container orchestration system

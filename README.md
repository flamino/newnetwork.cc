# newnetwork.cc

A Next.js application built with TypeScript, Tailwind CSS, and modern web development best practices.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or yarn/pnpm/bun)
- **Git** for version control
- **Docker Desktop** (for Docker testing) - [Download here](https://www.docker.com/products/docker-desktop/)

## How to Clone

Clone the repository using one of the following methods:

### Using HTTPS
```bash
git clone https://github.com/flamino/newnetwork.cc.git
cd newnetwork.cc
```

### Using SSH
```bash
git clone git@github.com:flamino/newnetwork.cc.git
cd newnetwork.cc
```

## How to Build

### Install Dependencies

First, install all project dependencies:

```bash
npm install
```

### Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your environment-specific values.

### Build the Application

Build the production-ready application:

```bash
npm run build
```

This will:
- Compile TypeScript
- Optimize assets
- Generate static pages where possible
- Create an optimized production build in the `.next` directory

## How to Run

### Development Mode

Run the development server with hot-reload:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

The page auto-updates as you edit files.

### Production Mode

First, build the application (see above), then start the production server:

```bash
npm run build
npm start
```

The production server will run on [http://localhost:3000](http://localhost:3000)

### Docker (Recommended for Testing)

**Prerequisite**: Make sure Docker Desktop is installed and running. See [DOCKER.md](./DOCKER.md) for installation instructions.

Build and run the application using Docker:

```bash
# Using Docker Compose (easiest)
docker compose up --build

# Or using Docker directly
docker build -t newnetwork-cc .
docker run -p 3000:3000 newnetwork-cc
```

The application will be available at [http://localhost:3000](http://localhost:3000)

For detailed Docker instructions, see [DOCKER.md](./DOCKER.md).

### Other Available Scripts

- `npm run lint` - Run ESLint to check code quality
- `npm test` - Run the test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report (target: 80%)

## API Endpoints

### Health Check

The application includes a health check endpoint for monitoring:

- **Endpoint**: `/api/health`
- **Methods**: `GET`, `HEAD`
- **API Subdomain**: `https://api.newnetwork.cc/health` (when configured)

Example response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-17T09:00:00.000Z",
  "uptime": 3600,
  "environment": "production",
  "version": "1.0.0",
  "service": "newnetwork.cc",
  "checks": {
    "server": "ok",
    "memory": {
      "used": 45,
      "total": 128,
      "unit": "MB"
    },
    "uptime": 3600
  }
}
```

For detailed API documentation, see [docs/api-subdomain-setup.md](./docs/api-subdomain-setup.md).

## Testing

This project maintains a minimum test coverage of 80%. Run tests with:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Project Structure

```
newnetwork.cc/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # Reusable React components
│   ├── lib/             # Utility functions and helpers
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript type definitions
│   └── utils/           # Utility functions
├── __tests__/           # Test files
├── docs/                # Documentation with Mermaid diagrams
├── public/              # Static assets
└── README.md            # This file
```

## Documentation

Comprehensive documentation including workflow diagrams can be found in the `docs/` directory. All workflows are documented using Mermaid diagrams.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Contributing

1. Create a feature branch from `main`
2. Make your changes with proper JSDoc documentation
3. Write tests to maintain 80% coverage
4. Ensure all tests pass
5. Submit a pull request

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Docker Setup for OTA API

This project includes a complete Docker Compose setup with PostgreSQL and Redis.

## Services

- **app**: AdonisJS application (port 3333)
- **postgres**: PostgreSQL database (port 5432)
- **redis**: Redis cache (port 6379)
- **pgadmin**: Database management interface (port 5050)

## Quick Start

1. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

2. **Set up environment variables** in `.env`:
   ```env
   # Application Configuration
   NODE_ENV=development
   PORT=3333
   APP_KEY=your-app-key-here
   HOST=0.0.0.0
   LOG_LEVEL=info

   # Database Configuration
   DB_HOST=postgres
   DB_PORT=5432
   DB_USER=ota_user
   DB_PASSWORD=ota_password
   DB_DATABASE=ota_database

   # Session Configuration
   SESSION_DRIVER=cookie

   # Redis Configuration (optional, for caching/sessions)
   REDIS_HOST=redis
   REDIS_PORT=6379

   # pgAdmin Configuration (optional)
   PGADMIN_EMAIL=admin@ota.com
   PGADMIN_PASSWORD=admin123
   ```

3. **Start all services**:
   ```bash
   docker-compose up -d
   ```

4. **Run database migrations**:
   ```bash
   docker-compose exec app node ace migration:run
   ```

## Development Commands

- **Start services**: `docker-compose up -d`
- **Stop services**: `docker-compose down`
- **View logs**: `docker-compose logs -f app`
- **Access app shell**: `docker-compose exec app sh`
- **Run migrations**: `docker-compose exec app node ace migration:run`
- **Run seeds**: `docker-compose exec app node ace db:seed`

## Access Points

- **AdonisJS App**: http://localhost:3333
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

## Database Connection

To connect to PostgreSQL from your local machine:
- Host: localhost
- Port: 5432
- User: ota_user
- Password: ota_password
- Database: ota_database

## Volumes

Data is persisted in Docker volumes:
- `postgres_data`: PostgreSQL data
- `redis_data`: Redis data

## Health Checks

The services include health checks to ensure they're running properly:
- PostgreSQL: Checks if database is ready
- Redis: Pings Redis server
- App: Depends on database services

## Troubleshooting

1. **Port conflicts**: If ports are already in use, modify the port mappings in `docker-compose.yml`
2. **Permission issues**: Ensure Docker has proper permissions
3. **Database connection**: Wait for PostgreSQL to fully start before running migrations
4. **Node modules**: If you encounter module issues, rebuild the container: `docker-compose build --no-cache` 
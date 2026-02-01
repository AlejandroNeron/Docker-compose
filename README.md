# react-java-mysql (local sample)

Three services with Docker Compose:

- **frontend**: React (Vite) on port **3000**
- **backend**: Spring Boot on port **8080**
- **db**: MySQL 8 (persistent volume)

## Run

```bash
cd react-java-mysql
docker compose up -d --build
```

Open: http://localhost:3000

## Stop

```bash
docker compose down
```

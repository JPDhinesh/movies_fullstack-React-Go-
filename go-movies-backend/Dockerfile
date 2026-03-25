# Go backend image for go-movies-backend
# Use official Go slim image
FROM golang:1.25-alpine AS builder
WORKDIR /app

# Install git for module downloads
RUN apk add --no-cache git

# Copy Go module files and download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy application source
COPY . .

# Build binary
RUN go build -o /app/bin/go-movies-api ./cmd/api

# Final lightweight image
FROM alpine:3.18
WORKDIR /app

# required for SSL maybe and other dependencies
RUN apk add --no-cache ca-certificates
COPY --from=builder /app/bin/go-movies-api /app/go-movies-api
EXPOSE 8080

CMD ["/app/go-movies-api", "-dsn", "host=postgres port=5432 user=postgres password=postgres dbname=movies sslmode=disable timezone=UTC connect_timeout=5", "-cookie-domain", "localhost", "-domain", "localhost"]

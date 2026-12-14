
# Schemly Docker Development Guide

## First-Time Setup

Copy the environment template:

    Copy-Item .env.example .env

Configure your local database password in .env.

Build and start all services:

    docker compose up -d --build

## Daily Development

Start the environment:

    docker compose up -d

Check container status:

    docker compose ps

Stop the environment:

    docker compose down

## View Logs

Frontend:

    docker compose logs --tail=30 frontend

Backend:

    docker compose logs --tail=30 backend

Database:

    docker compose logs --tail=30 database

## Restart Services

    docker compose restart frontend

    docker compose restart backend

## Access PostgreSQL

    docker compose exec database psql -U schemly_user -d schemly

Exit PostgreSQL:

    \q

## Rebuild Images

    docker compose up -d --build

## Synchronize Frontend Dependencies

    docker compose exec frontend npm ci

    docker compose restart frontend

## Important Warning

Do not execute docker compose down -v unless intentionally deleting persistent database storage and dependency volumes.

Never commit the .env file or confidential datasets.

# Onsen Backend - using node version 20.x

[![Develop CI](https://github.com/OnsenPools/onsen-backend/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/OnsenPools/onsen-backend/actions/workflows/ci.yml)

### 1. Clone repository
`https://github.com/the-cev7/nestjs-codebase.git`

### 2. Setup project with docker

- Start docker with docker compose `docker-compose.yml`

```
cp .env.example .env
docker-compose up -d
```

- Database migrate run the following commands inside docker

```
yarn migration:run
```

Then, run the following commands inside docker
```
yarn & yarn dev
```

### 3. Access to localhost
- Create user
```bash
curl -X POST 'localhost:1367/user/store' \
 -H 'accept: application/json' \
 -H 'content-type: application/json' \
 -d '{
    "public_address": "0x30E0400C901EE7ec14f1CbD26a7C94152D8AF29d",
    "nonce" : "4MIjEPaL0DKZNBv5L1wwjGreL6skhdQh"
}'
```

### 4. Stop container
```
$ docker-compose down
```

### 5. Setup database
- Create new table with commands inside docker
```
name=create_nameTables_table yarn mi:cr
```

- Generate all entities with commands inside docker
```
name=create_current_table yarn mi:gen
```

### 6. Testing
- Run commands inside docker
```
yarn test
```

### 7. Link Swagger
`http://localhost:1367/swagger/api`

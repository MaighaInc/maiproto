# 13_jwtAuth

Log in, get a JSON Web Token, then call a protected route with it.

## Needs

- Node.js 20
- No database. The users live in memory: alice / secret and bob / hunter2.

## Run

```bash
cd node/hworlds/13_jwtAuth
npm install
npm start
```

Open http://localhost:3013 to use the small login form.

Or use curl:

```bash
# 1. Log in and get a token.
curl -s -X POST http://localhost:3013/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"secret"}'

# 2. Put the token in a shell variable.
TOKEN=$(curl -s -X POST http://localhost:3013/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"secret"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

# 3. Call the protected route.
curl -s http://localhost:3013/profile -H "Authorization: Bearer $TOKEN"

# 4. Call it without a token. You get 401.
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3013/profile
```

Set `JWT_SECRET` to sign with your own key. If you do not set it, the app uses `dev-secret` and prints a warning.

## What you see

Step 3 returns:

```json
{"id":1,"username":"alice","role":"admin","tokenExpiresAt":"2026-12-13T13:00:00.000Z"}
```

Step 4 returns `401`. The token refuses the request, so the route does not run.

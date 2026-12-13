# 14_graphql

An Apollo GraphQL server with two queries and one mutation.

## Needs

- Node.js 20
- No database. The books live in memory.

## Run

```bash
cd node/hworlds/14_graphql
npm install
npm start
```

Open http://localhost:3014 to use the Apollo Sandbox in a browser.

Or use curl:

```bash
# Query: read all books.
curl -s http://localhost:3014/ \
  -H "Content-Type: application/json" \
  -d '{"query":"{ books { id title author } }"}'

# Mutation: add a book.
curl -s http://localhost:3014/ \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { addBook(title: \"Snow Crash\", author: \"Neal Stephenson\") { id title author } }"}'

# Query: read one book by id.
curl -s http://localhost:3014/ \
  -H "Content-Type: application/json" \
  -d '{"query":"{ book(id: 3) { title author } }"}'
```

## What you see

The first query returns:

```json
{"data":{"books":[{"id":"1","title":"Dune","author":"Frank Herbert"},{"id":"2","title":"Neuromancer","author":"William Gibson"}]}}
```

The mutation returns the new book with `"id":"3"`. The next query finds it.

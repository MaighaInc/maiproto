const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');

// Demo data. A real app reads from a database.
const books = [
  { id: 1, title: 'Dune', author: 'Frank Herbert' },
  { id: 2, title: 'Neuromancer', author: 'William Gibson' },
];

// The schema: what a client may ask for.
const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!): Book!
  }
`;

// One function for each field in the schema.
const resolvers = {
  Query: {
    books: () => books,
    book: (_, { id }) => books.find((b) => String(b.id) === id) || null,
  },
  Mutation: {
    addBook: (_, { title, author }) => {
      const id = books.length ? books[books.length - 1].id + 1 : 1;
      const book = { id, title, author };
      books.push(book);
      return book;
    },
  },
};

async function main() {
  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    listen: { port: process.env.PORT || 3014 },
  });

  console.log(`GraphQL server ready at ${url}`);
  console.log(`Open ${url} in a browser for the Apollo Sandbox.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

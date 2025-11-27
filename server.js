// server.js
const { ApolloServer, gql } = require('apollo-server');
const { v4: uuidv4 } = require('uuid');

// Données en mémoire
let books = [
  {
    id: '1',
    titre: 'Alix au pays des merveilles',
    editeur: 'Presence Africaine',
    nomEcrivain: 'Chancelvie',
    edition: '1ère édition',
    dateSortie: '2025-04-07'
  }
];

// Schéma
const typeDefs = gql`
  type Book {
    id: ID!
    titre: String!
    editeur: String!
    nomEcrivain: String!
    edition: String
    dateSortie: String!
  }

  input BookInput {
    titre: String!
    editeur: String!
    nomEcrivain: String!
    edition: String
    dateSortie: String!
  }

  type Query {
    book(id: ID!): Book
    books: [Book!]!
  }

  type Mutation {
    createBook(input: BookInput!): Book!
    updateBook(id: ID!, input: BookInput!): Book
    deleteBook(id: ID!): Boolean!
  }
`;

// Résolveurs
const resolvers = {
  Query: {
    book: (_, { id }) => books.find(book => book.id === id),
    books: () => books,
  },

  Mutation: {
    createBook: (_, { input }) => {
      const newBook = { id: uuidv4(), ...input };
      books.push(newBook);
      return newBook;
    },

    updateBook: (_, { id, input }) => {
      const index = books.findIndex(book => book.id === id);
      if (index === -1) throw new Error('Livre non trouvé');
      
      books[index] = { ...books[index], ...input };
      return books[index];
    },

    deleteBook: (_, { id }) => {
      const index = books.findIndex(book => book.id === id);
      if (index === -1) return false;
      
      books.splice(index, 1);
      return true;
    }
  }
};

// Démarrage du serveur
const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`API GraphQL prête sur ${url}`);
});
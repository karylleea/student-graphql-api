const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');

const typeDefs = `#graphql

    type Student {
        id: ID!
        name: String!
        age: Int!
        course: String!
    }

    type Query {
        students: [Student!]!
        student(id: ID!): Student
    }

`;

let students = [
    {
        id: "1",
        name: "Julianne P. Magcuha",
        age: 20,
        course: "BSIT"
    },
    {
        id: "2",
        name: "Jovelyn C. Selodio",
        age: 21,
        course: "BSIT"
    },
    {
        id: "3",
        name: "Karylle Angel M. Manguray",
        age: 22,
        course: "BSIT"
    },
    {
        id: "4",
        name: "Shiela Marie Ursua",
        age: 21,
        course: "BSIT"
    }
];

const resolvers = {
    Query: {
        students: () => {
            return students;
        },
        student: (_, args) => {
            return students.find(student => student.id === args.id);
        }
    }
};

const server = new ApolloServer({
    typeDefs, 
    resolvers
});

startStandaloneServer(server, {
    listen: {
        port: 4000
    }
}).then (({ url }) => {
    console.log(`GraphQL Server running at ${url}`); 
});
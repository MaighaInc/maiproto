// gRPC client: calls SayHello with a name from the command line.
const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PORT = process.env.PORT || 50051;
const PROTO_PATH = path.join(__dirname, 'hello.proto');
const name = process.argv[2] || 'World';

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const helloProto = grpc.loadPackageDefinition(packageDefinition);

const client = new helloProto.Greeter(
  `localhost:${PORT}`,
  grpc.credentials.createInsecure()
);

// The second argument holds the error. It is null on success.
client.SayHello({ name }, (err, reply) => {
  if (err) {
    console.error('Error:', err.message);
    console.error('Is the server running? Try: node server.js');
    process.exit(1);
  }
  console.log(reply.message);
});

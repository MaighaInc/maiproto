// gRPC server: reads hello.proto and answers SayHello calls.
const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PORT = process.env.PORT || 50051;
const PROTO_PATH = path.join(__dirname, 'hello.proto');

// Load the proto file into a JavaScript object.
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const helloProto = grpc.loadPackageDefinition(packageDefinition);

// One function for each rpc in the service.
function sayHello(call, callback) {
  console.log(`Request from: ${call.request.name}`);
  callback(null, { message: `Hello ${call.request.name}, from gRPC` });
}

const server = new grpc.Server();
server.addService(helloProto.Greeter.service, { sayHello });

server.bindAsync(
  `0.0.0.0:${PORT}`,
  grpc.ServerCredentials.createInsecure(),
  (err) => {
    if (err) {
      console.error('Error:', err.message);
      process.exit(1);
    }
    console.log(`gRPC server on port ${PORT}. Press Ctrl+C to stop.`);
  }
);

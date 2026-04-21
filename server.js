'use strict';

const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

// Fonction appelée par le client
function sayHello(call, callback) {

  callback(null, { message: `Bonjour Ons` });
}
function sayBy(call, callback) {
  
  callback(null, { message: `Bonsoir Ons!` });
}

// Création serveur
const server = new grpc.Server();

server.addService(helloProto.Greeter.service, {
  sayHello,
  sayBy
});

// Lancer serveur
server.bindAsync(
  '0.0.0.0:50051',
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("Serveur gRPC démarré sur le port 50051");
  }
);
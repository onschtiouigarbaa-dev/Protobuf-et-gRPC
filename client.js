'use strict';

const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = path.join(__dirname, 'hello.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

// Connexion au serveur
const client = new helloProto.Greeter(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

// Appel de la fonction
client.sayHello({ name: 'TestUser' }, (err, response) => {
  if (err) {
    console.error(err);
  } else {
    console.log('Réponse :', response.message);
  }
});
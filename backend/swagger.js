import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'Mi API Express',
    version: '1.0.0',
  },
  host: 'localhost:3001',
};

const outputFile = './swagger-output.json';
const routes = ['./index.js'];

swaggerAutogen()(outputFile, routes, doc);

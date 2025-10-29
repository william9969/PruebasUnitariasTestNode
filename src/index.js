import express from "express";
const expressGraphqlHTTP = require('express-graphql');
const schema = require ('./schema.js');
import { buildSchema } from "graphql";
import mongoose from "mongoose";

const app=express();

mongoose.connect("mongodb://localhost:27017/mean_graphql")
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error al conectar a Mongo:", err));


app.get('/',(req,res)=>{
    res.json({
    message:'GRAPHQL Empleados'
    })
});

const root = {
  hello: () => "world"
};

app.use('/graphql',expressGraphqlHTTP.graphqlHTTP({
graphiql:true,
  schema,
  rootValue: root,
  graphiql: true
}
));


const server= app.listen('3800');
console.log('Server corriendo en el puerto',3800);
module.exports=server;

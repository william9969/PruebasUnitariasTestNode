import  {empleados} from "./sample";
import Departamento from "./models/Departamento.js";

export const resolvers={
    Query:{
    saludar(root,{name},context){
        console.log(context);
        return `Hola ${name}!`;
    },
    empleados(){
        return empleados;
    },
    departamento: async (_, { nombre }) => {
            return await Departamento.findOne({ nombre });
    },
    departamentos: async () => {
        return await Departamento.find();
    }
    },
    Mutation: {
        createEmpleado: (_, { input }) => {
            input._id = empleados.length + 1;
            empleados.push(input);
            return input;
        },
        createDepartamento: async (_, { input }) => {
            const nuevoDepto = new Departamento(input);
            await nuevoDepto.save();
            console.log("Nuevo departamento creado:", nuevoDepto);
            return nuevoDepto;
        },
    }
};
import { Router } from "express";
import { ClienteController } from "../controller/cliente.controller";

const clienteRouter = Router();
const controller = new ClienteController();

clienteRouter.post("/addcliente", controller.create);
clienteRouter.get("/listarclientes", controller.getAll);
clienteRouter.get("/listarcliente/:id", controller.getById);
clienteRouter.put("/atualizarcliente/:id", controller.updateCliente);
clienteRouter.delete("/deleteclientes/:id", controller.deleteCliente);

export default clienteRouter;
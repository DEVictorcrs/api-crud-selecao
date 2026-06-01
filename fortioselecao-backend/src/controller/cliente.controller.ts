import { Request, Response } from "express";
import { ClienteService } from "../service/cliente.service";

export class ClienteController {
    private clienteService: ClienteService;

    constructor() {
        this.clienteService = new ClienteService();
    }

    create = async (req: Request, res: Response): Promise<void> => {
        try {
            console.log('A iniciar a criação de cliente...');
            
            const cliente = await this.clienteService.addClient(req.body);
            
            res.status(201).json(cliente);
            
        } catch (error: any) {
            console.error("Erro no Controller (Create):", error);
            
            const status = error.message.includes("obrigatório") ? 400 : 500;
            
            res.status(status).json({ error: error.message });
        }
    };

    getAll = async (_req: Request, res: Response): Promise<void> => {
        try {
            const clientes = await this.clienteService.getAll();
            
            res.status(200).json(clientes);
            
        } catch (error: any) {
            console.error("Erro no Controller (GetAll):", error);
            res.status(500).json({ error: "Erro interno ao listar clientes." });
        }
    };

    getById = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id as string; 
            const data = await this.clienteService.getById(id);
            
            res.status(200).json(data);
            
        } catch (error: any) {
            const status = error.message.includes("não encontrado") ? 404 : 400;
            res.status(status).json({ error: error.message });
        }
    };

    updateCliente = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id as string;
            console.log(`A iniciar a atualização do cliente ID: ${id}`);
            
            const updatedData = await this.clienteService.clientUpdate(id, req.body);
            
            res.status(200).json(updatedData);
            
        } catch (error: any) {
            const status = error.message.includes("não encontrado") ? 404 : 400;
            res.status(status).json({ error: error.message });
        }
    };

    deleteCliente = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id as string;
            await this.clienteService.clientDelete(id);
            
            res.status(204).send();
            
        } catch (error: any) {
            const status = error.message.includes("não encontrado") ? 404 : 400;
            res.status(status).json({ error: error.message });
        }
    };
}
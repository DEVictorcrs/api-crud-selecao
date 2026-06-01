import { ClienteRepository } from '../repository/cliente.repository';
import { ClienteDto } from '../dtos/clienteDto';

export class ClienteService {
    private repository: ClienteRepository;

    constructor() {
        this.repository = new ClienteRepository();
    }

    async addClient(data: any) {
        if (!data.nome || !data.cnpj) {
            throw new Error("Os campos Nome e CNPJ são obrigatórios.");
        }

        const clienteLimpo = new ClienteDto(data);

        return await this.repository.addClient(clienteLimpo);
    }

    async getAll() {
        return await this.repository.getAll();
    }

    async getById(id: string) {
        const cliente = await this.repository.getById(id);
        
        if (!cliente) {
            throw new Error("Cliente não encontrado na base de dados.");
        }
        
        return cliente;
    }

    async clientUpdate(id: string, data: any) {
        const clienteExiste = await this.repository.getById(id);
        if (!clienteExiste) {
            throw new Error("Não é possível atualizar: Cliente não encontrado.");
        }

        const clienteLimpo = new ClienteDto(data);

        return await this.repository.clientUpdate(id, clienteLimpo);
    }

    async clientDelete(id: string) {
        const clienteExiste = await this.repository.getById(id);
        if (!clienteExiste) {
            throw new Error("Não é possível excluir: Cliente não encontrado.");
        }

        return await this.repository.clientDelete(id);
    }
}
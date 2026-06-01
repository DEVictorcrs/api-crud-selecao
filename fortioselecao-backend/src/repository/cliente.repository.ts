import { query, getClient } from '../config/database';
import { ClienteDto } from '../dtos/clienteDto';

export class ClienteRepository {

    async addClient(cliente: ClienteDto): Promise<any> {
        const db = await getClient(); 
    
        try {
            await db.query('BEGIN'); 
    
            const insertCliente = `
                INSERT INTO clientes (nome, cnpj, segmento, createdat)
                VALUES ($1, $2, $3, NOW()) RETURNING id;
            `;
            const resultCliente = await db.query(insertCliente, [cliente.nome, cliente.cnpj, cliente.segmento]);
            const clienteId = resultCliente.rows[0].id;
    
            const insertEndereco = `
                INSERT INTO endereco (idcliente, cep, logradouro, numero, bairro, cidade, estado)
                VALUES ($1, $2, $3, $4, $5, $6, $7);
            `;
            
            
            const endereco = cliente.endereco || {}; 
    
           
            await db.query(insertEndereco, [
                clienteId, 
                endereco.cep || '', 
                endereco.logradouro || '', 
                endereco.numero || '', 
                endereco.bairro || '', 
                endereco.cidade || '', 
                endereco.estado || ''
            ]);
    
            await db.query('COMMIT'); 
            return this.getById(clienteId); 
    
        } catch (error) {
            await db.query('ROLLBACK'); 
            throw error;
        } finally {
            db.release(); 
        }
    }

    async getAll(): Promise<any[]> {
        const result = await query(`
            SELECT 
                c.id, c.nome, c.cnpj, c.segmento, c.createdat,
                e.cep, e.logradouro, e.numero, e.bairro, e.cidade, e.estado
            FROM clientes c
            LEFT JOIN endereco e ON c.id = e.idcliente
            ORDER BY c.createdat DESC;
        `);
        return result.rows;
    }

    async getById(id: string): Promise<any | null> {
        const result = await query(`
            SELECT 
                c.id, c.nome, c.cnpj, c.segmento, c.createdat,
                e.cep, e.logradouro, e.numero, e.bairro, e.cidade, e.estado
            FROM clientes c
            LEFT JOIN endereco e ON c.id = e.idcliente
            WHERE c.id = $1;
        `, [id]);

        if (result.rows.length === 0) return null; 
        
        return result.rows[0]; 
    }

    
    async clientDelete(id: string): Promise<boolean> {
        const db = await getClient(); 

        try {
            await db.query('BEGIN'); 

            
            await db.query(`DELETE FROM endereco WHERE idcliente = $1`, [id]);
            
            
            const result = await db.query(`DELETE FROM clientes WHERE id = $1`, [id]);

            await db.query('COMMIT'); 
            return (result.rowCount ?? 0) > 0; 

        } catch (error) {
            await db.query('ROLLBACK'); 
            throw error;
        } finally {
            db.release(); 
        }
    }

    async clientUpdate(id: string, cliente: ClienteDto): Promise<any> {
        const db = await getClient(); 

        try {
            await db.query('BEGIN'); 

            const updateClienteText = `
                UPDATE clientes 
                SET nome = $1, cnpj = $2, segmento = $3
                WHERE id = $4;
            `;
            await db.query(updateClienteText, [
                cliente.nome, 
                cliente.cnpj, 
                cliente.segmento, 
                id
            ]);

            const updateEnderecoText = `
                UPDATE endereco 
                SET cep = $1, logradouro = $2, numero = $3, bairro = $4, cidade = $5, estado = $6
                WHERE idcliente = $7;
            `;
            const endereco = cliente.endereco;
            await db.query(updateEnderecoText, [
                endereco.cep, 
                endereco.logradouro, 
                endereco.numero, 
                endereco.bairro, 
                endereco.cidade, 
                endereco.estado, 
                id
            ]);

            await db.query('COMMIT'); 
            return this.getById(id); 

        } catch (error) {
            await db.query('ROLLBACK'); 
            throw error;
        } finally {
            db.release(); 
        }
    }
}
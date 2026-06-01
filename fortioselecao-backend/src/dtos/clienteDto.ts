import { EnderecoDto } from "./enderecoDto";

export class ClienteDto {
    public id?: string;
    public nome: string;
    public cnpj: string;
    public segmento: string;
    public criado_em?: Date;
    
    public endereco: EnderecoDto; 

    constructor(data: any) {
        this.id = data.id;
        this.nome = data.nome;
        this.cnpj = data.cnpj;
        this.segmento = data.segmento;
        this.criado_em = data.criado_em;
        this.endereco = new EnderecoDto(data.endereco || data);
    }
}
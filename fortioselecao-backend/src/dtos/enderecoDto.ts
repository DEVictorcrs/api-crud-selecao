export class EnderecoDto {
    public id?: string;
    public idcliente?: string; // A nossa chave estrangeira
    public cep: string;
    public logradouro: string; 
    public numero: string;
    public bairro: string;
    public cidade: string;
    public estado: string;

    constructor(data: any) {
        this.id = data.id;
        this.idcliente = data.idcliente;
        this.cep = data.cep;
        this.logradouro = data.logradouro || data.endereco; // Mantendo a proteção
        this.numero = data.numero;
        this.bairro = data.bairro;
        this.cidade = data.cidade;
        this.estado = data.estado;
    }
}
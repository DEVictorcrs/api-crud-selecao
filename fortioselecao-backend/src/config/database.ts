import { Pool, PoolConfig } from 'pg';
import dotenv from 'dotenv';

// Inicializa a leitura do arquivo .env
dotenv.config();

// 1. Configuração da Piscina de Conexões (Pool)
const dbConfig: PoolConfig = {
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'fortiodb', // Alterado para o nosso banco
  password: process.env.DB_PASSWORD || 'post',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  
  // Configurações avançadas de performance:
  max: 20, // Número máximo de conexões simultâneas permitidas
  idleTimeoutMillis: 30000, // Fecha conexões inativas após 30 segundos para poupar memória
  connectionTimeoutMillis: 2000, // Tempo máximo aguardando para conectar (2 segundos)
};

const pool = new Pool(dbConfig);

// 2. Monitoramento de Erros Inesperados
pool.on('error', (err) => {
  console.error('Erro inesperado em um cliente inativo do banco de dados', err);
  process.exit(-1);
});

// 3. Função Facilitadora para Consultas Simples (CRUD Básico)
export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  
  // Imprime no terminal quanto tempo a query demorou (ótimo para debug)
  console.log(`[Query Executada] Tempo: ${duration}ms | Linhas afetadas: ${res.rowCount}`);
  return res;
};

// 4. Função Avançada para Transações (Garante que dados não fiquem pela metade)
export const getClient = async () => {
  const client = await pool.connect() as any;
  const originalQuery = client.query.bind(client);
  const originalRelease = client.release.bind(client);
  
  // Alerta se uma conexão ficar aberta por mais de 5 segundos vazando memória
  const timeout = setTimeout(() => {
    console.warn('Alerta: Um cliente do banco está aberto há mais de 5 segundos!', client.lastQuery);
  }, 5000);
  
  // "Monkey patch": Intercepta a query para registrar qual foi a última executada antes de dar erro
  client.query = ((...args: any[]) => {
    client.lastQuery = args;
    return originalQuery.apply(client, args);
  }) as typeof client.query;
  
  // Restaura o método original quando a conexão é devolvida para a piscina
  client.release = () => {
    clearTimeout(timeout);
    client.query = originalQuery;
    client.release = originalRelease;
    return originalRelease();
  };
  
  return client;
};

export default pool;
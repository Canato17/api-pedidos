// Importa a conexão com o banco
const pool = require('./database');

// Função para testar a conexão
async function testConnection() {
    console.log('Testando conexão com MySQL...');
    
    try {
        // Tenta executar uma query simples
        console.log('Executando query de teste...');
        const [result] = await pool.query('SELECT 1 + 1 AS solution');
        
        console.log('CONEXÃO ESTABELECIDA COM SUCESSO!');
        console.log('Resultado do teste (2):', result[0].solution);
        
        // Testa se o banco api_pedidos existe
        console.log('Verificando banco de dados...');
        const [dbs] = await pool.query('SHOW DATABASES');
        const dbExiste = dbs.some(db => db.Database === 'api_pedidos');
        
        if (dbExiste) {
            console.log('Banco "api_pedidos" encontrado!');
            
            // Testa se as tabelas existem
            await pool.query('USE api_pedidos');
            const [tables] = await pool.query('SHOW TABLES');
            
            if (tables.length > 0) {
                console.log('Tabelas encontradas:');
                tables.forEach(table => {
                    const tableName = Object.values(table)[0];
                    console.log(`   - ${tableName}`);
                });
            } else {
                console.log('Nenhuma tabela encontrada no banco "api_pedidos"');
            }
        } else {
            console.log('Banco "api_pedidos" NÃO encontrado!');
            console.log('Execute o script SQL para criar o banco');
        }
        
        return true;
    } catch (error) {
        console.error('   ERRO AO CONECTAR COM MYSQL:');
        console.error('   Detalhes:', error.message);
        console.error('\n  POSSÍVEIS CAUSAS:');
        console.error('   1. MySQL Workbench não está aberto ou MySQL não está rodando');
        console.error('   2. Senha no arquivo .env está incorreta');
        console.error('   3. Host ou usuário incorretos');
        console.error('   4. Porta do MySQL diferente (padrão é 3306)');
        
        console.error('\n  VERIFIQUE O ARQUIVO .env:');
        console.error('   DB_HOST=' + process.env.DB_HOST);
        console.error('   DB_USER=' + process.env.DB_USER);
        console.error('   DB_PASSWORD=' + (process.env.DB_PASSWORD ? '******' : 'não definida'));
        console.error('   DB_NAME=' + process.env.DB_NAME);
        
        return false;
    }
}

// Executa o teste imediatamente
console.log('Iniciando teste de conexão...');
testConnection()
    .then(success => {
        console.log('\nTeste finalizado. Status:', success ? 'Sucesso' : 'Falha');
        process.exit(0);
    })
    .catch(err => {
        console.error('Erro inesperado:', err);
        process.exit(1);
    });
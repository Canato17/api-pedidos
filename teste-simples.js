// Teste super simples
console.log("Teste simples funcionando!");

// Tenta importar o database
try {
    const pool = require('./src/config/database');
    console.log("Database importado com sucesso!");
    
    // Tenta conectar
    pool.query('SELECT 1')
        .then(() => console.log("Query executada com sucesso!"))
        .catch(err => console.log("Erro na query:", err.message));
        
} catch (err) {
    console.log("Erro ao importar database:", err.message);
}

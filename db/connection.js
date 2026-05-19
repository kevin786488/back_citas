const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',           // ← Prueba primero con vacío
    // password: 'root',    // ← Comenta esta línea
    database: 'gestion_citas',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool.promise();
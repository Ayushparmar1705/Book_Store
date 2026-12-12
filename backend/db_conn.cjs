const mysql = require("mysql2");

// Create a connection pool to handle multiple connections and auto-reconnect
const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "Ayush#2004",
    database: process.env.DB_NAME || "ebook",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("Database connected successfully via mysql2 pool!");
        connection.release();
    }
});

module.exports = pool;

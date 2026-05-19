//incluir biblioteca de conexão
import mysql from "mysql2/promise.js"

//criar conexão com banco de dados
const conexao = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "admin",
    database: "senai"
});

export default conexao;
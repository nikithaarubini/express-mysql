import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config();

 const db = mysql.createPool({
    host: process.env.SQL_HOST,
    database: process.env.SQL_DB,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    });
    export const connect = async () => {
    try {
        const connection = await db.getConnection();
        console.log("Database connected successfully");
        connection.release();
    } catch (error) {
        console.error(" connection is not established", error);
    }
}
export default db;
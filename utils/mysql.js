import mysql from "mysql2/promise";

export async function makeDatabase() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    port: 3306,
  });

  const CREATE_DB_QUERY = "CREATE DATABASE IF NOT EXISTS masagesdb;";

  const USE_DB_QUERY = "USE masagesdb;";

  const CREATE_TABLE_QUERY = `
  CREATE TABLE IF NOT EXISTS masages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL,
      encrypted_text VARCHAR(255) NOT NULL,
      inserted_at DATETIME
  )
  `;

  await connection.query(CREATE_DB_QUERY);
  await connection.query(USE_DB_QUERY);
  await connection.query(CREATE_TABLE_QUERY);

  await connection.end();
}

let singletoneConnection = null;

export async function makeConnection() {
  if (singletoneConnection) return singletoneConnection;
  else {
    singletoneConnection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "root",
      port: 3306,
      database: "masagesdb",
    });
    return singletoneConnection;
  }
}

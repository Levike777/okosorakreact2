import mysql from "mysql2/promise";

export const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "okosorak"
});

console.log("Adatbázis kapcsolat létrejött");

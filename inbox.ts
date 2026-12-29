import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(process.env.DB_PATH || "requests.db", {
  readOnly: true,
});
console.table(
  db.prepare("SELECT * FROM requests ORDER BY id DESC LIMIT 50").all(),
);
db.close();

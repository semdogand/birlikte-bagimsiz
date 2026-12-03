import { openDatabase } from "./db.ts";
import { createApp } from "./app.ts";
const db = openDatabase();
const server = createApp(db).listen(
  Number(process.env.PORT ?? 3001),
  "127.0.0.1",
  () => console.log("API: http://127.0.0.1:3001"),
);
function close() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on("SIGINT", close);
process.on("SIGTERM", close);

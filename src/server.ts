import { env } from "./config/env";
import app from "./app";

const server = app.listen(env.PORT, () => {
  console.log(`Smart Service Desk running on port ${env.PORT}`);
});

process.on("SIGTERM", () => {
  server.close(() => {
    console.log("HTTP server closed");
  });
});

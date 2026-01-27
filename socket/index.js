import { server } from "./server.js";

const PORT = 5001;

server.listen(PORT, () => {
  console.log(`✅ Socket server running on port ${PORT}`);
});

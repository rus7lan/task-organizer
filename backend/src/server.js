import { app } from "./app.js";
import { PORT } from "./config.js";

app.listen(PORT, () => {
  console.log(`Task Organizer backend is running at http://localhost:${PORT}`);
});

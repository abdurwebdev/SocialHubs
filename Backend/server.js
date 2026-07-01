import app from "./app/app.js";
import env from "./app/config/env.js";


const PORT = env.PORT;
app.listen(PORT,()=>{
  console.log(`Server running on http://localhost:${PORT}`);
})
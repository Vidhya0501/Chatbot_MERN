import app from "./app.js"
import { connectDatabase } from "./db/connection.js";

const PORT = process.env.PORT || 5000;
connectDatabase()
.then(()=>{
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
})
.catch((err)=>{console.log(err)})

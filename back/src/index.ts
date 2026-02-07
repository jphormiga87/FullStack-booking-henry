import { PORT } from "./config/envs";
import server from "./server";
import "reflect-metadata"
import { AppDataSource } from "./config/dataSource";

AppDataSource.initialize()
.then(res =>{
  console.log("Database connection succesful")
  server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
})
.catch((err)=> console.log(err))
import { Request, Response, Router } from "express";
import { cancelAppointmentController, getAppointmentDataController, getAppointmentsController, scheduleAppointmentController } from "../controllers/appointmentsController";
import { AppointmentDTO } from "../dto/AppointmentDTO";


const appointmentsRouter:Router = Router(); 

appointmentsRouter.get("/", (req: Request, res: Response) => getAppointmentsController (req,res))
appointmentsRouter.get("/:id", (req: Request <{id:string}>, res: Response) =>  getAppointmentDataController (req, res))
appointmentsRouter.post("/schedule", (req: Request < unknown, unknown, AppointmentDTO>, res: Response) =>    scheduleAppointmentController (req, res))
appointmentsRouter.put("/cancel/:id", (req: Request <{id:string}>, res: Response) =>   cancelAppointmentController (req, res))

export default appointmentsRouter;
import { Router } from "express";
import { cancelAppointmentController, getAppointmentDataController, getAppointmentsController, scheduleAppointmentController } from "../controllers/appointmentsController";


const appointmentsRouter:Router = Router(); 

appointmentsRouter.get("/", getAppointmentsController)
appointmentsRouter.get("/:id", getAppointmentDataController)
appointmentsRouter.post("/schedule", scheduleAppointmentController)
appointmentsRouter.put("/cancel", cancelAppointmentController)

export default appointmentsRouter;
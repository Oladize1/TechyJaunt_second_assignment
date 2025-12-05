import express from "express";
export const taskRouter = express.Router()
import { createTask, deleteTask, editTask, getAllTasks } from "../Controller/tasks.controller.js";

taskRouter.route('/').get(getAllTasks)
taskRouter.route('/create_task').post(createTask)
taskRouter.route('/edit_task/:id').put(editTask)
taskRouter.route('/delete_task/:id').delete(deleteTask)
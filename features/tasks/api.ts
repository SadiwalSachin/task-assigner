import { api } from "@/lib/axios";
import { Task } from "./types";

// this is api layer for the tasks 

export const  getTaks = async ():Promise<Task[]> => {
    const res = await api.get("/tasks")

    return res.data
}

export const createTasks = async (data:{title:string}) => {
    const res = await api.post("/tasks",data)
    return res.data
}
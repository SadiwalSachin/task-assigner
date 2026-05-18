import { useQuery , useMutation , useQueryClient } from "@tanstack/react-query";
import { createTasks, getTaks } from "../api";

// task layer ke liye custom hook banaya hai jisme humne react query ka use kiya hai data fetching aur mutation ke liye
// har feature ka apne hook hote hai jisme unka custom logic hota hai or api calls hoti hai to keep the code clean and organized

export const useTasks = () => {
    const queryClient = useQueryClient()

    const query = useQuery({
        queryKey:["tasks"],
        queryFn:getTaks
    })

    const mutation = useMutation({
        mutationFn:createTasks,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["tasks"]})
        }
    })

    return {
        ...query,
        createTasks:mutation.mutate
    }
}okay s
'use client'

import { useTasks } from "@/features/tasks/hooks/useTasks";

export default function Home() {

  const {data,isLoading,createTasks} = useTasks()

  if(isLoading) return <p>Loading.....</p>

  return (
   <>
   <h1>Tasks</h1>

    <button 
    onClick={()=>createTasks({title:"New Taks"})}
    >
    Add Tasks
    </button>

    {
      data?.map((task:any)=>(
        <div>{task.id} {task.title}</div>
      ))
    }

   </>
  );
}

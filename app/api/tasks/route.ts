import { NextResponse } from "next/server";

let tasks = [
  { id: "1", title: "Learn React Query", status: "todo" },
  { id: "2", title: "Build Jira Clone", status: "in-progress" },
];

export async function  GET() {
    return NextResponse.json(tasks)
}

export async function POST(req:Request) {
    const body = await req.json()

  const newTask = {
    id: Date.now().toString(),
    ...body,
  };

  tasks.push(newTask);

  return NextResponse.json(newTask);
}
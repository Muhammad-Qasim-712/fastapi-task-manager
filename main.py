from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Task API")

# CORS configuration
origins = ["*"]  # Allows all origins (for development). Be more specific in production.

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
  )


  # Models
class TaskCreate(BaseModel):
    title: str
    description: str | None = None

class TaskUpdate(BaseModel):
    title: str
    description: str | None = None
    status: str | None = None

class TaskResponse(BaseModel):
    id: int
    title: str
    description: str | None
    status: str

  # Storage (in-memory for this example)
tasks: list[dict] = []
task_counter = 0

  # CREATE
@app.post("/tasks", response_model=TaskResponse, status_code=201)
def create_task(task: TaskCreate):
    global task_counter
    task_counter += 1
    new_task = {
        "id": task_counter,
        "title": task.title,
        "description": task.description,
        "status": "pending"
      }
    tasks.append(new_task)
    return new_task

  # READ (all)
@app.get("/tasks")
def list_tasks(status: str | None = None):
    if status:
        return [task for task in tasks if task["status"] == status]
    return tasks

  # READ (one)
@app.get("/tasks/{task_id}", response_model=TaskResponse)
def get_task(task_id: int):
    for task in tasks:
        if task["id"] == task_id:
            return task
    raise HTTPException(status_code=404, detail="Task not found")

# UPDATE
@app.put("/tasks/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, task_update: TaskUpdate):
    for i, task in enumerate(tasks):
        if task["id"] == task_id:
            tasks[i]["title"] = task_update.title
            if task_update.description is not None:
                tasks[i]["description"] = task_update.description
            if task_update.status is not None:
                tasks[i]["status"] = task_update.status
            return tasks[i]
    raise HTTPException(status_code=404, detail="Task not found")

  # DELETE
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    for i, task in enumerate(tasks):
        if task["id"] == task_id:
            del tasks[i]
            return {"message": "Task deleted", "id": task_id}
    raise HTTPException(status_code=404, detail="Task not found")

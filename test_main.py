import pytest
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_create_task():
    response = client.post(
        "/tasks", json={"title": "Test Task", "description": "Test Description"}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Task"
    assert data["description"] == "Test Description"
    assert data["status"] == "pending"


def test_read_tasks():
    response = client.get("/tasks")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)


def test_update_task():
    create_response = client.post(
        "/tasks", json={"title": "Task to Update", "description": "Desc"}
    )
    create_data = create_response.json()
    task_id = create_data["id"]
    update_response = client.put(
        f"/tasks/{task_id}", json={"title": "Updated Task", "description": "", "status": "in_progress"}
    )
    assert update_response.status_code == 200
    update_data = update_response.json()
    assert update_data["title"] == "Updated Task"
    assert update_data["status"] == "in_progress"


def test_delete_task():
    create_response = client.post(
        "/tasks", json={"title": "Task to Delete", "description": ""}
    )
    create_data = create_response.json()
    task_id = create_data["id"]
    delete_response = client.delete(f"/tasks/{task_id}")
    assert delete_response.status_code == 200
    data = delete_response.json()
    assert data["message"] == "Task deleted"


def test_read_task():
    create_response = client.post(
        "/tasks", json={"title": "Task to Read", "description": ""}
    )
    create_data = create_response.json()
    task_id = create_data["id"]
    read_response = client.get(f"/tasks/{task_id}")
    assert read_response.status_code == 200
    read_data = read_response.json()
    assert read_data["title"] == "Task to Read"

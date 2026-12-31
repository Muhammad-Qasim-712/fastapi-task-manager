# Task Manager with FastAPI

A small task manager with a FastAPI backend and a plain HTML, CSS and JavaScript page. You can add, view, edit and delete tasks.

This is a learning project. Tasks are kept in memory, so they are lost when the server stops.

## Built with

Python 3.12, FastAPI, Pydantic, pytest, HTML, CSS, JavaScript

## Run it

You need [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/Muhammad-Qasim-712/TaskManagementAppFastAPI.git
cd TaskManagementAppFastAPI
uv run fastapi dev main.py --port 8003
```

Then open `index.html` in your browser. The API documentation is at <http://127.0.0.1:8003/docs>.

## API

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/tasks` | Create a task |
| GET | `/tasks` | List tasks; add `?status=pending` to filter |
| GET | `/tasks/{task_id}` | Show one task |
| PUT | `/tasks/{task_id}` | Update a task |
| DELETE | `/tasks/{task_id}` | Delete a task |

## Tests

```bash
uv run --with pytest pytest
```

## Next steps

- Save tasks in SQLite
- Allow only valid status values

## License

See [LICENSE](LICENSE).

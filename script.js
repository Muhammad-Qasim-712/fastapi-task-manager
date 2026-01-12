const apiUrl = 'http://127.0.0.1:8003/tasks'; // Replace with your API URL

  // DOM elements
  const addTaskForm = document.getElementById('addTaskForm');
  const taskList = document.getElementById('taskList');
  const updateTaskForm = document.getElementById('updateTaskForm');
  const updateTaskIdInput = document.getElementById('updateTaskId');
  const updateTitleInput = document.getElementById('updateTitle');
  const updateDescriptionInput = document.getElementById('updateDescription');
  const updateStatusSelect = document.getElementById('updateStatus');
  const updateTaskButton = document.getElementById('updateTaskButton');
  const cancelUpdateButton = document.getElementById('cancelUpdateButton');

  // Function to fetch and display tasks
  async function getTasks() {
      try {
          const response = await fetch(apiUrl);
          if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
          }
          const tasks = await response.json();
          taskList.innerHTML = ''; // Clear existing tasks
          tasks.forEach(task => {
              const taskElement = document.createElement('div');
              taskElement.classList.add('task');
              taskElement.innerHTML = `
                  <h3>${task.title}</h3>
                  <p>Description: ${task.description || 'None'}</p>
                  <p>Status: ${task.status}</p>
                  <button class="editButton" data-id="${task.id}">Edit</button>
                  <button class="deleteButton" data-id="${task.id}">Delete</button>
              `;
              taskList.appendChild(taskElement);
          });
          // Add event listeners after task elements are added
          addEventListeners();
      } catch (error) {
          console.error('Error fetching tasks:', error);
          alert(`Error fetching tasks: ${error.message}`); // More informative error
      }
  }

  // Function to add event listeners to edit and delete buttons
  function addEventListeners() {
      document.querySelectorAll('.editButton').forEach(button => {
          button.addEventListener('click', async (event) => {
              const taskId = parseInt(event.target.dataset.id, 10);
              // Fetch task details and populate the update form
              try {
                  const response = await fetch(`${apiUrl}/${taskId}`);
                  if (!response.ok) {
                      throw new Error(`HTTP error! status: ${response.status}`);
                  }
                  const task = await response.json();
                  updateTaskIdInput.value = task.id;
                  updateTitleInput.value = task.title;
                  updateDescriptionInput.value = task.description;
                  updateStatusSelect.value = task.status;
                  updateTaskForm.style.display = 'block'; // Show the form
              } catch (error) {
                  console.error('Error fetching task for update:', error);
                  alert(`Error fetching task for update: ${error.message}`);
              }
          });
      });

      document.querySelectorAll('.deleteButton').forEach(button => {
          button.addEventListener('click', async (event) => {
              const taskId = parseInt(event.target.dataset.id, 10);
              if (confirm('Are you sure you want to delete this task?')) {
                  try {
                      const response = await fetch(`${apiUrl}/${taskId}`, {
                          method: 'DELETE'
                      });
                      if (!response.ok) {
                          throw new Error(`HTTP error! status: ${response.status}`);
                      }
                      getTasks(); // Refresh the task list
                  } catch (error) {
                      console.error('Error deleting task:', error);
                      alert(`Error deleting task: ${error.message}`);
                  }
              }
          });
      });
  }

  // Add Task Form Submission
  addTaskForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const title = document.getElementById('title').value;
      const description = document.getElementById('description').value;
      try {
          const response = await fetch(apiUrl, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({ title, description })
          });
          if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
          }
          document.getElementById('title').value = '';
          document.getElementById('description').value = '';
          getTasks(); // Refresh the task list
      } catch (error) {
          console.error('Error creating task:', error);
          alert(`Error creating task: ${error.message}`);
      }
  });

  // Update Task Button Click
  updateTaskButton.addEventListener('click', async () => {
      const taskId = parseInt(updateTaskIdInput.value, 10);
      const title = updateTitleInput.value;
      const description = updateDescriptionInput.value;
      const status = updateStatusSelect.value;

      try {
          const response = await fetch(`${apiUrl}/${taskId}`, {
              method: 'PUT',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({ title, description, status })
          });

          if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
          }
          updateTaskForm.style.display = 'none'; // Hide the form
          getTasks(); // Refresh the task list
      } catch (error) {
          console.error('Error updating task:', error);
          alert(`Error updating task: ${error.message}`);
      }
  });

  // Cancel Update Button Click
  cancelUpdateButton.addEventListener('click', () => {
      updateTaskForm.style.display = 'none'; // Hide the form
  });

  // Initial load of tasks
  getTasks();
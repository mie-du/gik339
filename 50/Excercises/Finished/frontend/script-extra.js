/* ---- Minimum startkod (om du utgår från egen kod efter förra veckans övning) ---- */
const applicationTitle = 'Min todo-lista v.5';

/* Hjälpfunktion för att simulera fördröjning */
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
/* Hjälpfunktion för att simulera att hämta data från en server.  */
async function getData() {
  const response = await fetch('http://localhost:3000/tasks');
  console.log(response);
  const tasks = response.json();
  return tasks;
}
/* Hjälpfunktion för att generera ett ID till nya uppgifter */
const generateId = () => {
  return Math.floor(Math.random() * (100 - 10 + 1)) + 10;
};

const applicationTitleElement = document.getElementsByTagName('title')[0];
applicationTitleElement.innerHTML = applicationTitle;

const headingElement = `<h1>${applicationTitle}</h1>`;
document.body.insertAdjacentHTML('afterbegin', headingElement);

const todoListElement = document.createElement('ul');
todoListElement.setAttribute('id', 'todoList');
document.body.insertAdjacentElement('beforeend', todoListElement);

function renderTasks(tasks) {
  tasks.forEach((task) => {
    newTask(task);
  });
}
function newTask(task) {
  const li = document.createElement('li');
  const htmLString = `<h3>${task.title}</h3>
      <p>Färdigt senast: ${task.dueDate}</p>`;
  li.insertAdjacentHTML('beforeend', htmLString);
  todoListElement.insertAdjacentElement('beforeend', li);
}
getData().then(renderTasks);

function handleClick(e) {
  const titleField = document.getElementById('titleField');
  const dueDateField = document.getElementById('dueDateField');
  const titleContent = titleField.value;
  const dateContent = dueDateField.value;

  const id = Math.floor(Math.random() * (100 - 10 + 1)) + 10;
  const task = { id, title: titleContent, dueDate: dateContent };

  //requestobjekt som kan skickas till servern via fetch, se rad ~64. Motsvaras av req (server.get(req, res) => {...}) i server.js.
  const request = new Request('http://localhost:3000/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
    headers: {
      'Content-Type': 'Application/json'
    }
  });
  //I fetch kan man istället då skicka requestobjektet som skapats ovan.
  fetch(request); //osv (det riktiga fungerande exemplet är i fetch-anropet nedan på rad ~67-76).

  //Här skickas fortfarande ett requestobjekt, bara det att man förkortat det lite och skickar uppgifterna direkt i fetch. Men i bakgrunden är detta *också ett requestobjekt som skickas till servern. Motsvarande req (server.get(req, res) => {...}) i server.js.
  fetch('http://localhost:3000/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
    headers: {
      'Content-Type': 'Application/json'
    }
  }).then((response) => {
    //ser till ny task ritas ut först när servern svarat.
    newTask(task);
  });
}

const button = document.getElementById('addTaskButton');
button.addEventListener('click', handleClick);

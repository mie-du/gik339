const url = 'http://localhost:3000';

fetch(url)
  .then((response) => response.text())
  .then((data) => {
    const paragraph = document.createElement('p');
    paragraph.innerHTML = data;
    document.body.insertAdjacentElement('beforeend', paragraph);
  });

async function fetchGreetings() {
  const response = await fetch(url + '/greetings');
  const greetings = await response.json();

  console.log(greetings);

  greetings.forEach((greeting) => {
    console.log(greeting);
    const paragraph = document.createElement('p');
    paragraph.innerHTML = greeting.message;
    document.body.insertAdjacentElement('beforeend', paragraph);
  });
}

fetchGreetings();

const form = document.getElementById('greetingsForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log(e.target.messageInput.value);

  const form = e.target;
  const field = form.messageInput;

  console.log(field.value);

  const greeting = { message: field.value };
  console.log(greeting);

  fetch(url + '/greetings', {
    method: 'POST',
    body: JSON.stringify(greeting),
    headers: {
      'Content-Type': 'Application/json'
    }
  }).then(fetchGreetings);
});

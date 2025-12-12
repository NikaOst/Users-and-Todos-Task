const BASE_URL = 'https://jsonplaceholder.typicode.com';
const cardsContainer = document.getElementById('cardsContainer');
const filterData = document.querySelector('#filterData');
const usersList = document.querySelector('#usersList');

// Объект следует хранить в localStorage
const filteredObj = {
  status: null,
  user: null,
  search: null,
};

async function getUsers() {
  try {
    const response = await fetch(`${BASE_URL}/users`, { method: 'GET' });
    if (!response.ok) throw new Error('Can not get users');
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
}

async function getTodos() {
  try {
    const response = await fetch(`${BASE_URL}/todos`, { method: 'GET' });
    if (!response.ok) throw new Error('Can not get todos');
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
}

function renderToDo(data) {
  const card = document.createElement('div');
  card.classList.add('card');
  if (data.completed === 'completed') card.classList.add('backgroundCompleatedTask');
  card.innerHTML = `
    <div>
      <h1>${data.name}</h1>
      <p>${data.email}</p>
    </div>
    <div><h3>task: ${data.title}</h3><p>${data.completed}</p></div>`;
  cardsContainer.append(card);
}

function renderUsersSelector(data) {
  if (usersList.lastChild.label !== data.name) {
    const user = document.createElement('option');
    user.textContent = data.name;
    usersList.append(user);
  }
}

// !проблема: при фильтре меняется содержимое селектора
async function getData(filter) {
  console.log(filter);
  cardsContainer.innerHTML = '';
  const allUsersAndTodos = await Promise.all([getUsers(), getTodos()]);
  allUsersAndTodos[0].forEach((user) => {
    renderUsersSelector({ name: user.name });
  });
  for (let i = 0; i < allUsersAndTodos[0].length; i++) {
    for (let j = 0; j < allUsersAndTodos[1].length; j++) {
      if (allUsersAndTodos[1][j].userId === allUsersAndTodos[0][i].id) {
        let status = allUsersAndTodos[1][j].completed ? 'completed' : 'not completed';
        if (status === filter?.status || filter?.status === 'all' || !filter?.status) {
          if (filter?.user === allUsersAndTodos[0][i].name || !filter?.user)
            renderToDo({
              todoId: allUsersAndTodos[1][j].id,
              title: allUsersAndTodos[1][j].title,
              completed: status,
              userId: allUsersAndTodos[0][i].id,
              name: allUsersAndTodos[0][i].name,
              email: allUsersAndTodos[0][i].email,
            });
        }
      }
    }
  }
}

function setFilter(onFilter, status, user, search) {
  if (onFilter) {
    if (status) filteredObj.status = status;
    if (user) filteredObj.user = user;
    if (search) filteredObj.search = search;
    getData(filteredObj);
  } else {
    getData();
  }
}

// Фильтрация;
filterData.addEventListener('change', () => {
  const value = document.querySelector('input[type="radio"]:checked').value;
  switch (value) {
    case 'completed':
      setFilter(true, 'completed');
      break;
    case 'active':
      setFilter(true, 'not completed');
      break;
    case 'all':
      setFilter(true, 'all');
      break;
  }
});

usersList.addEventListener('change', () => {
  const value = usersList.value;
  setFilter(true, null, value);
});

window.addEventListener('load', () => {
  const radios = document.querySelectorAll('input[type="radio"]');
  if (radios.length > 0) {
    radios[0].checked = true;
  }
  setFilter(false);
});

// {
// "todoId": 1,
// "title": "delectus aut autem",
// "completed": false,
// "userId": 1,
// "name": "Leanne Graham",
// "email": "Sincere@april.biz",
// }

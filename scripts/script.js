const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Приложение должно загружать задачи (todos) и пользователей (users) с JSONPlaceholder, объединять эти данные и предоставлять богатый
// интерфейс для управления и просмотра.

// Сделать параллельные запросы (используя Promise.all) к:

// /todos (список задач)
// /users (список пользователей)

// Объединение данных:
// Создать новый массив задач. Каждый элемент этого массива должен быть объектом, который включает в себя все свойства
// задачи (todoId, title, completed) и объект пользователя (userId, name, email), которому эта задача принадлежит.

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

async function getData() {
  const users = await getUsers();
  const tasks = await getTodos();
  const tasksOfUsers = users.map((user) => {
    const newArr = [];
    tasks.forEach((task) => {
      if (task.userId === user.id) {
        newArr.push({
          todoId: task.id,
          title: task.title,
          completed: task.completed,
          userId: user.id,
          name: user.name,
          email: user.email,
        });
      }
    });
    return newArr;
  });
  console.log(tasksOfUsers);
}

getData();

// {
// "todoId": 1,
// "title": "delectus aut autem",
// "completed": false,
// "userId": 1,
// "name": "Leanne Graham",
// "email": "Sincere@april.biz",
// }

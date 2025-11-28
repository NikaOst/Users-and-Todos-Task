const BASE_URL = 'https://jsonplaceholder.typicode.com';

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
  const allUsersAndTodos = await Promise.all([getUsers(), getTodos()]);
  const tasksOfUsers = [];
  // console.log(allUsersAndTodos);
  for (let i = 0; i < allUsersAndTodos[0].length; i++) {
    for (let j = 0; j < allUsersAndTodos[1].length; j++) {
      if (allUsersAndTodos[1][j].userId === allUsersAndTodos[0][i].id) {
        tasksOfUsers.push({
          todoId: allUsersAndTodos[1][j].id,
          title: allUsersAndTodos[1][j].title,
          completed: allUsersAndTodos[1][j].completed,
          userId: allUsersAndTodos[0][i].id,
          name: allUsersAndTodos[0][i].name,
          email: allUsersAndTodos[0][i].email,
        });
      }
    }
  }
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

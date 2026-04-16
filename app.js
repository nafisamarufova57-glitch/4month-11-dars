let users = [
  { id: 1, name: "Ali", age: 22, active: true },
  { id: 2, name: "Vali", age: 25, active: false },
  { id: 3, name: "Sami", age: 30, active: true },
];

//1-ex

// 1. CREATE
function addUser(name, age) {
  let newUser = {
    id: Date.now(),
    name,
    age,
    active: true,
  };
  users.push(newUser);
  return users;
}

// 2. READ
function getActiveUsers() {
  return users.filter((user) => user.active);
}

// 3. UPDATE
function updateUser(id, newData) {
  users = users.map((user) =>
    user.id === id ? { ...user, ...newData } : user
  );
  return users;
}

// 4. DELETE
function deleteUser(id) {
  users = users.filter((user) => user.id !== id);
  return users;
}

// filter age > 25
function filterByAge() {
  return users.filter((user) => user.age > 25);
}

//2-ex

let todos = [
  { id: 1, title: "Learn JS", completed: false },
  { id: 2, title: "Build Project", completed: true },
];

// 1. CREATE
function addTodo(title) {
  let newTodo = {
    id: Date.now(),
    title,
    completed: false,
  };
  todos.push(newTodo);
  return todos;
}

// 2. READ
function getCompletedTodos() {
  return todos.filter((todo) => todo.completed);
}

// 3. UPDATE
function updateTodo(id, newData) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, ...newData } : todo
  );
  return todos;
}

// 4. DELETE
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  return todos;
}

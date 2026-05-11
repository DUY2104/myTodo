import { useEffect, useState } from "react";
import { v4 } from "uuid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import TodoList from "./components/TodoList";

const TODO_APP_STORAGE_KEY = 'TODO_APP';

function App() {
  // 1. đọc localStorage trực tiếp vào useState (Lazy Initial State)
  const [todoList, setTodoList] = useState(() => {
    const storageTodoList = localStorage.getItem(TODO_APP_STORAGE_KEY);
    if (storageTodoList) {
      return JSON.parse(storageTodoList);
    }
    return []; // Nếu không có dữ liệu thì trả về mảng rỗng
  });

  const [textInput, setTextInput] = useState("");
  // 2. lưu dữ liệu mỗi khi todoList thay đổi
  useEffect(() => {
    localStorage.setItem(TODO_APP_STORAGE_KEY, JSON.stringify(todoList));
  }, [todoList]);

  const onTextInputChange = (e) => {
    setTextInput(e.target.value);
  };

  const onAddBtnClick = () => {
    const newTodo = {
      id: v4(),
      name: textInput,
      isCompleted: false,
    };

    setTodoList([newTodo, ...todoList]);
    setTextInput("");
  };

  const onCheckBtnClick = (id) => {
    setTodoList(
      todoList.map((todo) =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  };

  return (
    <Box
      sx={{
        width: 400,
        margin: "40px auto",
      }}
    >
      {/* ... phần return giữ nguyên ... */}
      <h3>Danh Sách Cần Làm</h3>

      <Box sx={{ display: "flex", gap: 1 }}>
        <TextField
          name="add-todo"
          placeholder="Thêm Việc Cần Làm..."
          size="small"
          value={textInput}
          onChange={onTextInputChange}
          sx={{ flex: 1 }}
        />

        <Button
          disabled={!textInput.trim()}
          variant="contained"
          onClick={onAddBtnClick}
        >
          Thêm
        </Button>
      </Box>

      <TodoList
        todoList={todoList}
        onCheckBtnClick={onCheckBtnClick}
      />
    </Box>
  );
}

export default App;
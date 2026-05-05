import { useState } from "react";
import { v4 } from "uuid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import TodoList from "./compunents/TodoList";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [textInput, setTextInput] = useState("");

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
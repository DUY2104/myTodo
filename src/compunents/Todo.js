import React from "react";
import Button from "@mui/material/Button";
import CheckIcon from "@mui/icons-material/Check";

export default function Todo({ todo, onCheckBtnClick }) {
  return (
    <Button
      fullWidth
      onClick={() => onCheckBtnClick(todo.id)}
      sx={{
        marginTop: 1,
        padding: "10px 12px",
        justifyContent: "space-between",
        backgroundColor: "#eeeeee",
        color: "black",
        textTransform: "none",

        "&:hover": {
          backgroundColor: "#e0e0e0",
        },
      }}
    >
      <span>{todo.name}</span>

      {todo.isCompleted && <CheckIcon sx={{ color: "green" }} />}
    </Button>
  );
}
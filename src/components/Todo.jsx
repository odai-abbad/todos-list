import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useContext } from "react";
import { TodosContext } from "../contexts/TodosContext";
import { ToastContext } from "../contexts/ToastContext";

const Todo = ({ todo, handleOpen, handleEditOpen }) => {
  //USE CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
  const { showToast } = useContext(ToastContext);

  {
    /*HANDLERS*/
  }
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    if (todo.isCompleted) {
      showToast("تم الاضافة الى المنجز ");
    }
  }

  function handleOpenDialog() {
    handleOpen(todo);
  }
  function handleEditDialogOpen() {
    handleEditOpen(todo);
  }

  {
    /*=== HANDLERS ===*/
  }

  return (
    <>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          marginTop: "20px",
          color: "white",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography variant="h7" gutterBottom sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-around"}
            >
              {/*CHECK BUTTON*/}
              <IconButton
                onClick={() => {
                  handleCheckClick();
                }}
                className="iconButton"
                aria-label="check"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid 3px #8bc34a",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*=== CHECK BUTTON ===*/}

              {/*EDIT BUTTON*/}
              <IconButton
                onClick={handleEditDialogOpen}
                className="iconButton"
                aria-label="edit"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid 3px #1769aa",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/*=== EDIT BUTTON ===*/}

              {/*DELETE BUTTON*/}
              <IconButton
                onClick={handleOpenDialog}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b91206ff",
                  background: "white",
                  border: "solid 3px #b91206ff",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/*=== DELETE BUTTON ===*/}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Todo;

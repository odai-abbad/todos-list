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
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

const Todo = ({ todo }) => {
  // USE STATE
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  //USE CONTEXT
  const { todos, setTodos } = useContext(TodosContext);

  {/*HANDLERS*/}
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleDeleteClick() {
    const updatedTodos = todos.filter((t) => {
      if (t.id == todo.id) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function handleEditClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updatedTodo.title, details: updatedTodo.details };
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setOpenEdit(false);
  }

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleEditOpen() {
    setOpenEdit(true);
  }

  function handleEditClose() {
    setOpenEdit(false);
  }
  {/*=== HANDLERS ===*/}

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
                onClick={handleEditOpen}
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
                onClick={handleOpen}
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

              {/*DELETE DIALOG*/}
              <Dialog
                style={{ direction: "rtl" }}
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
              >
                <DialogTitle id="alert-dialog-title">
                  {"هل انت متأكد من حذف المهمة؟"}
                </DialogTitle>
                <DialogContent>
                  <DialogContentText id="alert-dialog-description">
                    لا يمكنك التراجع عن الحذف بعد اتمامه
                  </DialogContentText>
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleClose}>اغلاق</Button>
                  <Button onClick={handleDeleteClick} autoFocus>
                    حذف
                  </Button>
                </DialogActions>
              </Dialog>
              {/*=== DELETE DIALOG ===*/}

              {/*EDIT DIALOG*/}
              <Dialog
                style={{ direction: "rtl" }}
                open={openEdit}
                onClose={handleEditClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
              >
                <DialogTitle id="alert-dialog-title">
                  {"تعديل المهمة"}
                </DialogTitle>
                <DialogContent>
                  <TextField
                    value={updatedTodo.title}
                    onChange={(e) => {
                      setUpdatedTodo({ ...updatedTodo, title: e.target.value });
                    }}
                    autoFocus
                    margin="dense"
                    id="edit"
                    name="title"
                    label="عنوان المهمة"
                    fullWidth
                    variant="standard"
                  />
                  <TextField
                    value={updatedTodo.details}
                    onChange={(e) => {
                      setUpdatedTodo({
                        ...updatedTodo,
                        details: e.target.value,
                      });
                    }}
                    autoFocus
                    margin="dense"
                    id="edit"
                    name="details"
                    label="التفاصيل"
                    fullWidth
                    variant="standard"
                  />
                </DialogContent>
                <DialogActions>
                  <Button onClick={handleEditClose}>اغلاق</Button>
                  <Button onClick={handleEditClick} autoFocus>
                    تعديل
                  </Button>
                </DialogActions>
              </Dialog>
              {/*=== EDIT DIALOG ===*/}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Todo;

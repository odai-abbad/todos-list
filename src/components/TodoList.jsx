import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useEffect, useState, useContext, useMemo } from "react";
import { TodosContext } from "../contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContext } from "../contexts/ToastContext";

const TodoList = () => {
  // USE CONTEXT
  const { todos, setTodos } = useContext(TodosContext);
  const { showToast } = useContext(ToastContext);

  // USE STATE
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const [open, setOpen] = useState(false);
  const [dialogTodo, setDialogTodo] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);

  // USE EFFECT
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  //Todos To Be Rendered
  const completedTodos = useMemo(() => {
    return todos.filter((todo) => {
      return todo.isCompleted;
    });
  }, [todos]);

  const nonCompletedTodos = useMemo(() => {
    return todos.filter((todo) => {
      return !todo.isCompleted;
    });
  }, [todos]);

  let todosToBeRendered = todos;
  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = nonCompletedTodos;
  }

  const todosList = todosToBeRendered.map((todo) => {
    return (
      <Todo
        key={todo.id}
        todo={todo}
        handleOpen={handleOpen}
        handleEditOpen={handleEditOpen}
      />
    );
  });

  // HANDLERS
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
    showToast("تمت الاضافة بنجاح");
  }

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleEditClose() {
    setOpenEdit(false);
  }

  function handleOpen(todo) {
    setDialogTodo(todo);
    setOpen(true);
  }

  function handleEditOpen(todo) {
    setDialogTodo(todo);
    setOpenEdit(true);
  }

  function handleDeleteClick() {
    const updatedTodos = todos.filter((t) => {
      if (t.id == dialogTodo.id) {
        return false;
      } else {
        return true;
      }
    });
    setOpen(false);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    showToast("تم الحذف بنجاح ");
  }

  function handleEditClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == dialogTodo.id) {
        return { ...t, title: dialogTodo.title, details: dialogTodo.details };
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setOpenEdit(false);
    showToast("تم التعديل بنجاح");
  }

  return (
    <>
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
        <DialogTitle id="alert-dialog-title">{"تعديل المهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            value={dialogTodo ? dialogTodo.title : ""}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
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
            value={dialogTodo ? dialogTodo.details : ""}
            onChange={(e) => {
              setDialogTodo({
                ...dialogTodo,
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
      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275, margin: 1 }}
          style={{
            maxHeight: "95vh",
            overflowY: "scroll",
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              gutterBottom
              sx={{ color: "text.secondary", textAlign: "center" }}
            >
              مهامي
            </Typography>

            <Divider />

            <ToggleButtonGroup
              style={{
                direction: "ltr",
                display: "flex",
                justifyContent: "center",
                marginTop: "20px",
              }}
              color="primary"
              exclusive
              aria-label="Platform"
              value={displayedTodosType}
              onChange={changeDisplayedType}
            >
              <ToggleButton value="non-completed">غير المنجز</ToggleButton>
              <ToggleButton value="completed">المنجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>
            {todosList}
            <Grid container spacing={2} style={{ marginTop: "20px" }}>
              <Grid size={8}>
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  onClick={() => {
                    handleAddClick();
                  }}
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  disabled={titleInput.length <= 0}
                >
                  اضافة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default TodoList;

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
import { useEffect, useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";

const TodoList = () => {
  // USE CONTEXT
  const { todos, setTodos } = useContext(TodosContext);

  // USE STATE
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");

  // USE EFFECT
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  //Todos To Be Rendered
  const completedTodos = todos.filter((todo) => {
    return todo.isCompleted;
  });

  const nonCompletedTodos = todos.filter((todo) => {
    return !todo.isCompleted;
  });

  let todosToBeRendered = todos;
  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = nonCompletedTodos;
  }

  const todosList = todosToBeRendered.map((todo) => {
    return <Todo key={todo.id} todo={todo} />;
  });

  // HANDLES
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
  }

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  return (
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
  );
};

export default TodoList;

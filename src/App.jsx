import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/TodosContext";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

// CUSTOM THEME
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary:{
      main:"#283593"
    }
  },
});

const initTodos = [
  {
    id: uuidv4(),
    title: "قراء كتاب",
    details: "خلال شهر واحد",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراء كتاب",
    details: "خلال شهر واحد",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراء كتاب",
    details: "خلال شهر واحد",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initTodos);
  return (
    <>
      <TodosContext.Provider value={{ todos: todos, setTodos: setTodos }}>
        <ThemeProvider theme={theme}>
          <div
            style={{
              direction: "rtl",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <TodoList />
          </div>
        </ThemeProvider>
      </TodosContext.Provider>
    </>
  );
}

export default App;

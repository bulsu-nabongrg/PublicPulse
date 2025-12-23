import { useState } from "react";
import "./App.css";
import { Box, Button, Paper, Stack, TextField } from "@mui/material";
import { Dashboard } from "./screen/dashboard/Dashboard";
import { Login } from "./screen/login/Login";

function App() {
  const [count, setCount] = useState(0);

  return <Login />;
}

export default App;

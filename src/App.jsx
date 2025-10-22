import React from "react";
import WeatherAppBar from "./components/AppBar";
import { Box } from "@mui/material";

function App({ mode, setMode }) {
  return (
    <>
      <WeatherAppBar mode={mode} setMode={setMode} />
      <Box sx={{ mt: 8, p: 2 }}>
        Weather Dashboard Content
      </Box>
    </>
  );
}

export default App;

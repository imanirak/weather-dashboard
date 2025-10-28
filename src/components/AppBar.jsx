import React, { useEffect, useState } from "react";
import {
  AppBar as MUIAppBar,
  Toolbar,
  TextField,
  InputAdornment,
  IconButton,
  Box,
} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import SearchIcon from "@mui/icons-material/Search";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import "../App.css";

function WeatherAppBar({ mode, setMode, onSearch }) {
  const [input, setInput] = useState("");

  const handleInputChange = (e) => setInput(e.target.value);

  const handleSearch = () => {
    const city = input.trim();
    if (city && onSearch) {
      onSearch(city);
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  useEffect(() => {
    document.body.setAttribute("data-theme", mode);
  }, [mode]);

  return (
    <MUIAppBar position="fixed" elevation={4}>
      <Toolbar className="weather-appbar">
        <Box className="weather-icon">
          <WbSunnyIcon />
        </Box>

        <TextField
          placeholder="Search city..."
          variant="outlined"
          size="small"
          className="weather-search"
          value={input || ""}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleSearch}>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <IconButton
          className="theme-toggle"
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
        >
          {mode === "light" ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
      </Toolbar>
    </MUIAppBar>
  );
}

export default WeatherAppBar;

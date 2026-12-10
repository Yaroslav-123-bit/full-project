import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <SchoolIcon sx={{ mr: 2 }} />

        <Typography variant="h6" component="div">
          Student Dashboard
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="body2">Панель керування студентами</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Header;

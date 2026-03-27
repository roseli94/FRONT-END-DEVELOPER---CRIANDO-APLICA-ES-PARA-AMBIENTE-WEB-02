import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import InventoryIcon from "@mui/icons-material/Inventory";

function Navbar() {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#1565c0" }}>
      <Toolbar>
        <InventoryIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Gestão de Produtos
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Produtos
          </Button>
          <Button color="inherit" component={Link} to="/sobre">
            Sobre
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
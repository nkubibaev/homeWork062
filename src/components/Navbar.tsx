import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <AppBar position="static"
                sx={{
                    background:
                        "linear-gradient(90deg, #1565c0, #42a5f5)",
                }}>
            <Toolbar>
                <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
                    KG Tours
                </Typography>
                <Box sx={{ display: "flex", gap: 3 }}>
                    <NavLink to="/" end className="nav-link">
                        Home
                    </NavLink>
                    <NavLink to="/about" className="nav-link">
                        About
                    </NavLink>
                    <NavLink to="/contacts" className="nav-link">
                        Contacts
                    </NavLink>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
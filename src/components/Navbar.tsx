import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { NavLink } from "react-router-dom";

type NavItem = {
  label: string;
  path: string;
};

type NavbarProps = {
  items: NavItem[];
  orientation?: "horizontal" | "vertical";
  sx?: object;
};

const Navbar = ({ items, orientation = "horizontal", sx }: NavbarProps) => {
  return (
    <Box
      sx={{
        display: orientation === "horizontal" ? "flex" : "block",
        ...sx,
      }}
    >
      <List
        sx={{
          display: orientation === "horizontal" ? "flex" : "block",
          padding: 0,
        }}
      >
        {items.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              width: orientation === "vertical" ? "100%" : "auto",
            }}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default Navbar;
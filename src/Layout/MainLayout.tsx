import { Outlet } from "react-router-dom";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import Navbar from "../components/Navbar";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const MainLayout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <Navbar
        items={navItems}
        orientation={isMobile ? "vertical" : "horizontal"}
        sx={{
          bgcolor: "black",
          color: "white",
          width: isMobile ? "100%" : "auto",
        }}
      />

      <Box sx={{ padding: 3 }}>
        <Outlet />
      </Box>
    </>
  );
};

export default MainLayout;
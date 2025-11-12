// src/components/Banner.jsx
import React from "react";
import {
  Box,
  Button,
  Popover,
  TextField,
  Link,
  Typography,
} from "@mui/material";
import cloudmrLogo from "../assets/cloudmr-white.png";

export default function Banner({ backgroundImage = "/brain-hero.jpg" }) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleOpenLogin = (event) => {
    // Prevent parent layers/overlays from swallowing the click
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleCloseLogin = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <Box
      sx={{
        position: "relative",
        height: "70vh",
        overflow: "hidden",
      }}
    >
      {/* Background image layer */}
      <Box
        sx={{
          backgroundImage: `url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: "scale(1.0)",
          transition: "transform 0.5s ease",
          position: "absolute",
          inset: 0,
        }}
      />

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.53)",
          zIndex: 1,
        }}
      />

      {/* Centered logo */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <img src={cloudmrLogo} alt="CloudMR" style={{ width: "240px" }} />
      </Box>

      {/* Login button with dropdown */}
      <Button
        disableRipple
        disableFocusRipple
        variant="outlined"
        onClick={handleOpenLogin}
        aria-describedby={open ? "login-popover" : undefined}
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          color: "white",
          borderColor: "white",
          zIndex: 3,
          textTransform: "none",
          fontWeight: 500,
          "&:hover": {
            backgroundColor: "#580F8B",
            color: "white",
            borderColor: "#580F8B",
          },
        }}
      >
        LOG IN
      </Button>

      {/* Popover login panel */}
      <Popover
        id="login-popover"
        open={open}
        anchorEl={anchorEl}
        onClose={handleCloseLogin}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        // Render to body so it won't be clipped by the banner's overflow
        container={document.body}
        PaperProps={{
          sx: {
            mt: 1,
            p: 2.5,
            width: 280,
            borderRadius: 2,
            // Ensure it sits above hero overlay/absolute layers
            zIndex: (theme) => theme.zIndex.modal + 1,
          },
        }}
      >
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Log in
        </Typography>

        <TextField
          label="Username"
          variant="outlined"
          size="small"
          color="primary"
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          size="small"
          color="primary"
          fullWidth
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#580F8B",
            textTransform: "none",
            mb: 1.5,
            "&:hover": { bgcolor: "#390063" },
          }}
        >
          Log in
        </Button>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 14,
          }}
        >
          <Link
            href="#"
            underline="hover"
            sx={{ fontSize: 13, fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif' }}
            target="_blank"
          >
            Forgot password?
          </Link>
          <Link
            href="#"
            underline="hover"
            sx={{ fontSize: 13, color: "#580F8B", fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif' }}
          >
            Forgot username?
          </Link>
        </Box>
      </Popover>
    </Box>
  );
}

import React from "react";
import {
  Box,
  Button,
  Popover,
  TextField,
  Link,
  Typography,
} from "@mui/material";
import defaultLogo from "../assets/cloudmr-white.png";

export default function Banner({
  backgroundImage = "/brain-hero.jpg",
  logo = defaultLogo,
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleOpenLogin = (event) => {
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
        <img src={logo} alt="App Logo" style={{ width: "240px" }} />
      </Box>

      {/* Log In button */}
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
          textTransform: "uppercase",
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
        container={document.body}
        PaperProps={{
          sx: {
            mt: 1,
            p: 2.5,
            width: 280,
            borderRadius: 2,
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

        {/* Log In button (filled) */}
        <Button
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#580F8B",
            textTransform: "uppercase",
            mb: 0.5,
            "&:hover": { bgcolor: "#390063" },
          }}
        >
          LOG IN
        </Button>

        {/* Sign Up button (outlined version) */}
        <Button
          variant="outlined"
          fullWidth
          sx={{
            borderColor: "#580F8B",
            color: "#580F8B",
            textTransform: "uppercase",
            mb: 2,
            "&:hover": {
              backgroundColor: "#580F8B",
              color: "white",
              borderColor: "#580F8B",
            },
          }}
          onClick={() => window.open("/signup", "_blank")}
        >
          SIGN UP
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
            sx={{
              fontSize: 13,
              fontFamily:
                '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
            }}
            target="_blank"
          >
            Forgot password?
          </Link>
          <Link
            href="#"
            underline="hover"
            sx={{
              fontSize: 13,
              color: "#580F8B",
              fontFamily:
                '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
            }}
          >
            Forgot username?
          </Link>
        </Box>
      </Popover>
    </Box>
  );
}

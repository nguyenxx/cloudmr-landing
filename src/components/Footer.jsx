import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#390063",
        color: "white",
        textAlign: "center",
        py: 3,
        mt: 8,
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} CloudMR | All rights reserved.
      </Typography>
    </Box>
  );
}

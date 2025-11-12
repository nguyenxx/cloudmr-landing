import React from "react";
import { Typography, Box, Link } from "@mui/material";

export default function CodeRepository() {
  return (
    <Box textAlign="left" sx={{ mx: "auto"}}>
      {/* Section title */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#000", mb: 3, textAlign: "center" }}
      >
        Code Repository
      </Typography>

      {/* Description text */}
      <Typography
        variant="body1"
        color="#333"
        sx={{ mb: 3, lineHeight: 1.8 }}
      >
        All source code is publicly available at{" "}
        <Link
          href="https://cloudmrhub.github.io/"
          target="_blank"
          rel="noopener"
          underline="hover"
          color="#580F8B"
        >
          this link.
        </Link>
      </Typography>
    </Box>
  );
}

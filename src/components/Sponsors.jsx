import React from "react";
import { Typography, Box } from "@mui/material";

export default function Sponsors() {
  return (
    <Box sx={{ mx: "auto"}}>
      {/* Section title */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#000", mb: 3, textAlign: "center" }}
        
      >
        Sponsors
      </Typography>

      {/* Acknowledgment text */}
      <Typography
        variant="body1"
        color="#333"
        sx={{ mb: 3, lineHeight: 1.8 }}
      >
        We gratefully acknowledge support for Cloud MR from NYU Langone and AWS.
      </Typography>

      {/* Sponsor logos */}
      <Box
        sx={{
          display: "flex",
          // justifyContent: "center",
          // alignItems: "center",
          gap: { xs: 3, md: 6 },
          flexWrap: "wrap",
          mt: 4,
        }}
      >
        {/* NIBIB logo */}
        <Box
          component="img"
          src="/logos/NIBIB.png" // <-- replace with your actual NIBIB logo path
          alt="NIBIB Logo"
          sx={{
            height: 40,
            objectFit: "contain",
          }}
        />

        {/* CBI logo */}
        <Box
          component="img"
          src="/logos/CBI.png" // <-- replace with your actual CBI logo path
          alt="CBI Logo"
          sx={{
            height: 40,
            objectFit: "contain",
          }}
        />
      </Box>
    </Box>
  );
}

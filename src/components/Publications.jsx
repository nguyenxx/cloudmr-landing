import React, { useState } from "react";
import { Typography, Box, Button, Link } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

export default function Publications() {
  const [showAll, setShowAll] = useState(false);

  return (
    <Box textAlign="left" sx={{ mx: "auto" }}>
      {/* Section title */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#000", mb: 3, textAlign: "center" }}
      >
        Publications
      </Typography>

      {/* Preview text */}
      <Typography
        variant="body1"
        color="#333"
        sx={{ mb: 3, lineHeight: 1.8 }}
      >
        Please cite our publications if you use Cloud MR for your research work.
      </Typography>

      {/* Expanded publication list */}
      {showAll && (
        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",   // stretch children vertically
            gap: 2,
            mt: 2,
          }}
        >
          {/* Vertical line beside text */}
          <Box
            sx={{
              width: "5px",
              backgroundColor: "#d3d3d3ff", // 
              borderRadius: 0,
              flexShrink: 0,
            }}
          />

          {/* Publications text */}
          <Box>
            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.8 }}>
              Montin E, Lattanzi R. Seeking a Widely Adoptable Practical Standard to Estimate
              Signal-to-Noise Ratio in Magnetic Resonance Imaging for
              Multiple-Coil Reconstructions.{" "}
              <em>J Magn Reson Imaging.</em> 2021;54(6):1952-1964.{" "}
              <Link
                href="https://doi.org/10.1002/jmri.27816"
                target="_blank"
                rel="noopener"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1002/jmri.27816
              </Link>
              .
            </Typography>
          </Box>
        </Box>
      )}

      {/* Expand / collapse button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button
          disableRipple
          disableFocusRipple
          variant="text"
          onClick={() => setShowAll((prev) => !prev)}
          endIcon={showAll ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          sx={{
            textTransform: "none",
            fontWeight: 500,
            color: "#580F8B",
            display: "flex",
            alignItems: "center",
            gap: 1,
            bgcolor: "transparent",
            "&:hover": { bgcolor: "transparent", color: "#390063" },
            "&:focus": { bgcolor: "transparent", boxShadow: "none" },
            "&:active": { bgcolor: "transparent", boxShadow: "none" },
            transition: "none",
          }}
        >
          {showAll ? "Show less" : "Show publications"}
        </Button>
      </Box>
    </Box>
  );
}

import React, { useState } from "react";
import { Typography, Box, Button, Link } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

export default function TeamSection() {
  const [showAll, setShowAll] = useState(false);

  return (
    <Box textAlign="left" sx={{ mx: "auto" }}>
      {/* Section title */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#000", mb: 3, textAlign: "center" }}
      >
        Team
      </Typography>

      {/* Intro paragraph */}
      <Typography
        variant="body1"
        color="#333"
        sx={{ mb: 3, lineHeight: 1.8 }}
      >
        Cloud MR is a multi-year project that integrates multiple software
        modules into a single open-source framework. Several developers are
        currently contributing to the project, with many others having
        collaborated on it in the past.
      </Typography>

      {/* Expanded team list */}
      {showAll && (
        <Box sx={{ mt: 2 }}>
          {/* Main team */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              <Link
                href="https://cbiweb.net/team/riccardo-lattanzi-phd/index.html"
                target="_blank"
                rel="noopener"
                underline="hover"
                color="#580F8B"
              >
                Riccardo Lattanzi, PhD
              </Link>
            </Typography>
            <Typography variant="body2" color="#333" sx={{ mb: 2 }}>
              Principal Investigator
            </Typography>

            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              <Link
                href="https://cbiweb.net/team/eros-montin-phd/index.html"
                target="_blank"
                rel="noopener"
                underline="hover"
                color="#580F8B"
              >
                Eros Montin, PhD
              </Link>
            </Typography>
            <Typography variant="body2" color="#333" sx={{ mb: 2 }}>
              Head of Software Development
            </Typography>

            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              <Link
                href="https://cbiweb.net/team/xuan-thao-nguyen/index.html"
                target="_blank"
                rel="noopener"
                underline="hover"
                color="#580F8B"
              >
                Xuan Thao Nguyen
              </Link>
            </Typography>
            <Typography variant="body2" color="#333" sx={{ mb: 2 }}>
              Web Developer
            </Typography>
          </Box>

          {/* Collaborators */}
          <Typography
            variant="body1"
            color="#333"
            sx={{ lineHeight: 1.7 }}
          >
            <strong>Current and former collaborators:</strong> Amanpreet Singh
            Simbhi; Roy Wiggins; Anais Artiges, PhD; Ilias Giannakopoulos, PhD;
            José Cruz Serrallés, PhD; Tobias Block, PhD; Giuseppe Carluccio, PhD;
            Christopher Collins, PhD; Carlos Castillo-Passi, PhD; Jean-Claude
            Franchitti, PhD; Daniele Panozzo, PhD; Denis Zorin, PhD; Damien Chen.
          </Typography>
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
            "&:focus": { bgcolor: "transparent" },
            "&:active": { bgcolor: "transparent" },
          }}
        >
          {showAll ? "Show less" : "Show full team"}
        </Button>
      </Box>
    </Box>
  );
}

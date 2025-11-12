import React, { useState } from "react";
import { Typography, Box, Button, Link } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

export default function Publications() {
  const [showAll, setShowAll] = useState(true);
  const [showCitations, setShowCitations] = useState(false);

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
        sx={{ mb: 3, lineHeight: 1.5 }}
      >
        Please cite our publications if you use Cloud MR for your research work.
      </Typography>

      {/* Expanded publication list */}
      {showAll && (
        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",
            gap: 2,
            mt: 2,
          }}
        >
          {/* Vertical line beside text */}
          <Box
            sx={{
              width: "5px",
              backgroundColor: "#d3d3d3ff",
              borderRadius: 0,
              flexShrink: 0,
            }}
          />

          {/* Publications text */}
          <Box>
            <Typography
              variant="body1"
              color="#333"
              sx={{ lineHeight: 1.5, mb: 2 }}
            >
              Montin E, Lattanzi R. Seeking a Widely Adoptable Practical Standard
              to Estimate Signal-to-Noise Ratio in Magnetic Resonance Imaging for
              Multiple-Coil Reconstructions.{" "}
              <em>J Magn Reson Imaging.</em> 2021;54(6):1952–1964.{" "}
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

      {/* Second collapsible block — Other works citing MR Optimum */}
      <Typography
        variant="body1"
        color="#333"
        sx={{ mt: 3, mb: 2, lineHeight: 1.5 }}
      >
        Other works citing CloudMR.
      </Typography>

      {showCitations && (
        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",
            gap: 2,
            mt: 2,
          }}
        >
          {/* Vertical line beside text */}
          <Box
            sx={{
              width: "5px",
              backgroundColor: "#d3d3d3ff",
              borderRadius: 0,
              flexShrink: 0,
            }}
          />

          {/* Citations text */}
          <Box>
            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Zubkov, M. (2021). Editorial for “Seeking a Widely Adoptable Practical
              Standard to Estimate Signal‐to‐Noise Ratio in Magnetic Resonance
              Imaging for Multiple‐Coil Reconstructions.”{" "}
              <em>J Magn Reson Imaging.</em> 54(6):1965–1966.{" "}
              <Link
                href="https://doi.org/10.1002/jmri.27819"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1002/jmri.27819
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Testagrossa, B., Ruello, E., Gurgone, S. et al. (2021). Radio
              Frequency MRI coils and safety: how infrared thermography can
              support quality assurance.{" "}
              <em>Egypt J Radiol Nucl Med.</em> 52, 277.{" "}
              <Link
                href="https://doi.org/10.1186/s43055-021-00659-y"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1186/s43055-021-00659-y
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Lakshmanan, K., Wang, B., Walczyk, J., Collins, C. M., & Brown, R.
              (2024). Three-row MRI receive array with remote circuitry to preserve
              radiation transparency. <em>Phys Med Biol.</em> 69(9):09NT02.{" "}
              <Link
                href="https://doi.org/10.1088/1361-6560/ad388c"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1088/1361-6560/ad388c
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Berkarda, Z., Wiedemann, S., Wilpert, C., Strecker, R., Koerzdoerfer, G.,
              Nickel, D., Bamberg, F., Benndorf, M., Mayrhofer, T., Frederik Russe, M.,
              Weiss, J., & Diallo, T. D. (2024). Deep learning reconstructed T2-weighted
              Dixon imaging of the spine: Impact on acquisition time and image quality.{" "}
              <em>Eur J Radiol.</em> 111633.{" "}
              <Link
                href="https://doi.org/10.1016/j.ejrad.2024.111633"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1016/j.ejrad.2024.111633
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Obermann, M., Nohava, L., Frass-Kriegl, R., Soanca, O., Ginefri, J. C.,
              Felblinger, J., Clauser, P., Baltzer, P. A. T., & Laistler, E. (2023).
              Panoramic Magnetic Resonance Imaging of the Breast With a Wearable Coil
              Vest. <em>Investig Radiol.</em> 58(11):799–810.{" "}
              <Link
                href="https://doi.org/10.1097/RLI.0000000000000991"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1097/RLI.0000000000000991
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5, mb: 2 }}>
              Wang, B., Siddiq, S. S., Walczyk, J. et al. (2022). A flexible MRI coil
              based on a cable conductor and applied to knee imaging. <em>Sci Rep.</em>{" "}
              12, 15010.{" "}
              <Link
                href="https://doi.org/10.1038/s41598-022-19282-6"
                target="_blank"
                underline="hover"
                color="#580F8B"
              >
                doi:10.1038/s41598-022-19282-6
              </Link>
            </Typography>

            <Typography variant="body1" color="#333" sx={{ lineHeight: 1.5 }}>
              McKeown, T. (2022). Continuous MRI Coil Quality Control using Clinical
              Imaging Data. <em>PhD Dissertation, Duke University.</em> ProQuest.
            </Typography>
          </Box>
        </Box>
      )}

      {/* Expand / collapse button for citations */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button
          disableRipple
          disableFocusRipple
          variant="text"
          onClick={() => setShowCitations((prev) => !prev)}
          endIcon={showCitations ? <ExpandLessIcon /> : <ExpandMoreIcon />}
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
          {showCitations
            ? "Show less"
            : "Show other works citing MR Optimum"}
        </Button>
      </Box>
    </Box>
  );
}

import React, { useState } from "react";
import { Typography, Box, Button } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

/**
 * Reusable collapsible block used by PublicationsTemplate below
 */
function CollapsibleBlock({
  previewText,            // string (optional)     — text shown above the collapsible body
  items = [],             // ReactNode[] (optional) — each entry is a paragraph/line
  initiallyOpen = false,  // boolean (optional)   — default closed
  showLabel = "Show more",
  hideLabel = "Show less",
}) {
  // If nothing to show, render nothing
  const hasContent = (Array.isArray(items) && items.length > 0);
  if (!previewText && !hasContent) return null;

  const [open, setOpen] = useState(Boolean(initiallyOpen));

  return (
    <Box sx={{ mt: open ? 0 : 0 }}>
      {previewText && (
        <Typography variant="body1" color="#333" sx={{ mb: 3, lineHeight: 1.8 }}>
          {previewText}
        </Typography>
      )}

      {open && hasContent && (
        <Box sx={{ display: "flex", alignItems: "stretch", gap: 2, mt: 2 }}>
          {/* Vertical line */}
          <Box
            sx={{
              width: "5px",
              backgroundColor: "#d3d3d3ff",
              borderRadius: 0,
              flexShrink: 0,
            }}
          />
          <Box>
            {items.map((node, idx) => (
              <Typography
                key={idx}
                variant="body1"
                color="#333"
                sx={{ lineHeight: 1.7, mb: idx !== items.length - 1 ? 2 : 0 }}
              >
                {node}
              </Typography>
            ))}
          </Box>
        </Box>
      )}

      {hasContent && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button
            disableRipple
            disableFocusRipple
            variant="text"
            onClick={() => setOpen((p) => !p)}
            endIcon={open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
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
            {open ? hideLabel : showLabel}
          </Button>
        </Box>
      )}
    </Box>
  );
}

/**
 * Publications template component
 *
 * Props (all optional except `title` which defaults to "Publications"):
 * - title: string
 *
 * Primary block (usually your “Please cite …” section):
 * - primaryPreviewText: string
 * - primaryItems: ReactNode[]
 * - primaryInitiallyOpen: boolean (default true)
 * - primaryShowLabel: string (default "Show publications")
 * - primaryHideLabel: string (default "Show less")
 *
 * Citations block (e.g., “Other works citing …”):
 * - citationsPreviewText: string
 * - citationItems: ReactNode[]
 * - citationsInitiallyOpen: boolean (default false)
 * - citationsShowLabel: string (default "Show other works")
 * - citationsHideLabel: string (default "Show less")
 */
export default function Publications({
  title = "Publications",

  primaryPreviewText,
  primaryItems = [],
  primaryInitiallyOpen = true,
  primaryShowLabel = "Show publications",
  primaryHideLabel = "Show less",

  citationsPreviewText,
  citationItems = [],
  citationsInitiallyOpen = false,
  citationsShowLabel = "Show other works",
  citationsHideLabel = "Show less",
}) {
  const hasPrimary =
    (primaryPreviewText && primaryPreviewText.length > 0) ||
    (Array.isArray(primaryItems) && primaryItems.length > 0);

  const hasCitations =
    (citationsPreviewText && citationsPreviewText.length > 0) ||
    (Array.isArray(citationItems) && citationItems.length > 0);

  // If neither block has content, render nothing (or just the title if preferred)
  if (!hasPrimary && !hasCitations) {
    return (
      <Box textAlign="left" sx={{ mx: "auto" }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#000", mb: 3, textAlign: "center" }}
        >
          {title}
        </Typography>
      </Box>
    );
  }

  return (
    <Box textAlign="left" sx={{ mx: "auto", mt: 10 }}>
      {/* Section title */}
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#000", mb: 3, }}
      >
        {title}
      </Typography>

      {/* Primary publications block (optional) */}
      {hasPrimary && (
        <CollapsibleBlock
          previewText={primaryPreviewText}
          items={primaryItems}
          initiallyOpen={primaryInitiallyOpen}
          showLabel={primaryShowLabel}
          hideLabel={primaryHideLabel}
        />
      )}

      {/* Citations block (optional) */}
      {hasCitations && (
        <CollapsibleBlock
          previewText={citationsPreviewText}
          items={citationItems}
          initiallyOpen={citationsInitiallyOpen}
          showLabel={citationsShowLabel}
          hideLabel={citationsHideLabel}
        />
      )}
    </Box>
  );
}

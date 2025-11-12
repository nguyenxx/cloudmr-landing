import React from "react";
import { Box, Typography } from "@mui/material";

export default function Pitch() {
    return (
        <Box sx={{ textAlign: "left" }}>
            {/* Heading */}
            <Typography
                variant="h4"
                gutterBottom
                sx={{ fontWeight: "bold", color: "#000", mb: 3 }}
            >
                An open-source software framework to democratize MRI training and research
            </Typography>

            {/* Paragraph with purple line */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "stretch",   // stretch children to same height
                    gap: 2,
                }}
            >
                {/* Purple line only beside paragraph */}
                <Box
                    sx={{
                        width: "5px",
                        backgroundColor: "#390063",
                        borderRadius: "0",
                        mt: "4px", // aligns top edge nicely with text
                        flexShrink: 0,
                    }}
                />

                {/* Text content */}
                <Typography
                    variant="body1"
                    color="#333"
                    sx={{ lineHeight: 1.8 }}
                >
                    Cloud MR is a comprehensive software to simulate all aspects of the MRI experiment. Through a web-based graphical user interface and cloud computing, Cloud MR enables radiofrequency coil modeling, pulse sequence design, and the development of image reconstruction methods within the same integrated framework. Researchers can test new technology and radiologists to optimize clinical protocols without operating an actual MR scanner. Cloud MR can be a powerful tool also for training and education.
                </Typography>
            </Box>
        </Box>
    );
}

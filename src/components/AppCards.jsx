import React, { useState } from "react";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

const apps = [
    {
        name: "MR OPTIMUM",
        text: "Standardized SNR calculation",
        logo: "/logos/mroptimum.png",
        logoHeight: 55,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
    {
        name: "MTRK",
        text: "Vendor-agnostic pulse sequence development",
        logo: "/logos/mtrk-1.png",
        logoHeight: 100,
        logoMarginTop: 0,
        logoMarginBottom: 0,
    },
    {
        name: "CAMRIE",
        text: "Synthetic k-space generation via Bloch simulations",
        logo: "/logos/camrie.png",
        logoHeight: 55,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
    {
        name: "MARIE",
        text: "Rapid radiofrequency coil simulations",
        logo: "/logos/marie.jpg",
        logoHeight: 40,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
    {
        name: "TESS",
        text: "Temperature estimation for MRI safety assessment",
        logo: "/logos/tess.png",
        logoHeight: 40,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
    {
        name: "POIROT",
        text: "Coil performance evaluation based on ultimate limits",
        logo: "/logos/poirot.png",
        logoHeight: 45,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
    {
        name: "DGF",
        text: "Analytic electromagnetic simulations for anatomy-mimicking coil design",
        logo: "/logos/DGF-coils.png",
        logoHeight: 85,
        logoMarginTop: 25,
        logoMarginBottom: 30,
    },
];

const getAppRoute = (appName) => {
    switch (appName) {
        case "MR OPTIMUM":
            return "/apps/mroptimum";
        case "MTRK":
            return "/apps/mtrk";
        case "CAMRIE":
            return "/apps/camrie";
        case "TESS":
            return "/apps/tess";
        // add more cases as you build pages
        default:
            return "/";
    }
};

export default function AppCards() {
    const [showAll, setShowAll] = useState(false);

    const visibleApps = showAll ? apps : apps.slice(0, 3);

    return (
        <>
            {/* Cards grid: 3 equal columns on md+, 2 on sm, 1 on xs */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                        md: "repeat(3, minmax(0, 1fr))",
                    },
                    gap: 3,
                }}
            >
                {visibleApps.map((app) => (
                    <Card
                        key={app.name}
                        variant="outlined"
                        sx={{
                            borderRadius: 0,
                            boxShadow: "none",
                            borderColor: "#ccc",
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                        }}
                    >
                        <CardContent
                            sx={{
                                p: 3,
                                display: "flex",
                                flexDirection: "column",
                                height: "100%",
                            }}
                        >
                            {/* App name */}
                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                sx={{ mb: 1, textAlign: "center" }}
                            >
                                {app.name}
                            </Typography>

                            {/* Logo (optional) */}
                            {app.logo && (
                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        mt: `${app.logoMarginTop || 0}px`,
                                        mb: `${app.logoMarginBottom || 0}px`,
                                    }}
                                >
                                    <img
                                        src={app.logo}
                                        alt={`${app.name} logo`}
                                        style={{
                                            height: app.logoHeight
                                                ? `${app.logoHeight}px`
                                                : "auto",
                                            width: "auto",
                                            maxWidth: "100%",
                                        }}
                                    />
                                </Box>
                            )}

                            {/* Description */}
                            <Typography
                                variant="body2"
                                color="#333"
                                sx={{ mb: 3, textAlign: "center" }}
                            >
                                {app.text}
                            </Typography>

                            {/* Go button  */}
                            <Box sx={{ mt: "auto", display: "flex", justifyContent: "center" }}>
                                <Button
                                    variant="contained"
                                    component={RouterLink}
                                    to={getAppRoute(app.name)}
                                    sx={{
                                        bgcolor: "#580F8B",
                                        color: "white",
                                        px: 4,
                                        textTransform: "none",
                                        "&:hover": { bgcolor: "#390063" },
                                    }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Go
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {/* Expand/collapse toggle */}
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
                        bgcolor: "transparent", // default background
                        "&:hover": {
                            bgcolor: "transparent", // no background on hover
                            color: "#390063",       // optional darker text
                        },
                        "&:focus": {
                            bgcolor: "transparent", // no background when focused
                        },
                        "&:active": {
                            bgcolor: "transparent", // no background when clicked
                        },
                    }}
                >
                    {showAll ? "Show fewer apps" : "Show more apps"}
                </Button>

            </Box>
        </>
    );
}

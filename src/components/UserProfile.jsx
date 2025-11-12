import React from "react";
import {
    Box,
    Card,
    CardContent,
    Container,
    Divider,
    Grid,
    Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Banner from "./Banner";

export default function UserProfile() {
    // Define placeholder DataGrid columns and rows
    const dataColumns = [
        { field: "fileName", headerName: "File Name", flex: 1 },
        { field: "createdAt", headerName: "Date Submitted", flex: 1 },
        { field: "status", headerName: "Status", flex: 1 },
    ];

    const resultColumns = [
        { field: "jobId", headerName: "Job ID", flex: 1 },
        { field: "alias", headerName: "Alias", flex: 2 },
        { field: "createdAt", headerName: "Date Submitted", flex: 1 },
        { field: "status", headerName: "Status", flex: 1 },
    ];

    // Empty data for now
    const emptyRows = [];

    return (
        <>
            <Banner backgroundImage="" /> {/* logo = {} */}
            <Container sx={{ py: 6, px: { xs: 3, md: 10 } }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
                    User Profile
                </Typography>

                {/* Profile Section */}
                <Card sx={{ mb: 5 }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Profile
                        </Typography>
                        <Grid container spacing={3} alignItems="center">
                            <Grid item xs={12} sm="auto">
                                <Box
                                    component="img"
                                    src="https://www.w3schools.com/howto/img_avatar.png"
                                    alt="Profile avatar"
                                    sx={{
                                        width: 140,
                                        height: 140,
                                        borderRadius: 2,
                                        objectFit: "cover",
                                        border: "1px solid #eee",
                                    }}
                                />
                            </Grid>

                            <Grid item xs={12} sm>
                                <Grid container spacing={1.5}>
                                    {[
                                        ["First Name", "Alex"],
                                        ["Last Name", "Johnson"],
                                        ["Degree", "PhD"],
                                        ["Title", "Research Scientist"],
                                        ["Affiliation", "Center for Biomedical Imaging"],
                                        ["Email", "alex.johnson@example.com"],
                                        ["Website (optional)", "https://example.com"],
                                    ].map(([label, value]) => (
                                        <Grid key={label} item xs={12} sm={6}>
                                            <Typography variant="body2" sx={{ color: "#666" }}>
                                                {label}
                                            </Typography>
                                            <Typography variant="body1">{value}</Typography>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Data Section */}
                <Card sx={{ mb: 5 }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Data
                        </Typography>
                        <Box sx={{ height: 300, width: "100%" }}>
                            <DataGrid
                                rows={emptyRows}
                                columns={dataColumns}
                                pageSize={5}
                                rowsPerPageOptions={[5]}
                                disableRowSelectionOnClick
                            />
                        </Box>
                    </CardContent>
                </Card>

                {/* Results Section */}
                <Card sx={{ mb: 5 }}>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Results
                        </Typography>
                        <Box sx={{ height: 300, width: "100%" }}>
                            <DataGrid
                                rows={emptyRows}
                                columns={resultColumns}
                                pageSize={5}
                                rowsPerPageOptions={[5]}
                                disableRowSelectionOnClick
                            />
                        </Box>
                    </CardContent>
                </Card>

                {/* Quota & Stats Section */}
                <Card>
                    <CardContent>
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Quota & Stats
                        </Typography>
                        <Grid container spacing={3} alignItems="center">
                            <Grid item xs={12} md="auto">
                                <Box
                                    sx={{
                                        width: 160,
                                        height: 160,
                                        borderRadius: "50%",
                                        background:
                                            "conic-gradient(#580F8B 0 60%, #E0E0E0 60% 100%)",
                                        position: "relative",
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: 700,
                                        }}
                                    >
                                        60% used
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid item xs={12} md>
                                <Typography variant="body1" sx={{ mb: 1.5 }}>
                                    Monthly quota overview
                                </Typography>
                                <Divider sx={{ mb: 2 }} />
                                <Grid container spacing={1.5}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                            Jobs used
                                        </Typography>
                                        <Typography variant="body1">60 / 100</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="body2" sx={{ color: "#666" }}>
                                            Data storage
                                        </Typography>
                                        <Typography variant="body1">24 GB / 50 GB</Typography>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Container>
        </>
    );
}

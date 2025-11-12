import React from "react";
import { Box, Container, GlobalStyles } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";
import Pitch from "./components/Pitch";
import AppCards from "./components/AppCards";
import TeamSection from "./components/TeamSection";
import CodeRepository from "./components/CodeRepository";
import Publications from "./components/Publications";
import Sponsors from "./components/Sponsors";
import Footer from "./components/Footer";
import MrOptimum from "./components/MrOptimum";
import UserProfile from "./components/UserProfile";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    info: {
      main: '#580F8B'
    },
    primary: {
      main: '#580f8b',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none'
        }
      }
    }
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1500, // customized
      xl: 1636,
    },
  }
});

function Home() {
  return (
    <>
      <Banner />
      <Container sx={{ py: 8, px: { xs: 3, md: 10 } }}>
        <Pitch />
      </Container>
      <Container sx={{ pt: 0, pb: 8, px: { xs: 3, md: 10 } }}>
        <AppCards />
      </Container>
      <Container sx={{ pt: 0, pb: 8, px: { xs: 3, md: 10 } }}>
        <TeamSection />
      </Container>
      <Container sx={{ pt: 0, pb: 8, px: { xs: 3, md: 10 } }}>
        <CodeRepository />
      </Container>
      <Container sx={{ pt: 0, pb: 8, px: { xs: 3, md: 10 } }}>
        <Publications />
      </Container>
      <Container sx={{ pt: 0, px: { xs: 3, md: 10 } }}>
        <Sponsors />
      </Container>
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <GlobalStyles styles={{ body: { margin: 0, padding: 0 } }} />
        <Box sx={{ fontFamily: "Inter, sans-serif", bgcolor: "#F9F9FB" }}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/apps/mroptimum" element={<MrOptimum />} />
              <Route path="/userprofile" element={<UserProfile />} />
            </Routes>
          </BrowserRouter>
        </Box>
      </ThemeProvider>
    </>
  );
}

export default App;

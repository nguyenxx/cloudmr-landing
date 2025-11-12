import React from "react";
import { Container, Typography } from "@mui/material";
import Banner from "./Banner";

export default function MrOptimum() {
  return (
    <>
      <Banner backgroundImage="/assets/mroptimum-hero.jpg" />

      <Container sx={{ py: 8, px: { xs: 3, md: 10 } }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          MR OPTIMUM
        </Typography>
        <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
          This is the MR OPTIMUM landing page. 
        </Typography>
      </Container>
    </>
  );
}

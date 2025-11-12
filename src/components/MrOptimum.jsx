import React from "react";
import { Container, Typography, Box, Button } from "@mui/material";
import Banner from "./Banner";
import defaultLogo from "../assets/cloudmr-white.png";
import mrOptimumLogo from "/logos/mroptimum.png";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PublicationsApp from "./PublicationsApp";
import { Link } from "@mui/material";


export default function MrOptimum() {
    const primaryItems = [
        <>
            Montin E, Lattanzi R. Seeking a widely adoptable practical standard to
            estimate signal-to-noise ratio in magnetic resonance imaging for
            multiple-coil reconstructions.{" "}
            <em>J Magn Reson Imaging.</em> 2021;54(6):1952–1964.{" "}
            <Link
                href="https://doi.org/10.1002/jmri.27816"
                target="_blank"
                rel="noopener"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1002/jmri.27816
            </Link>
            .
        </>,
        <>
            Montin E, Wiggins R, Block KT, Lattanzi R. MR Optimum – A web-based
            application for signal-to-noise ratio evaluation.{" "}
            <em>
                27th Scientific Meeting of the International Society for Magnetic
                Resonance in Medicine (ISMRM)
            </em>
            . Montreal (Canada), 11–16 May 2019, Abstract 4617.
        </>,
    ];

    const citationItems = [
        <>
            Zubkov, M. (2021). Editorial for “Seeking a Widely Adoptable Practical
            Standard to Estimate Signal‐to‐Noise Ratio in Magnetic Resonance Imaging
            for Multiple‐Coil Reconstructions.”{" "}
            <em>
                Journal of Magnetic Resonance Imaging (Vol. 54, Issue 6, pp. 1965–1966).
            </em>{" "}
            Wiley.{" "}
            <Link
                href="https://doi.org/10.1002/jmri.27819"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1002/jmri.27819
            </Link>
            .
        </>,
        <>
            Testagrossa, B., Ruello, E., Gurgone, S. et al. (2021). Radio Frequency MRI
            coils and safety: how infrared thermography can support quality assurance.{" "}
            <em>Egyptian Journal of Radiology and Nuclear Medicine</em> 52, 277.{" "}
            <Link
                href="https://doi.org/10.1186/s43055-021-00659-y"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1186/s43055-021-00659-y
            </Link>
            .
        </>,
        <>
            Lakshmanan, K., Wang, B., Walczyk, J., Collins, C. M., & Brown, R. (2024).
            Three-row MRI receive array with remote circuitry to preserve radiation
            transparency.{" "}
            <em>
                Physics in Medicine & Biology (Vol. 69, Issue 9, p. 09NT02).
            </em>{" "}
            IOP Publishing.{" "}
            <Link
                href="https://doi.org/10.1088/1361-6560/ad388c"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1088/1361-6560/ad388c
            </Link>
            .
        </>,
        <>
            Berkarda, Z., Wiedemann, S., Wilpert, C., Strecker, R., Koerzdoerfer, G.,
            Nickel, D., Bamberg, F., Benndorf, M., Mayrhofer, T., Frederik Russe, M.,
            Weiss, J., & Diallo, T. D. (2024). Deep learning reconstructed
            T2-weighted Dixon imaging of the spine: Impact on acquisition time and
            image quality.{" "}
            <em>European Journal of Radiology (p. 111633).</em> Elsevier BV.{" "}
            <Link
                href="https://doi.org/10.1016/j.ejrad.2024.111633"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1016/j.ejrad.2024.111633
            </Link>
            .
        </>,
        <>
            Obermann, M., Nohava, L., Frass-Kriegl, R., Soanca, O., Ginefri, J. C.,
            Felblinger, J., Clauser, P., Baltzer, P. A. T., & Laistler, E. (2023).
            Panoramic Magnetic Resonance Imaging of the Breast With a Wearable Coil
            Vest. <em>Investigative Radiology, 58(11), 799–810.</em>{" "}
            <Link
                href="https://doi.org/10.1097/RLI.0000000000000991"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1097/RLI.0000000000000991
            </Link>
            .
        </>,
        <>
            Wang, B., Siddiq, S. S., Walczyk, J. et al. (2022). A flexible MRI coil
            based on a cable conductor and applied to knee imaging.{" "}
            <em>Scientific Reports</em> 12, 15010.{" "}
            <Link
                href="https://doi.org/10.1038/s41598-022-19282-6"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                DOI: 10.1038/s41598-022-19282-6
            </Link>
            .
        </>,
        <>
            McKeown, Trevor. (2022). Continuous MRI Coil Quality Control using Clinical
            Imaging Data. <em>Duke University Dissertation.</em> ProQuest.{" "}
            <Link
                href="http://proxy.library.nyu.edu/login?qurl=https%3A%2F%2Fwww.proquest.com%2Fdissertations-theses%2Fcontinuous-mri-coil-quality-control-using%2Fdocview%2F2677619898%2Fse-2%3Faccountid%3D12768"
                target="_blank"
                underline="hover"
                color="#580F8B"
            >
                Link to Dissertation
            </Link>
            .
        </>,
    ];

    return (
        <>
            <Banner backgroundImage="" /> {/* logo = {} */}
            <Container sx={{ py: 8, px: { xs: 3, md: 10 } }}>
                {/* MR Optimum logo below the banner */}
                <Box
                    component="img"
                    src={mrOptimumLogo}
                    alt="MR Optimum Logo"
                    sx={{
                        height: 55,
                        mt: 3,
                        mb: 3,
                    }}
                />

                <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 4 }}>
                    MR Optimum is a web-based application for the evaluation of MR image
                    quality in terms of signal-to-noise ratio (SNR). It provides
                    standardized access to the most common methods for SNR calculation.
                </Typography>

                {/* Button Row */}
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    {/* Left-aligned buttons */}
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button
                            variant="contained"
                            startIcon={<GitHubIcon />}
                            sx={{
                                bgcolor: "#580F8B",
                                color: "white",
                                textTransform: "none",
                                "&:hover": { bgcolor: "#390063" },
                            }}
                            onClick={() =>
                                window.open("https://github.com/cloudmrhub/mroptimum-webgui", "_blank")
                            }
                        >
                            GitHub Repository
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<GoogleIcon />}
                            sx={{
                                bgcolor: "#580F8B",
                                color: "white",
                                textTransform: "none",
                                "&:hover": { bgcolor: "#390063" },
                            }}
                            onClick={() =>
                                window.open("https://colab.research.google.com", "_blank")
                            }
                        >
                            Google Colab
                        </Button>
                    </Box>

                    {/* Right-aligned button */}
                    <Button
                        variant="contained"
                        endIcon={<OpenInNewIcon />}
                        sx={{
                            bgcolor: "#580F8B",
                            color: "white",
                            textTransform: "none",
                            "&:hover": { bgcolor: "#390063" },
                        }}
                        onClick={() =>
                            window.open("https://mroptimum.cloudmrhub.com", "_blank")
                        }
                    >
                        Launch App
                    </Button>
                </Box>
                <PublicationsApp
                    title="Publications"
                    primaryPreviewText="Please cite our publications if you use MR Optimum for your research work."
                    primaryItems={primaryItems}
                    primaryInitiallyOpen
                    citationsPreviewText="Other works citing MR Optimum."
                    citationItems={citationItems}
                    citationsInitiallyOpen={false}
                />

            </Container>


        </>
    );
}

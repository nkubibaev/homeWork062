import { Box, Typography, Link } from "@mui/material";

const Footer = () => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#1976d2",
                color: "white",
                py: 2,
                px: 5
            }}
        >
            <Typography>
                Copyright © 2026 KG Tours
            </Typography>
            <Box>
                <Link href="#" underline="hover" color="white">
                    {'Confidentiality policy'}
                </Link>
                <Link href="#" underline="hover" color="white" sx={{ marginLeft: 3 }}>
                    {'User agreement'}
                </Link>
            </Box>

        </Box>
    );
};

export default Footer;
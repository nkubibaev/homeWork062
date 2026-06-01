import { Box, Typography, Link } from "@mui/material";

const Footer = () => {
    return (
        <Box
            sx={{
                textAlign: "center",
                py: 3,
                background:
                    "linear-gradient(90deg, #1565c0, #42a5f5)",
                color: "white",
                mt: 5,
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
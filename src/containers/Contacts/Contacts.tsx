import { Card, CardContent, Typography, Box } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Contacts = () => {
    return (
        <Card elevation={6}>
            <CardContent>
                <Typography variant="h4" color="primary" sx={{ mb: 2 }}>
                    Contacts
                </Typography>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                    }}
                >
                    <LocationOnIcon color="primary" />
                    <Typography>
                        Bishkek, Kyrgyzstan
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                    }}
                >
                    <PhoneIcon color="primary" />
                    <Typography>
                        +996 500 123 456
                    </Typography>
                </Box>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <EmailIcon color="primary" />
                    <Typography>
                        info@kgtours.kg
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default Contacts;
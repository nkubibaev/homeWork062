import { Card, CardContent, Typography, Box, Grid } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LanguageIcon from "@mui/icons-material/Language";

const Contacts = () => {
    return (
        <>
            <Card elevation={6} sx={{ mb: 4 }}>
                <CardContent>
                    <Typography
                        variant="h4"
                        color="primary"
                        sx={{mb: 2}}
                    >
                        Contact Us
                    </Typography>
                    <Typography sx={{ mb: 3 }}>
                        We are always ready to help you plan your
                        perfect journey across Kyrgyzstan.
                        Contact us using any convenient method.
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
                            mb: 2,
                        }}
                    >
                        <EmailIcon color="primary" />
                        <Typography>
                            info@kgtours.kg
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
                        <AccessTimeIcon color="primary" />
                        <Typography>
                            Mon - Fri: 09:00 - 18:00
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                        }}
                    >
                        <LanguageIcon color="primary" />
                        <Typography>
                            www.kgtours.kg
                        </Typography>
                    </Box>
                </CardContent>
            </Card>

            <Typography
                variant="h4"
                color="primary"
                sx={{ mb: 3 }}
            >
                Why Contact Us?
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={4}>
                        <CardContent>
                            <Typography variant="h6" sx={{mb: 2}}>
                                Fast Response
                            </Typography>
                            <Typography>
                                We answer all requests within
                                24 hours, write your question
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={4}>
                        <CardContent>
                            <Typography variant="h6" sx={{mb: 2}}>
                                Custom Tours
                            </Typography>
                            <Typography>
                                We can create a unique travel
                                program just for you.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={4}>
                        <CardContent>
                            <Typography variant="h6" sx={{mb: 2}}>
                                Local Experts
                            </Typography>
                            <Typography>
                                Our team knows Kyrgyzstan better
                                than anyone.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </>
    );
};

export default Contacts;
import { Box, Card, CardContent, Typography, Grid } from "@mui/material";

const About = () => {
    return (
        <>
            <Card elevation={6} sx={{ mb: 6 }}>
                <CardContent>
                    <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2, color: "#1565c0" }}>
                        About KG Tours
                    </Typography>
                    <Typography >
                        KG Tours is one of the leading travel companies
                        in Kyrgyzstan. For more than 10 years we have
                        been organizing unforgettable journeys through
                        mountains, lakes and historical places of our country.
                    </Typography>
                    <Typography >
                        Our mission is to show guests the natural beauty
                        of Kyrgyzstan and help them experience the unique
                        culture of nomadic people.
                    </Typography>
                    <Typography >
                        We organize hiking tours, horseback adventures,
                        jeep expeditions, family vacations and cultural
                        excursions throughout the country.
                    </Typography>
                </CardContent>
            </Card>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2, color: "#1565c0" }} >
                Why Choose Us
            </Typography>
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={8}
                          sx={{
                              borderRadius: 4,
                              background: "linear-gradient(135deg, #ffffff, #f5f9ff)",
                              transition: "0.3s",
                              "&:hover": {
                                  transform: "translateY(-5px)",
                                  boxShadow: 10,
                              },
                          }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, color: "primary"}}>
                                Experienced Guides
                            </Typography>

                            <Typography>
                                Our professional guides know every
                                corner of Kyrgyzstan and ensure a safe
                                and enjoyable journey.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={8}
                          sx={{
                              borderRadius: 4,
                              background: "linear-gradient(135deg, #ffffff, #f5f9ff)",
                              transition: "0.3s",
                              "&:hover": {
                                  transform: "translateY(-5px)",
                                  boxShadow: 10,
                              },
                          }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, color: "primary"}}>
                                Best Destinations
                            </Typography>

                            <Typography>
                                We carefully select the most beautiful
                                locations including Issyk-Kul,
                                Song-Kul and Ala-Archa.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card elevation={8}
                          sx={{
                              borderRadius: 4,
                              background: "linear-gradient(135deg, #ffffff, #f5f9ff)",
                              transition: "0.3s",
                              "&:hover": {
                                  transform: "translateY(-5px)",
                                  boxShadow: 10,
                              },
                          }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2, color: "primary"}}>
                                Affordable Prices
                            </Typography>

                            <Typography>
                                We offer high-quality tours at
                                reasonable prices for travelers
                                from all over the world.
                                Call now and get a discount
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-around",
                    mt: 6,
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <Card elevation={4} sx={{ minWidth: 200 }}>
                    <CardContent>
                        <Typography
                            variant="h3"
                            color="primary"
                            align="center"
                        >
                            10+
                        </Typography>

                        <Typography align="center">
                            Years Experience
                        </Typography>
                    </CardContent>
                </Card>
                <Card elevation={4} sx={{ minWidth: 200 }}>
                    <CardContent>
                        <Typography
                            variant="h3"
                            color="primary"
                            align="center"
                        >
                            500+
                        </Typography>

                        <Typography align="center">
                            Happy Travelers
                        </Typography>
                    </CardContent>
                </Card>
                <Card elevation={4} sx={{ minWidth: 200 }}>
                    <CardContent>
                        <Typography
                            variant="h3"
                            color="primary"
                            align="center"
                        >
                            50+
                        </Typography>
                        <Typography align="center">
                            Tour Programs
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
        </>
    );
};

export default About;
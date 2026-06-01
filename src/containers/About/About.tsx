import {Card, CardContent, Typography} from "@mui/material";

const About = () => {
    return (
        <Card elevation={6}>
            <CardContent>
                <Typography variant="h4" color="primary" sx={{ mb: 2 }}>
                    About Company
                </Typography>
                <Typography>
                    KG Tours has been organizing tours
                    across Kyrgyzstan for more than 10 years.
                    We offer mountain expeditions,
                    horseback riding, jeep tours and
                    cultural trips.
                </Typography>
            </CardContent>
        </Card>
    );
};

export default About;
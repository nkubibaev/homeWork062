import { Card, CardContent, Typography, Button } from "@mui/material";

const Home = () => {
    return (
        <Card elevation={6}>
            <CardContent>
                <Typography variant="h3" gutterBottom color="primary">
                    Welcome to KG Tours
                </Typography>
                <Typography variant="h6">
                    Discover the beauty of Kyrgyzstan:
                    mountains, lakes and unforgettable adventures.
                </Typography>
                <Button variant="contained" size="large" sx={{ mt: 3 }}>
                    Book Tour
                </Button>
            </CardContent>
        </Card>
    );
};

export default Home;
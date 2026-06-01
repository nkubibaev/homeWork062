import {Card, CardContent, Typography, Button, Grid, CardMedia, CardActions} from "@mui/material";

interface TourType {
    id: number;
    title: string;
    image: string;
    description: string;
}

const tours: TourType[] = [
    {
        id: 1,
        title: "Issyk-Kul Lake",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Issykkul_plyag.jpg",
        description: "Enjoy the pearl of Kyrgyzstan and its beautiful beaches.",
    },
    {
        id: 2,
        title: "Ala-Archa National Park",
        image: "https://feelnomad.com/wp-content/uploads/2019/10/Ala-archa-park-2.jpg",
        description: "Explore mountains, rivers and breathtaking landscapes.",
    },
    {
        id: 3,
        title: "Song-Kul Lake",
        image: "https://trevelor.com/wp-content/uploads/2024/07/Son-Kol-lake-yurt-camps-1024x683.jpg",
        description: "Experience nomadic culture and stay in traditional yurts.",
    },
];

const Home = () => {
    return (
        <>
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
            <Typography variant="h4"  color="primary" sx={{ mb: 3, mt: 5 }}>
                Popular Tours
            </Typography>

            <Grid container spacing={3}>
                {tours.map((tour) => (
                    <Grid size={{ xs: 12, md: 4 }} key={tour.id}>
                        <Card elevation={4}>
                            <CardMedia
                                component="img"
                                height="220"
                                image={tour.image}
                                alt={tour.title}
                            />
                            <CardContent>
                                <Typography variant="h5" sx={{ mt: 2}}>
                                    {tour.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {tour.description}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button variant="outlined" sx={{ margin: "auto" }}>
                                    View Tour
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </>
    );
};

export default Home;
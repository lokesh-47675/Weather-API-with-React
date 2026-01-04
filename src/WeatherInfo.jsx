import "./WeatherInfo.css";

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function WeatherInfo({weather}){

    if(!weather.main){
        return;
    }

    let Hot_Url = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    let Cold_Url = "https://images.unsplash.com/photo-1674407866481-a39b2239f771?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    let Rain_Url = "https://plus.unsplash.com/premium_photo-1676212747574-c401d596e853?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFpbiUyMGNpdHl8ZW58MHx8MHx8fDA%3D";



    return(
        <>
            
            <div className="Card-Info">
                <h2 className="WeatherInfo">Weather Information</h2>
                <div className="Card-Container">
                <Card sx={{ maxWidth: 345 }} className="WeatherInfo">
                    <CardMedia
                        sx={{ height: 140 }}
                        image= {
                            weather.main.humidity > 80 ? Rain_Url  : weather.main.temp > 15 ? Hot_Url : Cold_Url
                        }
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                           {
                            weather.main.humidity > 80 ?  <ThunderstormIcon></ThunderstormIcon> : weather.main.temp > 15 ? <SunnyIcon></SunnyIcon> : <AcUnitIcon></AcUnitIcon>
                        } {weather.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} >
                            <p>Temperature : {weather.main.temp}</p>
                            <p>Humidity : {weather.main.humidity}</p>
                            <p>Pressure : {weather.main.pressure}</p>
                            <p>Feel Like Temperature : {weather.main.feels_like}</p>
                        </Typography>
                    </CardContent>
                </Card>
                </div>
            </div>
            
        </>
    );
}
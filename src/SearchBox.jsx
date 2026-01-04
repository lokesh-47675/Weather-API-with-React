import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import "./SearchBox.css";
import { useState } from 'react';
import WeatherInfo from './WeatherInfo';

export default function SearchBox(){
    let [city,setCity] = useState("");
    let [weather,setWeather] = useState({});

    let getInfo = async() =>{
        let key = "bec94894ee224a277cae907a782ae210";
        let Url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`;
        let response = await fetch(Url);
        let jsonResponce = await response.json();
        console.log(jsonResponce);
        setWeather(jsonResponce);
    }

    let handleInput=(event)=>{
        setCity(event.target.value);
    }

    let handleSubmit=(event)=>{
        event.preventDefault();
        getInfo();
        console.log(city);
        setCity("");
    }

    return(
        <>
            <div className='SearchBox'>
            <form className='SearchBox' onSubmit={handleSubmit}>
                <h2>Search for the Weather</h2>
                <TextField id="city" label="City Name" variant="outlined" size="small" required value={city} onChange={handleInput}/>
                <br></br>
                <br></br>
                <Button variant="contained" endIcon={<SendIcon />} type="submit">Search</Button>
            </form>
            </div>
            <br></br>
            {weather.cod === "404" ? <p className="WeatherInfo" style={{color:"red"}}>No Such City Exist!</p> :
            <WeatherInfo weather={weather}></WeatherInfo> }
        </>
    );
}
// import './style.css'
// import img1 from './assets/img/img1.jpeg'
// import img2 from './assets/img/img2.jpeg'
// import img3 from './assets/img/img3.jpeg'
// import img4 from './assets/img/img4.jpeg'
// import sun from './assets/img/sun.png'
// <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==" crossorigin="anonymous" referrerpolicy="no-referrer" />
// import { useState ,useEffect} from 'react'
// import { BsFillSearchHeartFill } from "react-icons/bs";

      
// // 95e462e5f5c71fce517cbddde63975cf
// // https://api.openweathermap.org/data/2.5/weather?q=chennai&appid=95e462e5f5c71fce517cbddde63975cf
// export default function Wapi(){
//     const [weather,ChangeState]=useState(null)
//     const [input,getInput]=useState("chennai")

//     const WeatherCall=()=>{
//         let apiData=fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=95e462e5f5c71fce517cbddde63975cf`),
//        data=apiData.then((item)=>item.json());
//        data.then((weather)=>ChangeState(weather))
//     }
//     useEffect(()=>{
//        WeatherCall();  
//     },[])

//     return(             
//         <>
       
//         {/* {weather && ChangeState.cod===200 ? "invalid" : "right"} */}
//             <div className="box">
//                 <div className="box1">
//                     <input type="text" id='city' placeholder='Enter your City Name' onChange={(abc)=>getInput(abc.target.value)}/>
//                     <BsFillSearchHeartFill onClick={()=>WeatherCall()} /> 
//                     <h2>{weather?.name}</h2>
//                     <h4>{weather?.sys.country} </h4>
//                 </div>
//                 <div>
//                     <div className='box2'>
//                         <h1>{weather && Math.round(weather?.main.temp - 273.15)}℃</h1>
//                         <img src={weather.weather[0].main==="Clear" ? img1
//                             : weather.weather[1].description==="Rain" ? img3
//                             :img2} alt="img" />
//                     </div>
//                     <div className='last'>
//                         <div><img src={img2} alt="pre" /><h3>Humidity: &nbsp;&nbsp;{weather?.main.humidity}</h3></div>
//                         <div><img src={img3} alt="wind" /><h3>Wind:&nbsp;&nbsp; {weather?.wind.speed}</h3></div>
//                     </div>
//                 </div>
//             </div>
        
        
//         </>
//     )
// }
import './style.css';
import img1 from './assets/img/img1.jpeg';
import img2 from './assets/img/img2.jpeg';
import img3 from './assets/img/img3.jpeg';
import { useState, useEffect } from 'react';
import { BsFillSearchHeartFill } from "react-icons/bs";

export default function Wapi() {
    const [weather, setWeather] = useState(null);
    const [input, setInput] = useState("chennai");
    const [error, setError] = useState(null);

    const WeatherCall = () => {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=95e462e5f5c71fce517cbddde63975cf`)
            .then(res => {
                if (!res.ok) throw new Error("City not found");
                return res.json();
            })
            .then(data => {
                setWeather(data);
                setError(null);
            })
            .catch(err => {
                setError(err.message);
                setWeather(null);
            });
    };

    useEffect(() => {
        WeatherCall();
    }, []);

    const getWeatherImage = () => {
        if (!weather || !weather.weather) return img2;
        const condition = weather.weather[0].main.toLowerCase();
        switch (condition) {
            case "clear": return img1;
            case "rain": return img3;
            default: return img2;
        }
    };

    return (
        <div className="box">
            <div className="box1">
                <input
                    type="text"
                    placeholder="Enter your City Name"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && WeatherCall()}
                />
                <BsFillSearchHeartFill onClick={WeatherCall} />
                {error && <h2>{error}</h2>}
                {weather && (
                    <>
                        <h2>{weather.name}</h2>
                        <h4>{weather.sys?.country}</h4>
                    </>
                )}
            </div>
            {weather?.main && (
                <div>
                    <div className="box2">
                        <h1>{Math.round(weather.main.temp - 273.15)}℃</h1>
                        <img src={getWeatherImage()} alt="weather condition" />
                    </div>
                    <div className="last">
                        <div><img src={img2} alt="humidity" /><h3>Humidity: {weather.main.humidity}</h3></div>
                        <div><img src={img3} alt="wind" /><h3>Wind: {weather.wind.speed}</h3></div>
                    </div>
                </div>
            )}
        </div>
    );
}

const weatherData = {
  cities: [
    { "city": "Mumbai", "temperature": "30", "condition": "Sunny", "humidity": "65%", "wind": "5 m/s", "feels_like": "33", "visibility": "10 km", "pressure": "1012 hPa" },
    { "city": "Pune", "temperature": "26", "condition": "Partly Cloudy", "humidity": "72%", "wind": "3 m/s", "feels_like": "28", "visibility": "8 km", "pressure": "1010 hPa" },
    { "city": "Delhi", "temperature": "29", "condition": "Haze", "humidity": "58%", "wind": "4 m/s", "feels_like": "31", "visibility": "5 km", "pressure": "1008 hPa" },
    { "city": "Nagpur", "temperature": "32", "condition": "Sunny", "humidity": "60%", "wind": "6 m/s", "feels_like": "35", "visibility": "9 km", "pressure": "1011 hPa" },
    { "city": "Hyderabad", "temperature": "28", "condition": "Cloudy", "humidity": "70%", "wind": "4 m/s", "feels_like": "30", "visibility": "7 km", "pressure": "1013 hPa" },
    { "city": "Chennai", "temperature": "31", "condition": "Sunny", "humidity": "68%", "wind": "5 m/s", "feels_like": "34", "visibility": "10 km", "pressure": "1012 hPa" },
    { "city": "Bangalore", "temperature": "24", "condition": "Rain Showers", "humidity": "82%", "wind": "4 m/s", "feels_like": "25", "visibility": "6 km", "pressure": "1009 hPa" },
    { "city": "Kolkata", "temperature": "29", "condition": "Thunderstorm", "humidity": "77%", "wind": "7 m/s", "feels_like": "32", "visibility": "4 km", "pressure": "1007 hPa" },
    { "city": "Jaipur", "temperature": "27", "condition": "Clear Sky", "humidity": "55%", "wind": "3 m/s", "feels_like": "28", "visibility": "11 km", "pressure": "1014 hPa" },
    { "city": "Ahmedabad", "temperature": "31", "condition": "Hot", "humidity": "50%", "wind": "5 m/s", "feels_like": "36", "visibility": "10 km", "pressure": "1010 hPa" },

    { "city": "Surat", "temperature": "30", "condition": "Humid", "humidity": "75%", "wind": "3 m/s", "feels_like": "35", "visibility": "9 km", "pressure": "1009 hPa" },
    { "city": "Indore", "temperature": "25", "condition": "Cool Breeze", "humidity": "62%", "wind": "3 m/s", "feels_like": "26", "visibility": "10 km", "pressure": "1012 hPa" },
    { "city": "Bhopal", "temperature": "27", "condition": "Foggy", "humidity": "69%", "wind": "2 m/s", "feels_like": "28", "visibility": "6 km", "pressure": "1006 hPa" },
    { "city": "Lucknow", "temperature": "29", "condition": "Smog", "humidity": "64%", "wind": "3 m/s", "feels_like": "30", "visibility": "5 km", "pressure": "1005 hPa" },
    { "city": "Patna", "temperature": "30", "condition": "Hot & Humid", "humidity": "80%", "wind": "4 m/s", "feels_like": "37", "visibility": "6 km", "pressure": "1007 hPa" },
    { "city": "Ranchi", "temperature": "23", "condition": "Light Rain", "humidity": "78%", "wind": "3 m/s", "feels_like": "24", "visibility": "7 km", "pressure": "1009 hPa" },
    { "city": "Goa", "temperature": "29", "condition": "Breezy", "humidity": "72%", "wind": "6 m/s", "feels_like": "31", "visibility": "10 km", "pressure": "1012 hPa" },
    { "city": "Bhubaneswar", "temperature": "33", "condition": "Sunny", "humidity": "67%", "wind": "5 m/s", "feels_like": "38", "visibility": "8 km", "pressure": "1011 hPa" },
    { "city": "Guwahati", "temperature": "28", "condition": "Rainy", "humidity": "88%", "wind": "4 m/s", "feels_like": "31", "visibility": "3 km", "pressure": "1008 hPa" },
    { "city": "Shimla", "temperature": "15", "condition": "Cold & Cloudy", "humidity": "55%", "wind": "2 m/s", "feels_like": "12", "visibility": "12 km", "pressure": "1017 hPa" },

    // 🌍 World Cities
    { "city": "New York", "temperature": "10", "condition": "Snow", "humidity": "60%", "wind": "10 m/s", "feels_like": "3", "visibility": "4 km", "pressure": "1016 hPa" },
    { "city": "London", "temperature": "12", "condition": "Rain", "humidity": "79%", "wind": "6 m/s", "feels_like": "10", "visibility": "6 km", "pressure": "1011 hPa" },
    { "city": "Dubai", "temperature": "38", "condition": "Extreme Hot", "humidity": "20%", "wind": "4 m/s", "feels_like": "42", "visibility": "8 km", "pressure": "1006 hPa" },
    { "city": "Sydney", "temperature": "22", "condition": "Windy", "humidity": "63%", "wind": "7 m/s", "feels_like": "23", "visibility": "10 km", "pressure": "1015 hPa" },
    { "city": "Tokyo", "temperature": "18", "condition": "Light Showers", "humidity": "70%", "wind": "5 m/s", "feels_like": "17", "visibility": "7 km", "pressure": "1013 hPa" },
    { "city": "Toronto", "temperature": "5", "condition": "Snowfall", "humidity": "82%", "wind": "9 m/s", "feels_like": "-1", "visibility": "3 km", "pressure": "1020 hPa" },
    { "city": "Singapore", "temperature": "29", "condition": "Humid", "humidity": "88%", "wind": "3 m/s", "feels_like": "36", "visibility": "9 km", "pressure": "1008 hPa" },
    { "city": "Paris", "temperature": "14", "condition": "Cloudy", "humidity": "72%", "wind": "4 m/s", "feels_like": "13", "visibility": "6 km", "pressure": "1012 hPa" },
    { "city": "Hong Kong", "temperature": "27", "condition": "Foggy", "humidity": "90%", "wind": "5 m/s", "feels_like": "31", "visibility": "3 km", "pressure": "1003 hPa" },
    { "city": "Cape Town", "temperature": "19", "condition": "Breezy", "humidity": "61%", "wind": "10 m/s", "feels_like": "18", "visibility": "12 km", "pressure": "1018 hPa" }
  ]
};

export default weatherData;

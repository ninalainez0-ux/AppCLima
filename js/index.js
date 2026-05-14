const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.card-top img');
const cardInfo = document.querySelector('.back-card');

const spitOutCelcius = (kelvin) => Math.round(kelvin - 273.15);
const isDayTime = (icon) => icon.includes('d');

const updateWeatherApp = (city, forecast) => {
    const imageName = city.weather[0].icon;
    const iconSrc = `https://openweathermap.org/img/wn/${imageName}@2x.png`;
    
    cityName.textContent = city.name;
    
    // Filtramos para obtener un reporte por día (a las 12:00)
    const dailyData = forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
    let forecastHTML = '';

    dailyData.forEach(day => {
        const date = new Date(day.dt * 1000);
        const dayName = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(date);
        forecastHTML += `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom border-light">
                <span class="text-capitalize fw-bold" style="width: 100px; font-size: 0.9rem;">${dayName}</span>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" width="35" alt="icon">
                <span class="fw-bold" style="font-size: 1rem;">${spitOutCelcius(day.main.temp)}&deg;C</span>
            </div>
        `;
    });

    // Inyectamos todo el contenido (Actual + Próximos días) en el card-body
    cardBody.innerHTML = `
        <div class="card-mid row mb-4">
            <div class="col-8 text-center temp">
                <span style="font-size: 4.5rem; font-weight: 100;">${spitOutCelcius(city.main.temp)}&deg;C</span>
            </div>
            <div class="col-4 condition-temp pt-2">
                <p class="condition mb-0 fw-bold" style="text-transform: capitalize;">${city.weather[0].description}</p>
                <p class="high mb-0">${spitOutCelcius(city.main.temp_max)}&deg;C</p>
                <p class="low">${spitOutCelcius(city.main.temp_min)}&deg;C</p>
            </div>
        </div>

        <div class="icon-container card shadow mx-auto mb-4" style="width: 85px; height: 85px; background: #202020; border-radius: 50%; display: flex;">
            <img src="${iconSrc}" alt="icon" width="60" class="m-auto" />
        </div>

        <div class="card-bottom row text-center mb-4">
            <div class="col">
                <p class="h2 mb-0" style="font-weight: 100;">${spitOutCelcius(city.main.feels_like)}&deg;C</p>
                <span style="font-size: 0.8rem;">Sensación térmica</span>
            </div>
            <div class="col">
                <p class="h2 mb-0" style="font-weight: 100;">${city.main.humidity}%</p>
                <span style="font-size: 0.8rem;">Humedad</span>
            </div>
        </div>

        <hr class="my-4">

        <div class="forecast-section">
            <p class="text-center fw-bold text-muted mb-3" style="letter-spacing: 2px; font-size: 0.8rem;">PRÓXIMOS DÍAS</p>
            ${forecastHTML}
        </div>
    `;

    // Cambio de imagen día/noche
    timeImage.setAttribute('src', isDayTime(imageName) ? 'img/day_image.svg' : 'img/night_image.svg');
    cityName.style.color = isDayTime(imageName) ? "black" : "white";
    
    // Mostrar la tarjeta
    cardInfo.classList.remove('d-none');
};

searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const citySearched = cityValue.value.trim();
    if(citySearched) {
        requestCity(citySearched)
            .then(data => {
                requestForecast(citySearched).then(forecastData => {
                    updateWeatherApp(data, forecastData);
                });
            })
            .catch(err => console.log(err));
    }
    searchForm.reset();
});
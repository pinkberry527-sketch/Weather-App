const inputCity=document.querySelector('.input_city');
const searchBtn =document.querySelector('.search_btn')
const API_KEY='d9f74244d1c548bc1dd20526d63a55a3'
const notFoundsection=document.querySelector('.not_found_message')
const searchSection=document.querySelector('.search_city')
const weatherSection=document.querySelector('.weather_info')
const cityName= document.querySelector('.city_name')
const tempText=document.querySelector('.temprature_text')
const weatherDescription=document.querySelector('.weather_description_text')
const humidityText=document.querySelector('.humidity_text_value')
const windText=document.querySelector('.wind_text_value')
const currentDate=document.querySelector('.current_date')
const weatherIcon=document.querySelector('.weather_icon') 
const forecastContainer=document.querySelector('.forecast_item_container')



searchBtn.addEventListener('click',()=>{
    if (inputCity.value.trim()!=''){
       updateWeatherinfo(inputCity.value)
        inputCity.value=''
        inputCity.blur()
    }
  
})
inputCity.addEventListener('keypress',(event)=>{
    if(event.key==='Enter' && inputCity.value.trim()!=''){
       updateWeatherinfo(inputCity.value)
        inputCity.value=''
        inputCity.blur()
    }
})
async function getfetchdata(endpoint, city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(apiurl);
    if (!response.ok) {
        throw new Error("City not found");
    }
    return response.json();
}

async function updateWeatherinfo(cityInput) {
  let weatherdata;
  try {
    weatherdata=await getfetchdata('weather',cityInput)
  } catch(error) {
    showdisplaysection(notFoundsection)
    return
  }

  if(weatherdata.cod!=200){
    showdisplaysection(notFoundsection)
    return
  }
  console.log(weatherdata)
  showdisplaysection(weatherSection)

  const{
    name:city,
    main:{temp,humidity},
    weather:[{id,main}],  
    wind:{speed}
  }=weatherdata

  cityName.textContent=city
  tempText.textContent=`${Math.round(temp)}°C`
  weatherDescription.textContent=main
  humidityText.textContent=`${humidity}%`
  windText.textContent=`${speed} M/s`
  weatherIcon.src=`/images/weather/${getWeatherIcon(id)}`
  currentDate.textContent=getcurrentdate()
  forecastContainer.innerHTML=''
  await updateweatherforecastingfo(cityInput)
}


async function updateweatherforecastingfo(cityInput){
  const forecastData=await getfetchdata('forecast',cityInput)
  console.log(forecastData)
  const timetaken='12:00:00'
  const todayDate=new Date().toISOString().split('T')[0]
   forecastData.list.forEach(forecastweather=>{
    if(forecastweather.dt_txt.includes(timetaken) &&
  !forecastweather.dt_txt.includes(todayDate)){
      updateForecastCard(forecastweather)
    }
   })
}

function updateForecastCard(forecastweather){
const {
  dt_txt,
  main:{temp},
  weather:[{id}]
}=forecastweather
const dateTaken=new Date(dt_txt)
const forecastDate=dateTaken.toLocaleDateString('en-US',{
  weekday:'short',
  day:'numeric',
  month:'short'
})

const forecastItems=
`<div class="forecast_item">
            <h3 class="forecast_date regular_text">${forecastDate}</h3>
            <img
              class="forecast_icon"
              src="/images/weather/${getWeatherIcon(id)}"
              alt=""
            />
            <h3 class="forecast_temp">${Math.round(temp)}°C</h3>
          </div>
`
forecastContainer.insertAdjacentHTML('beforeend',forecastItems)
}
function getWeatherIcon(id){
  if(id>=200 && id<300){
    return 'thunderstorm.svg'
  }
  else if(id>=300 && id<400){
    return 'drizzle.svg'
  }
  else if(id>=400 && id<500){
    return 'rain.svg'
  }
  else if(id>=500 && id<600){
    return 'rain.svg'
  }
  else if(id>=600 && id<700){
    return 'snow.svg'
  }
  else if(id>=700 && id<800){
    return 'fog.svg'
  }
  else if(id>=800 && id<900){
    return 'clear.svg'
  }
  else{
    return 'clouds.svg'
  }
}
function getcurrentdate(){
  const now=new Date()
  const options={
    weekday:'short',
    day:'numeric',
    month:'short'
  }
  return now.toLocaleDateString('en-US',options)
}

function showdisplaysection(section){
  [searchSection,notFoundsection,weatherSection].forEach(section=>section.style.display='none')
  section.style.display='flex'
}

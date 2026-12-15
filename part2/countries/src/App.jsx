import { useState, useEffect} from 'react'
import countryService from '/services/countries'
import weatherService from '/services/weather'
// import Notification from '/components/Notification'

const Persons = ({props, countryToShow, setCountryToShow}) => {

  const [weather, setWeather] = useState(null)
  // const [icon, setIcon] = useState(null)

  const country = props.length == 1 ? props[0] : countryToShow 

  useEffect(() => {
    if (country) {
      weatherService
        .getAll(country.latlng[0], country.latlng[1])
        .then(response => {
          console.log("response", response.data)
          setWeather(response.data)
        })
    }
  }, [country])

  if (props.length == 1 || countryToShow) {
    if(weather) {
      console.log(weather.weather[0].icon)
          return (
            <>
              <h1>{country.name.common}</h1>
              <div>Capital {country.capital}</div>
              <div>Area {country.area}</div>
              <h2>Languages</h2>
              <ul>
                {Object.values(country.languages || {}).map((language) => (<li key={language}>{language}</li>))}
              </ul>
              <img 
                src={country.flags.png} 
                alt={`Flag of ${country.name.common}`} 
              />
              <h2>Weather in {country.name.common}</h2>
              <div>Temperature {(weather.main.temp - 273.15).toFixed(2)} Celsius</div>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="Weather icon"
              />
              <div>Wind {weather.wind.speed} m/s</div>
            </>
        )
      }
} else if (props.length < 10) {
    return props.map(country => <div key={country.name.common}>{country.name.common} <button onClick={() => setCountryToShow(country)}>Show</button></div>)
} else {
    return <div>Too many matches, specify another fillter</div>
  }
}

const Filter = ({setNewFilterName, filterName, setCountryToShow}) => {
  const handleFilterChange = (event) => {
    setCountryToShow(null)
    setNewFilterName(event.target.value.toLowerCase())
  }
  return (
    <div>
      find countries <input value={filterName} onChange={handleFilterChange}/>
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [filterName, setNewFilterName] = useState('')
  const [countryToShow, setCountryToShow] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then(response => {setCountries(response.data)})
  }, [])

  const countriesToShow = countries.filter(country => (country.name.common).toLowerCase().includes(filterName))
  return (
    <div>
      <Filter filterName={filterName} setNewFilterName={setNewFilterName} setCountryToShow={setCountryToShow}/>
      <Persons props={countriesToShow} countryToShow={countryToShow} setCountryToShow={setCountryToShow}/>
    </div>
  )
}

export default App
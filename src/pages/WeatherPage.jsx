import React from 'react'
import WeatherCard from '../cpmponents/WeatherCard'
import Footer from '../cpmponents/Footer'

const WeatherPage = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-300 '>
      <div className="flex-1"><WeatherCard/></div>
      <Footer/>
    </div>
  )
}

export default WeatherPage

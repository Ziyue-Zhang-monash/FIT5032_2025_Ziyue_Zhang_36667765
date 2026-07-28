<script setup>
import axios from 'axios'
import { computed, onMounted, ref } from 'vue'

const apiKey = '7e7e87b52ba1a698c0596165189fdc78'
const city = ref('')
const weatherData = ref(null)
const errorMessage = ref('')

const temperature = computed(() =>
  weatherData.value ? Math.floor(weatherData.value.main.temp - 273) : null
)

const iconUrl = computed(() =>
  weatherData.value
    ? `https://openweathermap.org/img/wn/${weatherData.value.weather[0].icon}@2x.png`
    : null
)

const fetchWeatherData = async (url, params = {}) => {
  try {
    errorMessage.value = ''
    const response = await axios.get(url, { params })
    weatherData.value = response.data
  } catch (error) {
    weatherData.value = null
    errorMessage.value = error.response?.data?.message || 'Weather information could not be found.'
  }
}

const searchByCity = async () => {
  if (!city.value.trim()) {
    errorMessage.value = 'Please enter a city name.'
    return
  }

  await fetchWeatherData('https://api.openweathermap.org/data/2.5/weather', {
    q: city.value.trim(),
    appid: apiKey
  })
}

const fetchCurrentLocationWeather = () => {
  if (!navigator.geolocation) {
    errorMessage.value = 'Geolocation is not supported by this browser.'
    return
  }

  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      await fetchWeatherData('https://api.openweathermap.org/data/2.5/weather', {
        lat: coords.latitude,
        lon: coords.longitude,
        appid: apiKey
      })
    },
    () => {
      errorMessage.value = 'Location access was not granted. Search for a city instead.'
    }
  )
}

onMounted(fetchCurrentLocationWeather)
</script>

<template>
  <div class="container weather-page">
    <div class="header">
      <h1>WEATHER APP</h1>

      <div class="search-bar">
        <input
          v-model="city"
          type="text"
          placeholder="Enter city name"
          class="search-input"
          @keyup.enter="searchByCity"
        />
        <button type="button" class="search-button" @click="searchByCity">Search</button>
      </div>

      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <main v-if="weatherData" class="weather-result">
        <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        <div class="weather-summary">
          <img :src="iconUrl" alt="Weather Icon" />
          <p>{{ temperature }}°C</p>
        </div>
        <span>{{ weatherData.weather[0].description }}</span>
      </main>

      <p v-else>Please implement &quot;Search Weather by City.&quot;</p>
    </div>
  </div>
</template>

<style scoped>
.weather-page {
  padding: 24px 16px 48px;
}

.header {
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.search-bar {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 24px auto;
}

.search-input {
  width: min(100%, 420px);
  padding: 10px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
}

.search-button {
  padding: 10px 18px;
  color: #fff;
  background: #0d6efd;
  border: 0;
  border-radius: 4px;
  cursor: pointer;
}

.weather-result {
  margin-top: 32px;
}

.weather-summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.weather-summary p {
  margin: 0;
  font-size: 2rem;
}

.error-message {
  color: #dc3545;
}
</style>

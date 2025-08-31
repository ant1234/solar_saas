import { createApp } from 'vue';
import App from './App.vue';

function loadGoogleMapsApi() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&libraries=geometry,places`;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Load Google Maps API first, then mount Vue
loadGoogleMapsApi()
  .then(() => {
    console.log('Google Maps API loaded');
    createApp(App).mount('#app');
  })
  .catch(err => {
    console.error('Failed to load Google Maps API', err);
  });

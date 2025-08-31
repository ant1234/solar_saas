<template>
    <div id="map" ref="map" class="map-container"></div>
  </template>
  
  <script>
  import { onMounted, ref } from 'vue';

  onMounted(async () => {
    try {
        await loadGoogleMaps('YOUR_API_KEY');
        map.value = new google.maps.Map(document.getElementById('map'), {
        center: { lat: -36.8485, lng: 174.7633 },
        zoom: 13,
        });
    } catch (err) {
        console.error('Google Maps failed to load', err);
    }
    });

  function loadGoogleMaps(apiKey) {
    return new Promise((resolve, reject) => {
        if (window.google) resolve(window.google);

        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry`;
        script.async = true;
        script.onload = () => resolve(window.google);
        script.onerror = reject;
        document.head.appendChild(script);
    });
    }

  
  export default {
    name: 'MapView',
    setup() {
      const map = ref(null);
  
      onMounted(() => {
        if (!window.google) {
          console.error('Google Maps script not loaded');
          return;
        }
  
        map.value = new google.maps.Map(document.getElementById('map'), {
          center: { lat: -36.8485, lng: 174.7633 }, // Auckland default
          zoom: 13,
        });
      });
  
      return { map };
    },
  };
  </script>
  
  <style>
  .map-container {
    width: 100%;
    height: 100vh;
  }
  </style>
  
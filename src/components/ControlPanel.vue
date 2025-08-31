<template>
    <div class="control-panel">
      <label for="address">Search address:</label>
      <input
        id="address"
        type="text"
        v-model="address"
        placeholder="Enter an address"
        @keyup.enter="searchAddress"
      />
      <button @click="searchAddress">Search</button>
  
      <div v-if="coordinates">
        <p><b>Latitude:</b> {{ coordinates.lat }}</p>
        <p><b>Longitude:</b> {{ coordinates.lng }}</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        address: '',
        coordinates: null, // { lat, lng }
        googleMapsApiKey: 'YOUR_API_KEY' // can be imported from env
      };
    },
    methods: {
      async searchAddress() {
        if (!this.address) return;
  
        const encoded = encodeURIComponent(this.address);
        const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encoded}&key=${this.googleMapsApiKey}`;
  
        try {
          const res = await fetch(url);
          const data = await res.json();
          if (data.status === 'OK') {
            const location = data.results[0].geometry.location;
            this.coordinates = {
              lat: location.lat,
              lng: location.lng
            };
            this.$emit('coordinates-updated', this.coordinates); // notify parent
          } else {
            alert('Address not found: ' + data.status);
          }
        } catch (err) {
          console.error(err);
          alert('Failed to fetch coordinates.');
        }
      }
    }
  };
  </script>
  
  <style scoped>
  .control-panel {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  input {
    padding: 0.5rem;
    border-radius: 4px;
    border: 1px solid #ccc;
  }
  button {
    padding: 0.5rem;
    border-radius: 4px;
    cursor: pointer;
  }
  </style>
  
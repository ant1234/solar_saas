<template>
  <div class="app">
    <div id="map" class="map"></div>
    <ControlPanel @coordinates-updated="onCoordinatesUpdated" />
  </div>
</template>

<script>
import ControlPanel from './components/ControlPanel.vue';


export default {
  components: { ControlPanel },
  data() {
    return {
      map: null
    };
  },
  methods: {
    onCoordinatesUpdated(coords) {
      console.log('Coordinates received:', coords);
      if (this.map) {
        this.map.setCenter(coords);
        new google.maps.Marker({ position: coords, map: this.map });
      }
    }
  },
  mounted() {
    this.map = new google.maps.Map(document.getElementById('map'), {
      center: { lat: -34.397, lng: 150.644 },
      zoom: 16
    });
  }
};
</script>

<style>
.app {
  display: flex;
  height: 100vh;
  width: 100vw;
}
.map {
  flex: 1;
}
</style>

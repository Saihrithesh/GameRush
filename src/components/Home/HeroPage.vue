<template>
  <HeaderSection />
  <div class="flex bg">
    <h1>Welcome to <span>GameRush</span></h1>
    <p>Discover and play the most immersive gaming experiences</p>
  </div>

  <div>
    <h1 class="feature">Featured Games</h1>
    <div>
      <ul class="cards">
        <router-link
          :to="`/game/${game.id}`"
          v-for="game in games"
          :key="game.id"
          class="card link"
        >
          <img :src="game.src" alt="img" class="img" />
          <h2>{{ game.name }}</h2>
          <p>{{ game.genre }}</p>
          <img src="https://cdn-icons-png.flaticon.com/128/1077/1077035.png" />
        </router-link>
      </ul>
    </div>
  </div>

  <FooterSection />
</template>

<script setup>
import games from '../../lib/data.jsx'
import HeaderSection from './HeaderSection.vue'
import FooterSection from './FooterSection.vue'
</script>

<style scoped>
.flex {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  font-size: 32px;
  height: 90vh;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gaming-background-weX1owLfXfsX3cX5Zva6oiQ8oT0IVA.jpg');
  background-size: cover;
}
div {
  background-color: black;
  color: white;
  padding: 10px;
}
.feature {
  margin-left: 90px;
}
span {
  color: cyan;
}
.card {
  display: flex;
  flex-direction: column;
  margin-left: 25px;
  transition: transform 0.3s;
}
.card:hover {
  transform: scale(1.15);
}
li {
  list-style-type: none;
}
.img {
  height: 200px;
  width: 200px;
  border-radius: 10px;
}
.cards {
  display: flex;
  flex-direction: row;
  overflow-x: scroll;
  scrollbar-width: thin;
}
.link {
  text-decoration: none;
  color: white;
}
</style>

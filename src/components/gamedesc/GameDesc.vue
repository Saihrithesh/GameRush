<template>
  <HeaderSection />
  <div class="flex">
    <img :src="game.src" />
    <div v-if="game" class="body">
      <h1>{{ game.name }}</h1>

      <div>
        <h2>Genre</h2>
        <p>{{ game.genre }}</p>

        <h2>Rating</h2>
        <p>{{ game.rating }}</p>

        <h2>Developer</h2>
        <p>{{ game.developer }}</p>

        <h2>Release Date</h2>
        <p>{{ game.releaseDate }}</p>

        <h2>Description</h2>
        <p>{{ game.description }}</p>

        <h2>Storyline</h2>
        <p>{{ game.storyline }}</p>
        <h2>Platforms</h2>
        <ul class="platform">
          <li v-for="(platform, index) in game.platforms" :key="index">{{ platform }}</li>
        </ul>
        <div>
          <button class="buttons" @click="handlecart(game)">Add to Cart</button>
          <button class="buttons" @click="handlewishlist(game)">Add to wishlist</button>
          <router-link to="/"><button class="buttons">Back</button></router-link>
          <p v-if="isclicked" class="clicksuccess">Added to Wishlist!!</p>
          <p v-if="iscarted" class="clicksuccess">Added to Cart!!</p>
        </div>
      </div>
    </div>

    <div v-else>
      <p>Game not found.</p>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { store } from '../Store/pinia'
import { ref } from 'vue'
import HeaderSection from '../Home/HeaderSection.vue'
import games from '@/lib/data.jsx'
const descstore = store()
const route = useRoute()
const gameId = route.params.id
const isclicked = ref(false)
const iscarted = ref(false)
const game = games.find((game) => game.id === gameId)

function handlecart(game) {
  descstore.addtocart(game)
  iscarted.value = true
}
function handlewishlist(game) {
  descstore.addtowishlist(game)
  isclicked.value = true
}
</script>

<style scoped>
h1 {
  color: blueviolet;
}
.platform {
  display: flex;
  justify-content: center;
  align-items: center;
}
h2 {
  color: gray;
}
p {
  color: white;
}
div {
  background-color: black;
  padding: 20px;
}
li {
  color: white;
  list-style-type: none;
  border-style: solid;
  border-width: 1px;
  padding: 5px;
  border-color: white;
}
ul {
  display: flex;
  gap: 20px;
}
.body {
  padding: 10px;
  text-align: center;
  border-style: solid;
  border-width: 1px;
  border-color: gray;
  margin-left: 15px;
  margin-top: 50px;
}
.flex {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0px;
}
img {
  height: 100vh;
  width: 80vw;
}
.buttons {
  border-style: solid;
  border-width: 1px;
  border-color: aqua;
  color: aqua;
  background-color: transparent;
  margin: 7px;
  height: 35px;
  width: 130px;
  border-radius: 5px;
  font-weight: bold;
}
.buttons:hover {
  background-color: white;
}
.clicksuccess {
  color: lightgreen;
}
</style>

<template>
  <HeaderSection />
  <div class="main">
    <div class="div">
      <router-link to="/" class="flex">
        <button class="round">
          <img src="https://cdn-icons-png.flaticon.com/128/3524/3524290.png" />
        </button>
        <h1 class="link">GameRush</h1>
      </router-link>
      <router-link to="/"
        ><button class="button">
          <img src="https://cdn-icons-png.flaticon.com/128/507/507257.png" class="icon" />Back to
          home
        </button></router-link
      >
    </div>
    <div>
      <h1 class="wish">My Wishlist</h1>
    </div>
    <div v-if="wishlist.length > 0" class="list">
      <div v-for="item in wishlist" :key="item">
        <div class="style">
          <img :src="item.src" class="wishimg" />
          <h2 class="p">{{ item.name }}</h2>
          <p class="p">{{ item.genre }}</p>
          <div class="btndiv">
            <button class="wishbtn p" @click="handledelete(game)">Delete</button>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="align">
      <img src="https://cdn-icons-png.flaticon.com/128/9560/9560668.png" />
      <h1>Your Wishlist is empty!!</h1>
      <p>Add games by clicking the add to wishlist button</p>
      <router-link to="/"><button class="button">Explore Games</button></router-link>
    </div>
  </div>
  <FooterSection />
</template>
<script setup>
import HeaderSection from '../Home/HeaderSection.vue'
import FooterSection from '../Home/FooterSection.vue'
import { store } from '../Store/pinia'
import { useRoute } from 'vue-router'
import games from '@/lib/data'
const wishstore = store()
const route = useRoute()
const gameId = route.params.id
const game = games.find((game) => game.id === gameId)
const wishlist = wishstore.wishlist
function handledelete(game) {
  wishstore.removegame(game)
}
</script>
<style scoped>
.div {
  color: white;
  display: flex;
  justify-content: space-between;
  margin-right: 100px;
  margin-left: 80px;
}
.style {
  color: white;
  display: flex;
  flex-direction: column;
  height: 400px;
  width: 350px;
  background-color: transparent;
  border-style: solid;
  border-color: gray;
  border-width: 2px;
}
.p {
  margin-top: 5px;
  margin-left: 15px;
  padding: 5px;
}
.wishimg {
  height: 50%;
  width: 100%;
}
.btndiv {
  display: flex;
}
.wishbtn {
  height: 40px;
  width: 100px;
}
.wish {
  color: white;
  margin-top: 25px;
  text-align: left;
  margin-left: 80px;
}
.flex {
  display: flex;
  justify-content: flex-start;
}
button {
  height: 70px;
  width: 100px;
  margin: 5px;
}
img {
  height: 50px;
  width: 50px;
}
.link {
  text-decoration: none;
  color: white;
}
.margin {
  margin-right: 40px;
}
.align {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 70px;
}
.main {
  background-color: black;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gaming-background-weX1owLfXfsX3cX5Zva6oiQ8oT0IVA.jpg');
  background-size: cover;
  height: 100vh;
  color: white;
}
.gap {
  height: 35px;
  width: 35px;
  margin-left: 13px;
}
.button {
  background-color: lightcyan;
  color: black;
  height: 50px;
  width: 120px;
  border-radius: 4px;
  font-weight: bold;
  margin-top: 10px;
}
.icon {
  height: 13px;
  width: 13px;
  margin-right: 5px;
  margin-top: -5px;
}
.list {
  display: flex;
  gap: 20px;
  margin-left: 80px;
}
</style>

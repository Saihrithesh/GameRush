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
      <h1 class="wish">My Games</h1>
    </div>
    <div v-if="cartlist.length > 0" class="list">
      <div v-for="item in cartlist" :key="item" class="divs">
        <div class="style">
          <img :src="item.src" class="wishimg" />
          <div class="cartdetails">
            <h2 class="p">{{ item.name }}</h2>
            <p class="p">{{ item.genre }}</p>
            <p class="p">{{ item.rating }}</p>
            <div class="btndiv">
              <button class="deletebtn">Play Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="align">
      <h1>My Games is empty!!</h1>
      <router-link to="/"><button class="button">Get Games</button></router-link>
    </div>
  </div>
  <FooterSection/>
</template>
<script setup>
import HeaderSection from '../Home/HeaderSection.vue'
import { store } from '../Store/pinia'
import FooterSection from '../Home/FooterSection.vue'
const wishstore = store()
const cartlist = wishstore.cart
</script>
<style scoped>
.main {
  background-color: black;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gaming-background-weX1owLfXfsX3cX5Zva6oiQ8oT0IVA.jpg');
  background-size: cover;
  min-height: 100vh;
  color: white;
  padding-bottom: 40px;
}
.p {
  text-align: center;
}
.div {
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 80px;
}

.wish {
  color: white;
  margin: 25px 0 20px 80px;
  text-align: left;
}

.list {
  display: grid;
  grid-template-columns: 1fr 300px;
  align-items: start;
  gap: 60px;
  margin: 0 80px;
}

.divs {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.style {
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 420px;
  width: 300px;
  background-color: transparent;
  border: 2px solid gray;
  border-radius: 8px;
}
.wishimg {
  height: 200px;
  width: 100%;
  border-radius: 5px;
  object-fit: cover;
}

.cartdetails {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 15px;
}

.qty {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.qtybtn {
  height: 35px;
  width: 35px;
  border-radius: 50%;
  border: none;
  background-color: lightcyan;
  color: black;
  font-weight: bold;
  cursor: pointer;
}

.btndiv {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: auto;
}

.deletebtn {
  height: 40px;
  width: 150px;
  border: none;
  background-color: blueviolet;
  color: white;
  cursor: pointer;
  border-radius: 5px;
  margin-bottom: 20px;
  margin-left: 10px;
}

.deleteicon {
  height: 25px;
  width: 25px;
}

/* Buttons */
.wishbtn,
.button {
  height: 45px;
  width: 100%;
  font-weight: bold;
  padding: 5px;
  background-color: lightcyan;
  color: black;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
}

.flex {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.link {
  text-decoration: none;
  color: white;
}

img {
  height: 50px;
  width: 50px;
}

.align {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 70px;
  color: white;
}
</style>

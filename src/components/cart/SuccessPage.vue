<template>
  <HeaderSection />
  <div class="forms">
    <div class="successflex">
      <img src="https://cdn-icons-png.flaticon.com/128/5610/5610944.png" />
      <h1>Purchased Successfully</h1>
      <p>Navigate to mygames to enjoy the game</p>
      <div>
        <router-link to="/"><button class="successbtn">Back to home</button></router-link>
        <router-link to="/mygames"><button class="successbtn">My Games</button></router-link>
      </div>
    </div>
  </div>
  <FooterSection />
</template>
<script setup>
import HeaderSection from '../Home/HeaderSection.vue'
import FooterSection from '../Home/FooterSection.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const total = route.query.total
console.log(total)
</script>
<style scoped>
.forms {
  background-color: black;
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gaming-background-weX1owLfXfsX3cX5Zva6oiQ8oT0IVA.jpg');
  background-size: cover;
  height: 100vh;
  color: white;
  padding: 20px;
}
.successbtn {
  background-color: lightcyan;
  color: black;
  height: 50px;
  width: 120px;
  border-radius: 4px;
  font-weight: bold;
  margin: 15px;
}
.successflex {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 150px;
  margin-left: 550px;
  background-color: transparent;
  border-style: solid;
  border-width: 2px;
  border-color: gray;
  border-radius: 5px;
  height: 350px;
  width: 350px;
  padding: 10px;
  text-align: center;
}
img {
  height: 100px;
  width: 100px;
  margin-left: 120px;
}
p {
  margin-top: 0px;
}
</style>

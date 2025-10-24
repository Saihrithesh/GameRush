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
      <h1 class="wish">My Cart</h1>
    </div>
    <div v-if="cartlist.length > 0" class="list">
      <div v-for="item in cartlist" :key="item.id" class="divs">
        <div class="style">
          <img :src="item.src" class="wishimg" />
          <div class="cartdetails">
            <h2 class="p">{{ item.name }}</h2>
            <p class="p">{{ item.genre }}</p>
            <div class="qty">
              <button @click="handleminus" class="qtybtn">-</button>
              <h3>{{ qty }}</h3>
              <button @click="handleadd" class="qtybtn">+</button>
            </div>
          </div>

          <div class="btndiv">
            <button class="deletebtn" @click="handledelete(game)">
              <img
                src="https://cdn-icons-png.flaticon.com/128/6861/6861362.png"
                class="deleteicon"
              />
            </button>
          </div>
        </div>
      </div>
      <div class="summary">
        <h1>Order Summary</h1>
        <h2>
          Subtotal <span>${{ price }}.00</span>
        </h2>
        <h2>Shipping <span>free</span></h2>
        <h2>Tax <span>$5.00</span></h2>
        <br />
        <h1>
          Total <span>${{ total }}.00</span>
        </h1>
        <div class="divs">
          <router-link to="/cart/shipping"
            ><button class="wishbtn p">Proceed to Checkout</button></router-link
          >
          <router-link to="/"><button class="button">Continue Shopping</button></router-link>
        </div>
      </div>
    </div>
    <div v-else class="align">
      <h1>Your Cart is empty!!</h1>
      <router-link to="/"><button class="button">Continue Shopping</button></router-link>
    </div>
  </div>
  <FooterSection/>
</template>
<script setup>
import HeaderSection from '../Home/HeaderSection.vue'
import FooterSection from '../Home/FooterSection.vue'
import { ref } from 'vue'
import { store } from '../Store/pinia'
const wishstore = store()
const qty = ref(1)

const cartlist = wishstore.cart
const price = ref(39.0 * cartlist.length)
const total = ref(price.value + 5)
function handledelete(game) {
  wishstore.removecartgame(game)
  price.value -= 39
  total.value -= 44
}
function handleadd() {
  qty.value += 1
  price.value += 39
  total.value += 44
}
function handleminus() {
  qty.value -= 1
  price.value -= 39
  total.value -= 44
}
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
  align-items: center;
  height: 180px;
  width: 100%;
  background-color: transparent;
  border: 2px solid gray;
  border-radius: 8px;
  padding: 10px;
}

.wishimg {
  height: 100%;
  width: 150px;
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
  width: 40px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.deleteicon {
  height: 25px;
  width: 25px;
}

.summary {
  width: 300px;
  padding: 20px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 2px solid gray;
  border-radius: 8px;
  position: sticky;
  top: 100px;
  align-self: start;
}

.summary h1 {
  margin-bottom: 15px;
}

.summary h2 {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
}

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

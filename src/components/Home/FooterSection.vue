<template>
  <div class="bg">
    <div class="nav">
      <img class="buttons" src="https://cdn-icons-png.flaticon.com/128/3524/3524290.png" />

      <h1 class="margin">GameRush</h1>
      <p>
        Your ultimate destination for immersive <br />gamingexperiences and cutting edge
        entertainment
      </p>
    </div>

    <div class="links">
      <h1>Quick Links</h1>
      <router-link to="/" class="link">Home</router-link>
      <router-link to="/cart" class="link">Cart</router-link>
      <router-link to="/wishlist" class="link">Wishlist</router-link>
    </div>
    <div>
      <h1>Why GameRush?</h1>
      <p>Curated selection of premium games</p>
      <p>Connect with gaming community</p>
      <p>Next-gen gaming experience</p>
    </div>
    <div>
      <h1>Contact</h1>
      <p>support@gamerush.com</p>
      <p>Available 24/7 for support</p>
    </div>
  </div>
  <div class="footerbg">
    <div>
      <p>©2025 GameRush.All rights reserved.</p>
    </div>
    <div class="footer">
      <p>Privacy Policy</p>
      <p>Terms of Service</p>
      <p>Cookie policy</p>
    </div>
  </div>
</template>
<script setup></script>
<style scoped>
.nav {
  display: flex;
  flex-direction: column;
}
.buttons {
  height: 50px;
  width: 50px;
  background-color: white;
  padding: 10px;
  border-radius: 80%;
}
.bg {
  background-color: black;
  color: white;
  display: flex;
  justify-content: space-around;
  padding: 50px;
  border-width: 1px;
  border-color: gray;
  border-style: solid;
}
.footerbg {
  background-color: black;
  color: white;
  display: flex;
  justify-content: space-between;
  padding: 40px;
}
.footer {
  display: flex;
  justify-content: space-around;
  gap: 15px;
}
.links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.link {
  text-decoration: none;
  color: white;
}
</style>

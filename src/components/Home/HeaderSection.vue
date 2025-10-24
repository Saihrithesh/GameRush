<template>
  <div class="header">
    <router-link to="/" class="nav">
      <button class="round">
        <img class="buttons margin" src="https://cdn-icons-png.flaticon.com/128/3524/3524290.png" />
      </button>
      <h1 class="link">GameRush</h1>
    </router-link>
    <div class="nav">
      <router-link to="/" class="margin link">Home</router-link>
      <router-link to="/wishlist" class="margin link">Wishlist</router-link>
      <router-link to="/mygames" class="margin link">My Games</router-link>
    </div>
    <div class="nav">
      <router-link to="/cart" class="margin cart">
        <img class="buttons" src="https://cdn-icons-png.flaticon.com/128/3514/3514491.png" />
      </router-link>
      <router-link to="/auth/signup"
        ><button class="rounded size button">Signup</button></router-link
      >
      <router-link to="/auth/signin"
        ><button class="rounded size button">Signin</button></router-link
      >
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.header {
  background-color: black;
  display: flex;
  color: white;
  justify-content: space-around;
  align-items: center;
  height: 10vh;
  padding: 10px;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
}
.button {
  background-color: lightcyan;
  color: black;
  height: 50px;
  width: 120px;
  border-radius: 4px;
  font-weight: bold;
}
.cart {
  background-color: white;
  height: 50px;
  width: 50px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
}

.nav {
  display: flex;
  justify-content: space-between;
}
.buttons {
  height: 30px;
  width: 30px;
}
.size {
  height: 50px;
  width: 80px;
  margin-top: 10px;
}
.margin {
  margin: 10px;
  font-weight: bold;
  font-size: 17px;

}
.margin:hover {
  color: blueviolet;
}
.round {
  border-radius: 100%;
  height: 60px;
  width: 70px;
  margin-top: 10px;
  margin-right: 5px;
  background-color: lightcyan;
}
.rounded {
  border-radius: 10%;
}
.link {
  text-decoration: none;
  color: white;
}
</style>

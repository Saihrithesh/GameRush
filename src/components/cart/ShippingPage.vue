<template>
  <HeaderSection />
  <div class="forms">
    <div class="ship">
      <h1>Shipping Information</h1>
      <div class="col">
        <label for="email">Email</label>
        <input type="email" placeholder="Enter your Email" class="singleinput" required />
      </div>
      <div class="row">
        <div class="col">
          <label for="FirstName">First Name</label>
          <input type="text" placeholder="firstname" class="doubleinput" required />
        </div>
        <div class="col">
          <label for="FirstName">Last Name</label>
          <input type="text" placeholder="lastname" class="doubleinput" />
        </div>
      </div>
      <div class="col">
        <label for="address">Address</label>
        <input type="text" placeholder="address" class="singleinput" required />
      </div>
      <div class="row">
        <div class="col">
          <label for="city">City</label>
          <input type="text" placeholder="city" required class="doubleinput" />
        </div>
        <div class="col">
          <label for="state">State</label>
          <input type="text" placeholder="state" required class="doubleinput" />
        </div>
      </div>
    </div>
    <div class="shipbtns">
      <router-link to="/cart"><button class="shipbtn">Back</button></router-link>
      <router-link to="/cart/payment"><button class="shipbtn">Continue</button></router-link>
    </div>
  </div>
  <FooterSection />
</template>
<script setup>
import HeaderSection from '../Home/HeaderSection.vue'
import FooterSection from '../Home/FooterSection.vue'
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
.ship {
  background-color: transparent;
  border-width: 2px;
  border-style: solid;
  border-color: gray;
  margin-left: 450px;
  margin-top: 120px;
  height: 370px;
  width: 500px;
  padding: 10px;
}
label {
  color: white;
}
.col {
  display: flex;
  flex-direction: column;
  padding: 5px;
}
.doubleinput {
  height: 30px;
  width: 220px;
}
.row {
  display: flex;
  gap: 10px;
  padding: 5px;
}
input {
  background-color: black;
  color: gray;
  border: 5px;
  border-width: 1px;
  border-style: solid;
  border-color: gray;
  border-radius: 5px;
}
.singleinput {
  height: 30px;
  width: 470px;
}
.shipbtns {
  margin-top: 20px;
  width: 500px;
  display: flex;
  justify-content: space-between;
  margin-left: 460px;
}
.shipbtn {
  background-color: lightcyan;
  color: black;
  height: 50px;
  width: 120px;
  border-radius: 4px;
  font-weight: bold;
}
</style>

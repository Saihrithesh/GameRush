<template>
  <div>
    <router-link to="/"
      ><button class="button">
        <img src="https://cdn-icons-png.flaticon.com/128/507/507257.png" class="icon" /> Back to
        home
      </button></router-link
    >
    <form class="form">
      <h1>Create Account</h1>
      <p>Join GameRush and start playing</p>
      <label for="username" class="text">Username</label><br />
      <input type="text" placeholder="Username" required /><br /><br />
      <label for="email" class="text">Email</label><br />
      <input type="email" placeholder="Enter your email" name="email" required /><br /><br />
      <label for="password" class="text">Password</label><br />
      <input
        type="password"
        placeholder="Enter your password"
        name="password"
        required
      /><br /><br />
      <label for="password" class="text">Confirm Password</label><br />
      <input type="password" placeholder="Enter your password" name="password" /><br /><br />
      <button>Create Account</button>
      <p>
        Already have an account?
        <span><router-link to="/auth/signin" class="span">Signin</router-link></span>
      </p>
    </form>
  </div>
</template>
<script setup></script>
<style scoped>
.form {
  background-color: black;
  color: white;
  height: 450px;
  width: 450px;
  gap: 20px;
}
div {
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
    url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/gaming-background-weX1owLfXfsX3cX5Zva6oiQ8oT0IVA.jpg');
  background-size: cover;
  height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  flex-direction: column;
}
.text {
  text-align: left;
}
.span {
  text-decoration: none;
  color: blueviolet;
}
.button {
  background-color: lightcyan;
  color: black;
  height: 50px;
  width: 150px;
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
</style>

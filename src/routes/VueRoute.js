import HeroPage from '@/components/Home/HeroPage.vue'
import WishList from '@/components/Wishlist/WishList.vue'
import MyGames from '@/components/MyGames/MyGames.vue'
import { createWebHistory, createRouter } from 'vue-router'
import gamedesc from '@/components/gamedesc/GameDesc.vue'
import CartPage from '@/components/cart/CartPage.vue'
import SignIn from '@/components/Auth/SignIn.vue'
import SignUp from '@/components/Auth/SignUp.vue'
import ShippingPage from '@/components/cart/ShippingPage.vue'
import PaymentInfo from '@/components/cart/PaymentInfo.vue'
import SuccessPage from '@/components/cart/SuccessPage.vue'
const routes = [
  { path: '/', component: HeroPage },
  { path: '/wishlist', component: WishList },
  { path: '/mygames', component: MyGames },
  { path: '/game/:id', component: gamedesc, props: true },
  { path: '/cart', component: CartPage },
  { path: '/auth/signin', component: SignIn },
  { path: '/auth/signup', component: SignUp },
  { path: '/cart/shipping', component: ShippingPage },
  { path: '/cart/payment', component: PaymentInfo },
  { path: '/cart/success', component: SuccessPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router

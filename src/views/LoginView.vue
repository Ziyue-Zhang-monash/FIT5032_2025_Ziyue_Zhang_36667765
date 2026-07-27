<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  isAuthenticated,
  login,
  validPassword,
  validUsername
} from '../stores/auth'

const router = useRouter()
const route = useRoute()
const username = ref('')
const password = ref('')
const errorMessage = ref('')

const handleLogin = () => {
  if (login(username.value, password.value)) {
    errorMessage.value = ''
    const redirectPath = typeof route.query.redirect === 'string' ? route.query.redirect : '/about'
    router.push(redirectPath)
  } else {
    isAuthenticated.value = false
    errorMessage.value = 'Invalid username or password.'
  }
}
</script>

<template>
  <section class="container py-5">
    <div class="col-md-6 offset-md-3">
      <h1 class="mb-4">Member Login</h1>
      <p>Log in to access the secure members area.</p>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="login-username" class="form-label">Username</label>
          <input id="login-username" v-model="username" class="form-control" type="text" required />
        </div>

        <div class="mb-3">
          <label for="login-password" class="form-label">Password</label>
          <input id="login-password" v-model="password" class="form-control" type="password" required />
        </div>

        <div v-if="errorMessage" class="text-danger mb-3">{{ errorMessage }}</div>
        <button type="submit" class="btn btn-primary">Log in</button>
      </form>

      <p class="text-muted mt-4 mb-0">
        Demo credentials: <strong>{{ validUsername }}</strong> / <strong>{{ validPassword }}</strong>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { getFirebaseAuth, isFirebaseInitialized } from '../firebase'
import { isAuthenticated } from '../stores/auth'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const router = useRouter()

const signin = async () => {
  errorMessage.value = ''
  const auth = getFirebaseAuth()

  if (!isFirebaseInitialized() || !auth) {
    errorMessage.value = 'Firebase has not been initialized.'
    return
  }

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    isAuthenticated.value = true
    console.log('Firebase Login Successful!')
    console.log(auth.currentUser)
    console.log('Signed-in email:', auth.currentUser?.email)
    router.push('/')
  } catch (error) {
    errorMessage.value = error.message
    console.log(error.code)
  }
}
</script>

<template>
  <section class="container py-5">
    <div class="col-md-6 offset-md-3">
      <h1>Sign in</h1>

      <form class="mt-4" @submit.prevent="signin">
        <div class="mb-3">
          <label for="firebase-signin-email" class="form-label">Email</label>
          <input
            id="firebase-signin-email"
            v-model="email"
            type="email"
            class="form-control"
            placeholder="Email"
            required
          />
        </div>

        <div class="mb-3">
          <label for="firebase-signin-password" class="form-label">Password</label>
          <input
            id="firebase-signin-password"
            v-model="password"
            type="password"
            class="form-control"
            placeholder="Password"
            required
          />
        </div>

        <button type="submit" class="btn btn-primary">Sign in via Firebase</button>
      </form>

      <p v-if="errorMessage" class="text-danger mt-3">{{ errorMessage }}</p>
    </div>
  </section>
</template>

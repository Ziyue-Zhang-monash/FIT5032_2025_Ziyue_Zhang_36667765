<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { getFirebaseAuth, isFirebaseInitialized } from '../firebase'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const successMessage = ref('')

const register = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  const auth = getFirebaseAuth()
  if (!isFirebaseInitialized() || !auth) {
    errorMessage.value = 'Firebase has not been initialized.'
    return
  }

  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    successMessage.value = 'Firebase registration successful.'
    setTimeout(() => router.push('/FireLogin'), 800)
  } catch (error) {
    errorMessage.value = error.message
  }
}
</script>

<template>
  <section class="container py-5">
    <div class="col-md-6 offset-md-3">
      <h1>Create an Account</h1>

      <form class="mt-4" @submit.prevent="register">
        <div class="mb-3">
          <label for="firebase-email" class="form-label">Email</label>
          <input
            id="firebase-email"
            v-model="email"
            type="email"
            class="form-control"
            placeholder="Email"
            required
          />
        </div>

        <div class="mb-3">
          <label for="firebase-password" class="form-label">Password</label>
          <input
            id="firebase-password"
            v-model="password"
            type="password"
            class="form-control"
            placeholder="Password"
            minlength="6"
            required
          />
        </div>

        <button type="submit" class="btn btn-primary">Save to Firebase</button>
      </form>

      <p v-if="successMessage" class="text-success mt-3">{{ successMessage }}</p>
      <p v-if="errorMessage" class="text-danger mt-3">{{ errorMessage }}</p>
    </div>
  </section>
</template>

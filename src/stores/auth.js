import { ref } from 'vue'

const isAuthenticated = ref(false)
const validUsername = 'admin'
const validPassword = 'library123'

const login = (username, password) => {
  if (username === validUsername && password === validPassword) {
    isAuthenticated.value = true
    return true
  }

  return false
}

const logout = () => {
  isAuthenticated.value = false
}

export { isAuthenticated, login, logout, validPassword, validUsername }

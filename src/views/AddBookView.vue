<script setup>
import { ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import BookList from '../components/BookList.vue'
import db from '../firebase/init'

const isbn = ref('')
const name = ref('')
const errorMessage = ref('')
const successMessage = ref('')
const refreshKey = ref(0)

const addBook = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  const isbnNumber = Number(isbn.value)
  if (!Number.isInteger(isbnNumber) || isbnNumber <= 0) {
    errorMessage.value = 'ISBN must be a valid number.'
    return
  }

  try {
    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber,
      name: name.value.trim()
    })
    isbn.value = ''
    name.value = ''
    successMessage.value = 'Book added successfully.'
    refreshKey.value += 1
  } catch (error) {
    console.error('Error adding book:', error)
    errorMessage.value = error.message
  }
}
</script>

<template>
  <section class="container py-5">
    <div class="col-md-6 offset-md-3">
      <h1>Add Book</h1>

      <form class="mt-4" @submit.prevent="addBook">
        <div class="mb-3">
          <label for="isbn" class="form-label">ISBN:</label>
          <input id="isbn" v-model="isbn" type="text" class="form-control" required />
        </div>

        <div class="mb-3">
          <label for="name" class="form-label">Name:</label>
          <input id="name" v-model="name" type="text" class="form-control" required />
        </div>

        <button type="submit" class="btn btn-primary">Add Book</button>
      </form>

      <p v-if="successMessage" class="text-success mt-3">{{ successMessage }}</p>
      <p v-if="errorMessage" class="text-danger mt-3">{{ errorMessage }}</p>
    </div>
  </section>

  <BookList :refresh-key="refreshKey" />
</template>

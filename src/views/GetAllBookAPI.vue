<template>
  <div v-if="apiResponse" class="api-response">
    <pre>{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const apiResponse = ref(null)

const getAllBooks = async () => {
  try {
    const response = await fetch('/src/assets/json/authors.json')

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const authors = await response.json()
    const books = authors.flatMap((author) =>
      author.famousWorks.map((book) => ({
        title: book.title,
        year: book.year,
        author: author.name
      }))
    )

    apiResponse.value = {
      success: true,
      data: books,
      totalBooks: books.length
    }
  } catch (error) {
    apiResponse.value = {
      success: false,
      error: error.message
    }
  }
}

onMounted(getAllBooks)
</script>

<style scoped>
.api-response {
  max-width: 900px;
  margin: 24px auto;
  text-align: left;
}

pre {
  white-space: pre-wrap;
}
</style>

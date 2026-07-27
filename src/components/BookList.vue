<script setup>
import { onMounted, ref, watch } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'
import db from '../firebase/init'

const props = defineProps({
  refreshKey: {
    type: Number,
    default: 0
  }
})

const books = ref([])
const errorMessage = ref('')
const editingId = ref(null)
const editIsbn = ref('')
const editName = ref('')

const fetchBooks = async () => {
  errorMessage.value = ''

  try {
    const booksQuery = query(
      collection(db, 'books'),
      where('isbn', '>', 1000),
      orderBy('isbn', 'asc'),
      limit(10)
    )
    const querySnapshot = await getDocs(booksQuery)
    books.value = querySnapshot.docs.map((book) => ({
      id: book.id,
      ...book.data()
    }))
  } catch (error) {
    console.error('Error fetching books:', error)
    errorMessage.value = error.message
  }
}

const startEdit = (book) => {
  editingId.value = book.id
  editIsbn.value = book.isbn
  editName.value = book.name
}

const cancelEdit = () => {
  editingId.value = null
  editIsbn.value = ''
  editName.value = ''
}

const updateBook = async (bookId) => {
  const isbnNumber = Number(editIsbn.value)
  if (!Number.isInteger(isbnNumber) || isbnNumber <= 0 || !editName.value.trim()) {
    errorMessage.value = 'ISBN must be a valid number and name is required.'
    return
  }

  try {
    await updateDoc(doc(db, 'books', bookId), {
      isbn: isbnNumber,
      name: editName.value.trim()
    })
    cancelEdit()
    await fetchBooks()
  } catch (error) {
    console.error('Error updating book:', error)
    errorMessage.value = error.message
  }
}

const deleteBook = async (bookId) => {
  try {
    await deleteDoc(doc(db, 'books', bookId))
    await fetchBooks()
  } catch (error) {
    console.error('Error deleting book:', error)
    errorMessage.value = error.message
  }
}

onMounted(fetchBooks)
watch(() => props.refreshKey, fetchBooks)
</script>

<template>
  <section class="container pb-5">
    <div class="col-md-8 offset-md-2">
      <h1>Books with ISBN &gt; 1000</h1>
      <ul v-if="books.length">
        <li v-for="book in books" :key="book.id">
          <template v-if="editingId === book.id">
            <input v-model="editName" type="text" class="form-control d-inline-block w-auto" />
            <input v-model="editIsbn" type="number" class="form-control d-inline-block w-auto ms-2" />
            <button type="button" class="btn btn-success btn-sm ms-2" @click="updateBook(book.id)">
              Save
            </button>
            <button type="button" class="btn btn-secondary btn-sm ms-2" @click="cancelEdit">
              Cancel
            </button>
          </template>
          <template v-else>
            {{ book.name }} - ISBN: {{ book.isbn }}
            <button type="button" class="btn btn-warning btn-sm ms-2" @click="startEdit(book)">
              Edit
            </button>
            <button type="button" class="btn btn-danger btn-sm ms-2" @click="deleteBook(book.id)">
              Delete
            </button>
          </template>
        </li>
      </ul>
      <p v-else-if="!errorMessage">No books with ISBN greater than 1000 found.</p>
      <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>
    </div>
  </section>
</template>

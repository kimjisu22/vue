<script setup>
import { ref, reactive, computed } from 'vue'

const author = reactive({
    name: 'John Doe',
    books: [
        'Vue 2 - Advanced Guided',
        'Vue 3 - Basic Guided',
        'Vue 4 - The Mystery'
    ]
})

const publishedBookMessage = computed(() =>{
    console.log('computed')
    return author.books.length > 0 ? 'Yes' : 'No'
})

const calculateBooksMessage = () => {
    console.log('calculate')
    return author.books.length > 0 ? 'Yes': 'No'
}
</script>

<template>
    <p>computed property</p>
    <br>
    <p>Has published books:</p>
    <span>#1 {{  publishedBookMessage }}</span>
    <span>#2 {{  publishedBookMessage }}</span>
    <span>#3 {{  publishedBookMessage }}</span>
    <br>
    <br>
    <p>method</p>
    <hr>
    <p>Has published books:</p>
    <span>#1 {{ calculateBooksMessage() }}</span>
    <span>#2 {{ calculateBooksMessage() }}</span>
    <span>#2 {{ calculateBooksMessage() }}</span>
</template>
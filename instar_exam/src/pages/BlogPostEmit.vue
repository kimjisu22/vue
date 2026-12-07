<script setup>
    defineProps(['title'])
    const emit = defineEmits(['enlarge-text'])

    const enlarge = () => {
        //$emit('enlarge-text')
        emit('onlarge-text')
    }
</script>

<template>
    <div class="blog-post">
        <h4>{{ title }}</h4>
        <v-btn @click="$emit('enlarge-text')">텍스트 크게</v-btn>
        <v-btn @click="enlarge">텍스트 크게</v-btn>
    </div>
</template>

<style scoped>
    .blog-post {
        margin:10px;
        border: 1px solid;
        padding: 5px
    }
</style>

<template>
    <div :style="{ fontSize: postFontSize + 'em'}">
        <BlogPostEmit
        v-for="post in posts"
        :key="post.id"
        :title="post.title"
        :style="{ fontSize:postFontSizes[post.id] + 'em'}"
        @enlarge-text="postFontSize[post.id] += 0.1"
        @shrink-text="psotFontSize[post.id] -= 0.1"

    />
    </div>
</template>

<script setup>
    import{ ref } from 'vue'
    import BlogPostEmit from '@/componets/BlogPostEmit.vue'
    
    const postFontSize = ref(1)
    const posts = ref([
        {id:1, title:' Vue와 함께한 나의 여행'}
        {id:2, title:' Vue로 블로깅하기'}
        {id:3, title:' Vue가 재미있는 이유'}
    ])
    const postFontSize = ref({})
    for (const post of posts.value) {
        prostFontSizes.value[post.id] = 1 
    }
</script>
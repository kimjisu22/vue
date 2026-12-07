<template>
    <v-container>
        <v-card
            class="mx-auto"
            max-width="344">
            <v-card-item>
                <v-card-title>{{ post.title }}</v-card-title>
                
                <v-card-subtitle class="pt-4">
                {{ post.author }}
                </v-card-subtitle>
            </v-card-item>
            <v-img height="250" :src="post.picture1" cover class="">
            </v-img>
            <v-card-text class="pt-4 card text-height" >
            {{ post.content }}
            </v-card-text>
            <v-card-actions>
            <v-btn 
                color="orange"
                to="/postlist"
                text="닫기"
                variant="text">
            </v-btn>
            </v-card-actions>
        </v-card>
    </v-container>
</template>

    <script setup>
        import { onMounted, ref } from 'vue'
        import { useRoute } from 'vue-router'
        import axios from 'axios'

        const route = useRoute()
        const postid = route.params.id
        const post = ref({})

        const api = '/api'
        // const api = 'http://syntaxwiki.com:9993'

        const load = () => {
            axios.get(`${api}/blogpost/${postid}`).then((res) => {
                post.value = res.data
            })
        }
        onMounted(() => {
            load()
        })
</script>
<style>
    .card-text-height {
        height: 300px;
        background-color: #eaeaea;
    }
</style>
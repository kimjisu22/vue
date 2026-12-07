<template>
    <v-container class="pa-10">
        <v-row>
            <v-col>
                <div class="text-h5 font-weight-bold">김지수's POSTS</div>
            </v-col>
            <v-spacer></v-spacer>
            <div>
                <v-btn
                    density="comfortable"
                    icon="mdi-refresh"
                    @click="refresh"></v-btn>                    
                    <v-btn
                        variant="elevated" 
                        color="red" 
                        class="text-none mx-5"
                        to="/post">
                    <span class="mr-2">
                        <v-icon class="mr-2">
                            mdi-plus
                        </v-icon>
                        Create New Post
                    </span>
                </v-btn>
            </div>
        </v-row>
        <v-row justify-start class="mt-7">
           <v-col>
            <PostCard v-for="item in cards" :post="item"></PostCard>
           </v-col>
        </v-row>
    </v-container>
            
</template>

<script setup>
    import { ref } from 'vue'
    import axios from 'axios';
    const cards = ref([{}])

    const api = "/api"
    const refresh = () => {
        axios.get(`${api}/posts/?format=json`, {}, {})
        // axios.get('http://syntaxwiki.com:5004/posts/?format=json',{}, {})
        .then(function(response){
            cards.value = response.data.results
        })
    }
    refresh()
</script>

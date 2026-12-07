<template>
    <v-container class="pa-10">
        <v-row>
            <v-col>
                <div class="text-h5 font-weight-bold">이름's POSTS</div>
            </v-col>
            <v-spacer></v-spacer>
            <div>
                <v-btn
                    density="comfortable"
                    icon="mdo-refresh"
                    @click="refresh"></v-btn>
                    <v-btn
                        variant="elevated"
                        color="red"
                        class="text-none mx-5"
                        to="/post">
                    <span class="mr-2">
                        <v-icon class="mr-2">mdi-plus</v-icon>Create New Post
                    </span>
                </v-btn>
            </div>
        </v-row>
        <v-row justify-start class="mt-7">
            <v-col>
                <BlogPost class="my-6" :post="card" v-for="card in cards">
                </BlogPost>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
    import { ref } from 'vue'
    import axios from 'axios';
    const cards = ref([{}])
    const refresh = () => {
        axios.get('/api/posts/?format=json',{}, {})
        .then(function(response){
            cards.value = response.data.results
        })
    }
    refresh()
</script>

<style scoped>
.v-card .complete .mdi-check-circle-outline {
    color: #fff;
}
</style>
<template>
    <v-card
        elevation="12"
        class="mt-4">
        <v-row>
            <v-col class="flex-grow-0">
                <v-avatar
                    class="ma-3"
                    size="150"
                    rounded="0">
                </v-avatar>
                    <v-img :src=post.picture1></v-img>
            </v-col>
            <v-col>
                <v-card-title>
                    {{ post.title }}
                </v-card-title>
                <v-card-subtitle>
                    Written by {{ post.author }}
                </v-card-subtitle>
                <v-card-text>
                    {{ post.content }}
                </v-card-text>
                <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn
                            color="blue-darken-4 ma-1"
                            variant="flat" prepend-icon="mdi-book-open-page-variant"
                            :to="`/post/${post.id}`">
                            더 보기
                        </v-btn>

                        <v-btn size="small" color="surface-variant"
                            variant="text" icon="mdi-heart"></v-btn>
                        <v-btn size="small" color="surface-variant"
                            variant="text" icon="mdi-bookmark"></v-btn>
                        <v-btn size="small" color="surface-variant"
                            variant="text" icon="mdi-share-variant"></v-btn>
                </v-card-actions>
            </v-col>
        </v-row>
    </v-card>
</template>

<script setup>
        const props = defineProps(["post"])
</script>
<template>
    <v-container>
        <v-sheet width="400" class="mx-auto">
            <v-col>
                <div class="text-h5 font-weight-bold">POST</div>
                </v-col>
                <v-form>
                    <v-text-field
                        v-model="title"
                        prepend-icon="mdi-format-title"
                        label="title">
                    </v-text-field>                

                    <v-textarea
                        v-model="content"
                        label="content"
                        prepend-icon="mdi-content-paste"
                        clearable
                        ></v-textarea>
                    <v-text-field
                        v-model="author"
                        density="compact"
                        prepend-icon="mdi-account-circle-outline"
                        label="author">
                    </v-text-field>
                    <v-file-input
                        v-model="pictures"
                        prepend icon="mdi-image-search"
                        label="Picture">
                    </v-file-input>
                    <v-row>
                    <v-spacer></v-spacer>
                    <v-btn
                        variant="elevated"
                        color="blue"
                        class="text-none ma-2"
                        @click="submitForm"
                        prepend-icon="mdi-plus">
                        저장
                    </v-btn>
                    <v-btn
                        variant="elevated"
                        class="text-none ma-2"
                        to="/postlist"
                        prepend-icon="mdi-close">
                        닫기
                    </v-btn>
                    </v-row>
                </v-form>
        </v-sheet>
    </v-container>
</template>
<script setup>
    import { ref }from 'vue'
    import axios from 'axios'

    const title = ref('')
    const content = ref('')
    const author = ref('')
    const pictures = ref('')

    const api = "/api"
    // const api = 'http://syntaxwiki.com:9993'

    const submitForm = () => {
        axios.post(`${api}/blogposts/`, {
            title: title.value,
            content: content.value,
            author:author.value,
            picture1: pictures.value
        }, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then((res) => {
            alert('성공')
        }).catch((error) => {
            alert('실패')
        })
    }
</script>
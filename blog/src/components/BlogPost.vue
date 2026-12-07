<template>
    <v-sheet width="468" class="mx-auto border d-flex flex-column">
        <div class="ma-2">{{ post.title }}</div>
        <v-carousel show-arrows="hover" :height="468" v-model="model">
            <v-carousel-item
                :src="pic"
                :key="i"
                v-for="(pic,i) in pictures"
                cover
            ></v-carousel-item>
        </v-carousel>
        <div class="d-flex">
            <v-btn size="small" color="surface-variant"
            variant="text" icon="mdi-heart"></v-btn>
            <v-btn size="small" color="surface-variant"
            variant="text" icon="mdi-bookmark"></v-btn>
            <v-btn size="small" color="surface-variant"
            variant="text" icon="mdi-share-variant"></v-btn>
        </div>
        <hr>
        <div class="ma-2 content-box">
            {{ post.content }}
        </div>    
    </v-sheet>
</template>

<script setup>
    const props = defineProps(["post"])
    import { computed, ref } from 'vue';
    const model = ref(0)
    const pictures = computed(() => {
        let _pics = []
        let range = Array.from({length: 5}, (v, i) => i+1)
        range.forEach((i) => {
            let picture = props.post[`picture${i}`]
            if (picture != null) {
                _pics.push(picture)
            }
            model.value = 0
        })
        return _pics
    })
</script>
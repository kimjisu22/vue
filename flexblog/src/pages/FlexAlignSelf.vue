<template>
    <div class="meal-css-tester-container ma-4 d-flex align-center"
          :style="{ height:'15rem'}">
        <div class="meal-css-tester-item d-flex" :style="{ alignSelf: alignSelf1 }">
            aaaaaa
        </div>
        <div class="meal-css-tester-item d-flex" :style="{ alignSelf: alignSelf2 }">
            bbbbbbbbb
        </div>
        <div class="meal-css-tester-item d-flex" :style="{ alignSelf: alignSelf3 }">
            ggg
        </div>
    </div>

    <div class="ma-4">1. align-self: {{ alignSelf1 }}</div>
    <v-btn-toggle
        variant="outlined"
        divided
        class="ma-4"
        v-model="alignSelf1">
        <template v-for="option in options">
            <v-btn :text="option" :value="option"></v-btn>
        </template>
    </v-btn-toggle>

    <div class="ma-4">2. align-self: {{ alignSelf2 }}</div>
    <v-btn-toggle
        variant="outlined"
        divided
        class="ma-4"
        v-model="alignSelf2">
        <template v-for="option in options">
            <v-btn :text="option" :value="option"></v-btn>
        </template>
    </v-btn-toggle>

    <div class="ma-4">3. align-self: {{ alignSelf3 }}</div>
    <v-btn-toggle
        variant="outlined"
        divided
        class="ma-4"
        v-model="alignSelf3">
        <template v-for="option in options">
            <v-btn :text="option" :value="option"></v-btn>
        </template>
    </v-btn-toggle>

</template>

<script setup>
    import { ref } from 'vue'

    const alignSelf1 = ref("auto")
    const alignSelf2 = ref("auto")
    const alignSelf3 = ref("auto")
    const options = ref([
        "auto",
        "stretch",
        "flex-start",
        "flex-end",
        "center",
        "baseline"
    ])
</script>

<style lang="scss" scoped>
    @import "@/assets/custom.css";
</style>
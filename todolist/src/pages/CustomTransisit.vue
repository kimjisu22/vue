<template>
    <v-container>
        <v-btn @click="show = !show">토글</v-btn>
        <Transition
            class="ma-4"
            name="custom-classes"
            enter-active-class="animate_animated animate_tada"
            leave-active-class="animate_animated animate_bounceOuteRight">
            <p v-if="show">안녕</p>
        </Transition>
    </v-container>
</template>

<script setup>
    import { ref } from 'vue'
    const show = ref(true)
</script>

<style>
    @import '@/assets/animate.min.css';
</style>
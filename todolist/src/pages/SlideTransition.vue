<template>
    <v-container>
    <v-btn @click="show = !show">토글: 슬라이드+페이드</v-btn>
    <Transtion name="slide-fade" class="ma-4">
        <p v-if="show">안녕</p>
    </Transtion>
    <Transtion name="slide-fade2" class="ma-4">
        <p v-if="show">안녕</p>
    </Transtion>
    </v-container>
</template>

<script setup>
    import { ref } from 'vue'
    const show = ref(true)
</script>

<style scoped>
.slide-fade-enter-active {
    transition: all 0.3s ease-out;
}
.slide-fade-leave-active {
    transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter-from,
.slide-fade-leave-to {
    transform: translate(40px);
    opacity: 0;
}


.slide-fade2-enter-active {
    transition: all 0.3s ease-out;
}
.slide-fade2-leave-active {
    transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade2-enter-from,
.slide-fade2-leave-to {
    transform: translate(40px);
    opacity: 0;
}

</style>
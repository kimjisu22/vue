<template>
    <v-container>
    <v-btn @click="show = ! show">토글</v-btn>
    <Transition name="bounce">
        <p v-if="show" style="text-align: center;">
            안녕! 여기에 탄력적인 텍스트가 있어요!
        </p>
    </Transition>
    </v-container>
</template>

<script setup>
    import{ ref } from 'vue'
    const show = ref(true)
</script>

<style scoped>
.bounce-enter-active { 
    animation: bounce-in 0.5s;
}
.bounce-leave-active {
    animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
    0% {
        transform: scale(0);
    }
    50% {
        transform: scale(1.25);
    }
    100% {
        transform: scale(1);
    }
}
</style>
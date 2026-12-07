<template>
    <v-container>
        <v-btn @click="show = !show">토글</v-btn>
        <Transition name="nested"
    @after-leave="onAfterLeave"
    @after-enter="onAfterEnter"
    :duration="3000">
    <div v-if="show" class="outer ma-2">
        Hello
        <div class="inner ma-2" :class="{'red' : isRed }">
            안녕
        </div>
    </div>
</Transition>
    </v-container>
</template>

<script setup>
    import { ref } from 'vue'
    const show  = ref(true)
    const onAfterEnter = () => {
        alert('onAfterEnter')
        isRed.value = true
    }
        const onAfterLeave = () => {
        isRed.value = false
    }
    const isRed = ref(false)
</script>

<style scoped>
.red { background-color: red;}
    .nested-enter-active,
    .nested-leave-active {
        transition: all is linear;
    }
    
    .nested-enter-from,
    .nested-leave-to {
        transform: translate(100px);
        opacity: 0;
    }

    .nested-enter-active .inner,
    .nested-leave-active .inner {
        transition: all 2s ease-in-out;
    }

    .nested-enter-from .inner,
    .nested-leave-to .inner {
        transform: translateX(100px);
        opacity: 0;
    }

    .nested-enter-active .inner {
        transition-delay: 1s;
    }
</style>
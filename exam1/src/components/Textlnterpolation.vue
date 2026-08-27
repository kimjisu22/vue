<template>
    <span>Message: {{ msg }}</span>
</template>
<script setup>
    import { ref } from 'vue';
    const msg = ref('Hello');
</script>
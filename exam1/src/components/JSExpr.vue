<template>
    <div>{{ number + 1 }}</div>
    <div>{{ ok ? '예': '아니오' }}</div>
    <div>{{ message.split('').reverse().join('') }}</div>
    <div :id="`list-${id}`">div{{ `list-${id}` }}</div>
</template>

<script setup>
    import { ref } from 'vue';
    const number = 1;
    const ok = true;
    const message = '안녕하세요';
    const id = 7;
</script>


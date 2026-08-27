<template>
<div>
    <div v-bind="objectOfAttrs">이것은 글자입니다</div>
</div>

</template>
<script setup>
    import { ref } from 'vue';
    const objectOfAttrs = {
        id: 'container',
        class: 'wrapper',
        style: {color:'blue'}
    }
</script>

<style>

</style>

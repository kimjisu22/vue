<template>
    <AlertBox>
        좋은 일이 일어났습니다.
    </AlertBox>
    <AlertBox>
        <v-btn icon="mdi-magnify"></v-btn>
    </AlertBox>
    <AlertBox>
        <VTextField prependIcon="mdi-magnify"></VTextField>
    </AlertBox>
</template>

<script setup>
    import AlertBox from '@/components/AlertBox.vue';
</script>
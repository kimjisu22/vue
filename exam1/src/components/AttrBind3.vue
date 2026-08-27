<template>
    <p>이미지 URL {{ imagePath }}</p>
    <br>
    <img :src="imagePath"/>
    <button @click="changeimg">변경</button>
</template>

<script setup>
    import { ref } from 'vue';
    const imagePath = ref('https://item.kakaocdn.net/do/fa1e27f400b2c02ae71a0f0daf001cb7dca0edec0d9981e61b3ffe9f12b409b4-g?_v=1');
    const changeimg = () => {
        imagePath.value = 'https://i.pinimg.com/originals/d2/1d/3c/d21d3cb2f866c7496e9e701be0d2d6b8.gif';
    }

</script>


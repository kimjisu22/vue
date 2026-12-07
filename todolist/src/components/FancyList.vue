<template>
    <ul>
        <li v-if="isloading">Loading...</li>
        <li v-for="item in items">
            <slot name="item" v-bind="item"></slot> <!-- 아이템 속성 전달 --> 
        </li>
    </ul>
    <slot name="more" :load="load"></slot> <!--추가함수전달-->
</template>

<script setup>
    import { onMounted, ref} from 'vue';
    const props = defineProps(['api-url', 'per-page'])
    const items = ref([])
    const isloading = ref(true)
    const load = () => {
        isloading.value = true
        setTimeout(() => {
            items.value.push(...[
                { body: 'Scoped Slots', username: 'Evan You', likes:20 },
                { body: 'Vue Tutorial', username: 'Natalia Tepluhina',likes: 10}
            ])
            isloading.value = false
        }, 1000)
    }

    onMounted(() => {
        load()
    })
</script>

<style scoped>
    ul {
        list-style-type: none;
        padding: 5px;
        background: linear-gradient(315deg, #42d392 25%, #647eff);
    }
    li {
        padding: 5px 20px;
        margin: 10px;
        background: #fff;
    }
</style>
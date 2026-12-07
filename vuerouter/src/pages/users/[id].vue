<template>
    <div class="ma-4">
        <div>
            USER {{ $route.params.id }} INDEX.vue
        </div>
    <div>
        userRoute() -> {{ id }}
    </div>
    <v-btn :to="`/users/${next}`">>> {{ next }}</v-btn>
</div>
</template>

<script setup>
    import { ref, watch } from 'vue'
    import { useRoute } from 'vue-router';
    const route = useRoute()
    const id = ref(route.params.id)
    const next = ref(parseInt(id.value)+1)

    //컴포넌트가 재사용되므로 id 변경을 감지하고 변경시켜줘야 됨.
    watch(()=> route.params.id,
        (newId) => {
            id.value = newId
            next.value = parseInt(newId) + 1
        }
    )
</script>
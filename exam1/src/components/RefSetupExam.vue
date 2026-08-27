<template>
        <button @click="increment">
            {{ count }}
        </button>
    
</template>
<script>
    import { ref } from 'vue'
    const count = ref(0)
    const increment = () => {
        count.value++
}
        
    
</script>
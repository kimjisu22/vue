<template>
    <div>
    <button @click="mutateDeeply">trigger</button>
        <div>{{ obj.a }}</div>
        <div>{{ object.nested.count }}</div>
        <div>{{ object.arr }}</div>
    </div>
    <div>
        <button @click="mutateShallowly">trigger</button>
        <button @click="mutateShallowlyFixed">trigger2</button>
        <div>{{ shallowObj.a }}</div>
        <div>{{ shallowObj.nested.count }}</div>
        <div>{{ shallowObj.arr }}</div>
    </div>
</template>
<script setup>
    import { ref, shallowRef } from 'vue'

    const obj = ref({
        a: 0, 
        nested: { count: 0},
        arr: ['foo', 'bar']
    })

    const shallowObj = shallowRef({
    a: 0,
    nested: { count: 0},
    arr: ['foo', 'bar']
})

const mutateDeeply = () => {
    shallowObj.value.a++;
    shallowObj.value.nested.count++
    shallowObj.value.arr.push('baz')
}
</script>
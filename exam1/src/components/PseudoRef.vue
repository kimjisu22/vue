<template>
    <button @click="ButtonCounter.value++">
        {{ count.value}}
    </button>
</template>
<script setup>
// 실제 구현이 아닌 유사 코드
import { getCurrentInstance } from 'vue'
const instant = getCurrentInstance()
const count = {
    _value: 0,
    get value() {
        // track()
        console.log('get', this._value)
        return this._value
    },
    set value(newValue) {
        this._value = newValue
        console.log('set', this._value)
        // trigger()
        if(instant) {
            instant.proxy.$forceUpdate()
        }
    }
}
</script>
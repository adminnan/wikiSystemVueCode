<template>
    <a-layout-footer style="text-align: center">
      加瓦电子书<span v-show="user.id">，欢迎：{{ user.name }}</span>
    </a-layout-footer>
</template>
<script lang="ts">
import { computed, defineComponent } from 'vue'
import { useStore } from '../store';

export default defineComponent({
    name:'xpFooter',
    setup() {
        const store=useStore();
        const user=computed<any>(()=>{
            return store.userInfo;
        });
        return {
            user
        }
    },
})
</script>
<style scoped>

</style>

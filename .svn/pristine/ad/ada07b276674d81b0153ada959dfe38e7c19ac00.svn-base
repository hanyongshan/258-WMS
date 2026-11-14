<template>
  <div>
    <pd-main  :hasAddPermission="hasAddPermission" :hasRecordPermission="hasRecordPermission"
      :hasFinishPermission="hasFinishPermission"
      :hasDeletePermission="hasDeletePermission" ></pd-main>
  </div>
</template>

<script>
  import pdMain from "@/skcomponents/pdMain.vue"
  export default {
    name: 'pdzl',
    components: { pdMain },
    data() {
      return {
        hasAddPermission: this.$hasPermission('operate:other:add'),
        hasRecordPermission: this.$hasPermission('operate:other:record'),
        hasFinishPermission: this.$hasPermission('operate:other:finish'),
        hasDeletePermission: this.$hasPermission('operate:other:delete'),
      }
    },
    methods: {

    }
  }
</script>

<style scoped>

</style>
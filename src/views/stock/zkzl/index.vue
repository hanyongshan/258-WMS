<template>
  <div>
    <zk-main
      :hasAddPermission="hasAddPermission"
      :hasModifyPermission="hasModifyPermission"
      :hasFinishPermission="hasFinishPermission"
      :hasTransferPermission="hasTransferPermission"
      :hasDeletePermission="hasDeletePermission"
    ></zk-main>
  </div>
</template>

<script>
  import zkMain from '@/skcomponents/zkMain.vue';
  export default {
    name: 'zkzl',
    components: { zkMain },
    data() {
      return {
        hasAddPermission: this.$hasPermission('zkzl:other:add'),
        hasModifyPermission: this.$hasPermission('zkzl:other:modify'),
        hasFinishPermission: this.$hasPermission('zkzl:other:finish'),
        hasTransferPermission: this.$hasPermission('zkzl:other:transfer'),
        hasDeletePermission: this.$hasPermission('zkzl:other:delete')
      };
    },
    methods: {}
  };
</script>

<style scoped></style>

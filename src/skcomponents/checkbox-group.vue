<template>
  <div>
    <el-checkbox-group v-for="(items, key) in queryData" v-model="checked[key]" @change="handleChange" :key="key">
      <el-checkbox v-for="item in items" :label="item.value" :key="item.value">{{ item.name }}</el-checkbox>
    </el-checkbox-group>
  </div>
</template>

<script>
  export default {
    name: 'cascadeUpdateByCode',
    data() {
      return {
        checked: {}
      };
    },
    created() {
      for (let key in this.queryData) {
        this.$set(this.checked, key, []);
      }
    },
    props: {
      queryData: {
        type: Object,
        required: true
      }
    },
    methods: {
      handleChange() {
        this.$emit('change', this.checked);
      }
    }
  };
</script>

<!-- 物资类别选择下拉框 -->
<template>
  <el-select :multiple="false" :clearable="true" :value="value" class="ele-block" :placeholder="placeholder" @change="updateValue">
    <el-option v-for="item in data" :key="item.dm.toString()" :value="item.dm.toString()" :label="item.mc" />
  </el-select>
</template>

<script>
  import { listDmMc } from '@/api/common/simpleData';
  export default {
    name: 'GcSelect',
    model: {
      prop: 'value',
      event: 'change'
    },
    props: {
      // 选中的数据(v-modal)
      value: String,
      // 提示信息
      placeholder: {
        type: String,
        default: '请选择类别'
      }
    },
    data() {
      return {
        data: []
      };
    },
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'GCSZ' }).then((response) => {
        this.data = response;
      });
    },
    methods: {
      updateValue(value) {
        this.$emit('change', value);
      }
    }
  };
</script>

<style scoped></style>

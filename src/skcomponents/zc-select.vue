<!-- 单据优先级择下拉框 -->
<template>
  <div style="max-width: 260px">
    <el-select :multiple="false" :clearable="false" :value="value" class="ele-block" :placeholder="placeholder" @change="updateValue">
      <el-option v-for="item in data" :key="item.dm.toString()" :value="item.dm.toString()" :label="item.mc" />
    </el-select>
  </div>
</template>

<script>
  import { listDmMc } from '@/api/common/simpleData';
  export default {
    name: 'FqlbSelect',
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
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'zc' }).then((response) => {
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

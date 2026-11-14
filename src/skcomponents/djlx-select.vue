<!-- 物资类别选择下拉框 -->
<template>
  <el-select :multiple="true" :clearable="false" :value="value" class="ele-block" :placeholder="placeholder" @change="updateValue">
    <el-option v-for="item in data" :key="item.dm" :value="item.dm" :label="item.mc" />
  </el-select>
</template>

<script>
  import { listDmMc } from '@/api/common/simpleData';
  export default {
    name: 'DjlxSelect',
    model: {
      prop: 'value',
      event: 'change'
    },
    props: {
      // 选中的数据(v-modal)
      value: Array,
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
      /* 获取角色数据 */
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'CRKDLX' })
        .then((list) => {
          this.data = list;
        })
        .catch((e) => {
          this.$message.error(e.message);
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

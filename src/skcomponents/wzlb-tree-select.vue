<!-- 物资类别选择下拉框 -->
<template>
  <ele-tree-select
    :data="data"
    :value="value"
    v-model="value1"
    :multiple="true"
    :clearable="false"
    :placeholder="placeholder"
    :default-expand-all="true"
    :check-strictly="false"
    valueKey="dm"
    labelKey="mc"
    @change="updateValue"
  />
</template>

<script>
  import { listSqlData } from '@/api/common/simpleData';
  export default {
    name: 'WzlbTreeSelect',
    model: {
      prop: 'value', // v-model接收的值=props的message属性接收的值
      event: 'change' //v-model发生变化时触发的事件
    },
    props: {
      // 选中的数据(v-modal)
      value: [],
      // 提示信息
      placeholder: {
        type: String,
        default: '请选择类别'
      }
    },
    data() {
      return {
        value1: [],
        data: []
      };
    },
    created() {
      /* 获取角色数据 */
      let sql = 'select dm,mc,gsdl from wzlb';
      listSqlData({ sql })
        .then((list) => {
          this.data = this.$util.toTreeData({
            data: list,
            idField: 'dm',
            parentIdField: 'gsdl'
          });
        })
        .catch((e) => {
          this.$message.error(e.message);
        });
    },
    methods: {
      updateValue(value) {
        this.$emit('change', value);
      },
      reset() {
        this.value1 = [];
      }
    }
  };
</script>

<style scoped></style>

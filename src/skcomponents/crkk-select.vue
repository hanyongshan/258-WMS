<!-- 出入库口选择下拉框 -->
<template>
  <div class="wrap">
    <div class="dark-select">
      <el-select :multiple="false" :clearable="false" :value="value" class="ele-block" :placeholder="placeholder" @change="updateValue" v-model="crkkSelected" :popper-append-to-body="true">
        <el-option v-for="item in data" :key="item.id.toString()" :value="item.id.toString()" :label="item.value" />
      </el-select>
    </div>
  </div>
</template>

<script>
  import { getSysConfig } from '@/api/common/simpleData';
  export default {
    name: 'CrkkSelect',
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
        data: [],
        crkkSelected: ''
      };
    },
    created() {
      getSysConfig({ pzx: 'srkz.kxckk' }).then((response) => {
        let back = response[0][0].toString();
        let temp = back.split(',');
        this.data = [];
        temp.forEach((element) => {
          let temp2 = element.split(':');
          this.data.push({ id: temp2[1], value: temp2[0] });
        });
        this.crkkSelected = this.data[0].id;
        this.$emit('change', this.crkkSelected);
      });
    },
    methods: {
      updateValue(value) {
        this.$emit('change', value);
      }
    }
  };
</script>

<style scoped>
  .bottom-tool {
    position: relative;
    bottom: 0;
    right: 0;
    width: 100%;
    display: flex;
    align-items: center;
    padding: 10px 15px;
    box-sizing: border-box;
    background: var(--color-white);
    box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.03);
    transition: padding-left 0.3s cubic-bezier(0.2, 0, 0, 1) 0s;
    z-index: 98;
  }
</style>

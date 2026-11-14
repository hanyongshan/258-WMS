<!-- 详情弹窗 -->
<template>
  <el-dialog title="详情" customClass="customWidth" :visible="visible" @update:visible="updateVisible">
    <el-form size="mini" label-width="80px" class="ele-form-detail">
      <el-row :gutter="24">
        <el-col :sm="4">
          <el-form-item label="库位编号:">
            <div class="ele-text-secondary">{{ data.kwbh }}</div>
          </el-form-item>
        </el-col>
        <el-col :sm="4">
          <el-form-item label="托盘个数:">
            <div class="ele-text-secondary">{{ data.cntPallets }}</div>
          </el-form-item>
        </el-col>
        <!-- <el-col :sm="4">
          <el-form-item label="信息:">
            <div class="ele-text-secondary">{{ data.kwxl }}</div>
          </el-form-item>
        </el-col> -->
      </el-row>
    </el-form>
    <ele-pro-table ref="table" :toolkit="[]" :datasource="data.kcxx" :columns="columns" :need-page="false"></ele-pro-table>
    <div slot="footer">
      <el-button @click="updateVisible(false)">关闭</el-button>
    </div>
  </el-dialog>
</template>

<script>
  export default {
    name: 'OperRecordDetail',
    data() {
      return {
        columns: [
          {
            prop: 'cpbh',
            label: this.$t('table.cpbh'),
            showOverflowTooltip: true,
            headerAlign: 'center',
            align: 'left',
            minWidth: 100
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            showOverflowTooltip: true,
            headerAlign: 'center',
            align: 'left',
            minWidth: 110
          },
          {
            prop: 'cpgg1',
            label: this.$t('table.cpgg1'),
            headerAlign: 'center',
            align: 'left',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'lpxx',
            label: '批号',
            headerAlign: 'center',
            align: 'left',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            headerAlign: 'center',
            align: 'left',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'sl',
            label: '重量',
            showOverflowTooltip: true,
            headerAlign: 'center',
            align: 'right',
            minWidth: 100
          },
          {
            prop: 'kcbz',
            label: '库存备注',
            headerAlign: 'center',
            align: 'left',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'rksj',
            label: '入库时间',
            headerAlign: 'center',
            align: 'left',
            showOverflowTooltip: true,
            minWidth: 200
          }
        ]
      };
    },
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 数据
      data: {
        type: Object,
        required: true
      }
    },
    methods: {
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>
<style>
  .customWidth {
    width: 52%;
  }
  .el-dialog {
    display: flex;
    flex-direction: column;
    margin: 0 !important;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    /*height:600px;*/
    max-height: calc(100% - 30px);
    max-width: calc(100% - 30px);
  }
  .el-dialog .el-dialog__body {
    flex: 1;
    overflow: auto;
  }
</style>

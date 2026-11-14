<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form
        :model="where"
        label-width="77px"
        class="ele-form-search"
        @keyup.enter.native="reload"
        @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="5" :sm="5">
            <el-form-item label="物料编号:">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="5" :sm="5">
            <el-form-item label="物料名称:">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="5" :sm="5">
            <div class="ele-form-actions">
              <el-button
                type="primary"
                icon="el-icon-search"
                class="ele-btn-icon"
                @click="reload"
                >查询</el-button>
              <el-button @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        size="mini"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        :selection.sync="selection"
        highlight-current-row
        class="contentz3s"
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <div class="ele-table-tool ele-action-group">
            <el-button
              @click="openEdit(null)"
              type="primary"
              icon="el-icon-plus"
              class="ele-btn-icon"
              size="small"
              >添加
            </el-button>
            <el-button
              @click="showQRcodeDialog"
              type="success"
              icon="el-icon-printer"
              class="ele-btn-icon"
              size="small"
              >打印条码</el-button
            >
          </div>
        </template>
      </ele-pro-table>
    </el-card>
    <barcode  :visible.sync="showQRcode" :barcodeArr="qrCodeArr" @close="handleCloseCodePrint" />
  </div>
</template>

<script>
import { gettptmHis } from '@/api/tmgl/dygl';
import Barcode from './barcode';
export default {
  name: 'Tmxxdyls',
  components: {
    Barcode
  },
  created() {},
  data() {
    return {
      // 表格列配置
      columns: [
        {
          columnKey: 'selection',
          type: 'selection',
          width: 40,
          align: 'center'
        },
        {
          columnKey: 'index',
          type: 'index',
          label: '序号',
          width: 45,
          align: 'center',
          showOverflowTooltip: true
        },
        {
          prop: 'jlh',
          label: '记录号',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 50
        },
        {
          prop: 'cpbh',
          label: '物料编号',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'cpmc',
          label: '物料名称',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'lpxx',
          label: '批次',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpgg1',
          label: '产品规格',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpgg2',
          label: '描述',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpgg3',
          label: '图号',
          showOverflowTooltip: true,
          minWidth: 130
        },
        {
          prop: 'ghs',
          label: '供应商',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'sl',
          label: '装箱数量',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'dysl',
          label: '打印数量',
          showOverflowTooltip: true,
          minWidth: 80
        },
        {
          prop: 'scsj',
          label: '生成日期',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'dysj',
          label: '打印时间',
          showOverflowTooltip: true,
          minWidth: 100
        }
      ],
      // 表格搜索条件
      where: { cpbh: this.cpbh, cpmc: this.cpmc },
      // 表格选中数据
      selection: [],
      showQRcode: false,
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
      qrCodeArr: [],
      cpbh:' ',
      ghs:''
    };
  },
  methods: {
    /* 表格数据源 */
    datasourceMehod({ page, limit, where }) {
      return gettptmHis({
        ...where,
        fildes: this.createFilds().toString(),
        page,
        limit
      });
    },
    createFilds() {
      let arry = [];
      this.columns.filter((item) => {
        if (item.prop != null) {
          arry.push(item.prop);
        }
      });
      arry.push('jlh');
      return arry;
    },
    handleCloseCodePrint() {
      this.qrCodeArr = [];
    },
    showQRcodeDialog() {
      this.qrCodeArr = [];
      if (this.selection.length === 0) {
        this.$message.warning('请选择需要打印的条码信息');
      } else {
            let temp = JSON.parse(JSON.stringify(this.selection));
            temp.forEach((item) => {
              for (let i = 0; i < item.dysl; i++) {   
                var bar = []
              bar.push({ name: '品号', value: item.cpbh})
              bar.push({ name: '品名', value: item.cpmc})
              bar.push({ name: '规格', value: item.cpgg1})
              bar.push({ name: '批号', value: item.lpxx})
              bar.push({ name: '供货商', value: item.ghs})
              bar.push({ name: '数量', value: item.sl})
              this.qrCodeArr.push({
                code:
                  item.cpbh +
                  '&' +
                  item.lpxx +
                  '&' +
                  item.sl ,
                  tableData: bar
              });
              }
            });
            this.showQRcode = true;
      }
    },
    closeQRcodeDialog() {
      this.showQRcode = false;
      this.qrCodeArr = [];
    },

    /* 刷新表格 */
    reload() {
      this.$refs.table.reload({ where: this.where });
    },
    /* 重置搜索 */
    reset() {
      this.where = {};
      this.$nextTick(() => {
        this.reload();
      });
    },
  }
};
</script>
<style>
.customWidtho {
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

/* .table{
    text-align: center;  
  }
  .table tr td{
    border: 1px solid black; 
  } */
/* .el-dialog .el-dialog__body {
  flex: 1;
  overflow: auto;
} */
.contentz3s tr.current-row > td {
  background-color: #00ff7f !important;
}
</style>
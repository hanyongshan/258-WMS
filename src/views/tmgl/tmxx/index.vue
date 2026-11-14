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
              @click="remove(null)"
              type="danger"
              icon="el-icon-delete"
              class="ele-btn-icon"
              size="small"
              >删除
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

        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            @click="openEdit(row)"
            >修改</el-link
          >
          <el-popconfirm
            class="ele-action"
            title="确定要删除此记录吗？"
            @confirm="remove(row)"
          >
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              icon="el-icon-delete"
              >删除</el-link
            >
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <goods-edit :data="current" :cpbh="cpbh" :visible.sync="showEdit" @done="reload" :ghs="ghs" />
    <barcode  :visible.sync="showQRcode" :barcodeArr="qrCodeArr" @close="handleCloseCodePrint" />
  </div>
</template>

<script>
import { deleteCptmxx, listCptmxx } from '@/api/tmgl/dygl';
import GoodsEdit from './goods-edit';
import Barcode from './barcode';
export default {
  name: 'Tmxx',
  components: {
    GoodsEdit,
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
          label: '规格',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpgg2',
          label: '型号',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'ysdh',
          label: '入库单号',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'mxbh',
          label: '明细编号',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'barcode',
          label: '序列号',
          showOverflowTooltip: true,
          minWidth: 130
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
          columnKey: 'action',
          label: '操作',
          width: 130,
          align: 'center',
          resizable: false,
          slot: 'action'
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
      return listCptmxx({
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

              this.qrCodeArr.push({
                code:
                  item.cpbh +
                  '&' +
                  item.lpxx +
                  '&' +
                  item.barcode +
                  '&' +
                  item.sl +
                  '&' +
                  item.mxbh,
                  // tableData: bar
                cpbh : item.cpbh,
                cpmc : item.cpmc.substring(0,25),
                cpgg1 : item.cpgg1.substring(0,25),
                cpgg2 : item.cpgg2.substring(0,25),
                lpxx : item.lpxx,
                ghs : item.ghs,
                sl : item.sl,
                barcode : item.barcode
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
    /* 显示编辑 */
    openEdit(row) {
      if(row != null){
        this.cpbh = row.cpbh;
        this.ghs = row.ghs;
      }
      this.current = row;
      this.showEdit = true;
    },
    /* 删除 */
    remove(row) {
      if (row === null) {
        console.log(this.selection);
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          deleteCptmxx({ data: this.selection })
            .then((msg) => {
              this.$message.success(msg);
              this.reload();
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      } else {
        const loading = this.$loading({ lock: true });
        deleteCptmxx({ data: [{ jlh: row.jlh }] })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      }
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
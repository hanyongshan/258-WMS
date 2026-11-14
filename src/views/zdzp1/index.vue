<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        size="medium"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="false"
        :selection.sync="selection"
        @done="done"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <div>
            <!-- <el-button @click="openEdit(null)" type="primary" icon="el-icon-plus" class="ele-btn-icon"
              v-permission="'tmdy:tptm:add'" size="small">增加</el-button> -->
            <!-- <el-button @click="showQRcodeDialog" type="success" icon="el-icon-printer" class="ele-btn-icon" size="small"
              v-permission="'tmdy:tptm:print'" :loading="loading">打印条码</el-button> -->
          </div>
        </template>
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" @click="openEdit(row)" v-permission="'tmdy:tptm:modify'">修改</el-link>
          <!-- <el-popconfirm class="ele-action" title="确定要删除吗？" @confirm="remove(row)">
            <el-link type="danger" slot="reference" :underline="false" icon="el-icon-delete"
              v-permission="'tmdy:tptm:delete'">删除</el-link>
          </el-popconfirm> -->
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <tptm-edit :data="current" :visible.sync="showEdit" @done="reload" />
    <ele-modal
      title="条码预览"
      :visible.sync="showQRcode"
      width="760px"
      height="calc(60vh - 261px)"
      :close-on-click-modal="false"
      :lock-scroll="false"
      :append-to-body="true"
      top="3%"
      @closed="handleCloseCodePrint"
    >
      <el-scrollbar>
        <div ref="printRef" class="code-group" style="height: 70vh">
          <div v-for="(qrCode, index) in qrCodeArr" :key="index">
            <div :ref="'printRef' + index">
              <div class="code-group-body" style="align-items: center; display: -webkit-flex">
                <div ref="printRef" class="demo-barcode-images ele-bg-white">
                  <ele-bar-code :value="qrCode.tpbh" :tag="tag" :options="options" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-scrollbar>
      <div slot="footer" class>
        <el-button type="primary" @click="print">打印</el-button>
        <el-button @click="closeQRcodeDialog">取 消</el-button>
      </div>
    </ele-modal>
  </div>
</template>
<script>
  import TptmEdit from './tptm-edit';
  import { removeZdzpXx } from '@/api/cprkgl/cprkgl';
  import EleBarCode from 'ele-admin/es/ele-bar-code';
  import { printPage } from 'ele-admin';
  import { listSqlData } from '@/api/common/simpleData';
  export default {
    name: 'tptmdy',
    components: {
      TptmEdit,
      EleBarCode
    },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 20,
            align: 'center'
          },
          {
            columnKey: 'index',
            type: 'index',
            width: 30,
            align: 'center',
            showOverflowTooltip: true
          },
          // {
          //   prop: 'id',
          //   label: 'ID',
          //   showOverflowTooltip: true,
          //   minWidth: 60
          // },
          {
            prop: 'cpbh',
            label: '料号',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'mtsl',
            label: '每托重量(KG)',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'djlx',
            label: '单据类型',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'yhm',
            label: '制单人',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true,
            minWidth: 200
          },
          // {
          //   prop: 'dyfs',
          //   label: '打印份数',
          //   showOverflowTooltip: true,
          //   minWidth: 100
          // },

          // {
          //   prop: 'scsj',
          //   label: '生成时间',
          //   showOverflowTooltip: true,
          //   minWidth: 180,
          //   formatter: (row, column, cellValue) => {
          //     return this.$util.toDateString(cellValue);
          //   }
          // },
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
        where: {},
        // 表格选中数据
        selection: [],
        showQRcode: false,
        size: 40,
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        qrCodeArr: [],
        datasource: [],
        tag: 'svg',
        options: {
          height: 60,
          width: 2,
          margin: 2,
          displayValue: true,
          textPosition: 'bottom',
          fontSize: 14,
          format: 'CODE128'
        },
        loading: false
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod() {
        let sql = 'select zdzpbh as cpbh,lpxx,bz,zdzpmc as cpmc,mtsl,yhm,djlx from zdzpsz';
        return listSqlData({ sql });
      },
      createFilds() {
        let arry = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arry.push(item.prop);
          }
        });
        return arry;
      },
      done(res) {
        this.datasource = res.data;
      },
      query() {
        this.$refs.table.reload({ where: this.where });
      },
      handleCloseCodePrint() {
        this.qrCodeArr = [];
      },
      print() {
        let pages = [];
        this.qrCodeArr.forEach((item, index) => {
          pages.push(this.$refs[`printRef${index}`][0].innerHTML);
        });
        printPage({
          pages,
          style:
            '<style> .code-group-body {text-align: left;position: relative;padding: 0px 115px 0 -150px;min-height:50px;background-color:red;}.code-group-body>p {margin: 0px 0 3px 100px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body1 {margin-top:0px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body>.code-group-one,.code-group-body>span {position: absolute;left: 0px;top: 0px;}.code-group-body>span {top: 10px;left: 50px;} </style>',
          loading: false
        });
      },
      showQRcodeDialog() {
        if (this.selection.length === 0) {
          this.$message.warning('请选择需要打印的条码信息');
        } else {
          this.loading = true;
          this.qrCodeArr = [];
          let count1 = 1;
          this.selection.forEach((item, index) => {
            if (item.tpbh != null && item.tpbh != '' && item.tpbh.length > 0) {
              let dyfs = +item.dyfs;
              for (let i = 0; i < dyfs; i++) {
                this.qrCodeArr.push({
                  tpbh: item.tpbh,
                  id: count1
                });
                count1++;
              }
            } else {
              let scm = item.szm;
              let jssz = +item.jssz;
              let dyfs = +item.dyfs;
              let szcd = +item.szcd;
              for (let qssz = +item.qssz; qssz <= jssz; qssz++) {
                for (let i = 0; i < dyfs; i++) {
                  let tpbh = (qssz + '').padStart(szcd, '0');
                  tpbh = scm + tpbh;
                  this.qrCodeArr.push({
                    tpbh: tpbh,
                    id: count1
                  });
                  count1++;
                }
                count1++;
              }
              //(3 + '').padStart(2, '0')
              // 也就是 '3'.padStart(2,'0') , 目标长度是2则需要在前面补0来使长度满足，结果为 '03'。
            }
            count1++;
          });
          this.loading = false;
          this.showQRcode = true;
        }
      },
      closeQRcodeDialog() {
        this.showQRcode = false;
        this.qrCodeArr = [];
        this.reload();
      },

      /* 刷新表格 */
      reload() {
        this.query();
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
        this.current = row;
        this.showEdit = true;
      },

      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        removeZdzpXx({ cpbh: row.cpbh })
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
    }
  };
</script>
<style scoped></style>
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

  /* .el-dialog .el-dialog__body {
  flex: 1;
  overflow: auto;
} */
</style>

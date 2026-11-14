<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="4" :sm="4">
            <el-form-item label="状态">
              <el-select v-model="where.Status" :clearable="true">
                <el-option v-for="state in statusData" :key="state.dm" :value="state.dm" :label="state.mc" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :md="5" :sm="5">
            <el-form-item label="条码:">
              <el-input clearable v-model="where.Bar_code" placeholder="请输入" />
            </el-form-item>
          </el-col>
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
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
              <el-button @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="Bar_code"
        size="mini"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        :selection.sync="selection"
        @done="done"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <div class="ele-table-tool ele-action-group">
            <el-button @click="showQRcodeDialog" type="success" icon="el-icon-printer" class="ele-btn-icon" size="small">打印条码</el-button>
          </div>
        </template>
        <template slot="Status" slot-scope="{ row }">
          <span v-html="getCellRender('Status', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>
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
                <ele-qr-code-svg :value="qrCode.code" :size="size" :level="level" :margin="margin" class="code-group-one" />
                <span style="bottom: 30px; margin-left: 5px">{{ qrCode.code }}</span>
              </div>
              <div class="code-group-body2">
                <p style="font-size: 0.1px; width: 200px; height: 40px">品牌：{{ qrCode.cpgg3 }}</p>
                <p style="font-size: 0.1px; margin-left: 180px; margin-top: -40px; height: 40px">数量：{{ qrCode.sl }}</p>
                <p style="font-size: 0.1px; width: 200px; height: 40px">规格：{{ qrCode.cpgg2 }}</p>
                <p style="font-size: 0.1px; width: 200px; height: 40px">批号：{{ qrCode.lpxx }}</p>
              </div>
              <!-- <table style="border-collapse: collapse; width: 4.4cm; height: 3cm;table-layout: fixed;" border="1">
                <tbody>
                  <tr>
                    <td style="width: 382.531px;text-align: center;" colspan="5">&nbsp;</td>
                  </tr>
                  <tr>
                    <td style="width: 22.7969px; text-align: center;">123</td>
                    <td style="width: 104.156px;text-align: center;" colspan="2">&nbsp;</td>
                    <td style="width: 255.578px;text-align: center;" colspan="2" rowspan="2">
                      <ele-qr-code-svg :value="qrCode.code" :size="size" :level="level" :margin="margin"
                        class="code-group-one" />
                      </td>
                  </tr>
                  <tr>
                    <td style="width: 22.7969px;text-align: center;">456</td>
                    <td style="width: 104.156px;word-break: break-all;text-align: center;
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" colspan="2">
                      12312312313131313131322222222222222222222</td>
                  </tr>
                </tbody> 
              </table>-->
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
  import { listDmMc } from '@/api/common/simpleData';
  import { listbarcode } from '@/api/cppdy/dygl';
  import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
  import { printPage } from 'ele-admin';

  export default {
    name: 'wltmdy',
    components: {
      EleQrCodeSvg
    },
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
            width: 45,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'Bar_code',
            label: '条码',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'cpbh',
            label: '物料编码',
            showOverflowTooltip: true,
            sortable: 'custom',
            minWidth: 150
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'cpgg1',
            label: '物料规格',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'cpgg2',
            label: '材质',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'Lotno',
            label: '批号',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'Quant_Raw',
            label: '原始包装数量',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'Quant',
            label: '当前包装数量',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'Status',
            label: '状态',
            showOverflowTooltip: true,
            minWidth: 80,
            slot: 'Status'
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'erpin_id',
            label: '单据编号',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'wmsin_id',
            label: '入库单号',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'ordno',
            label: '明细编号',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'xfsj',
            label: '入库日期',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'ghs',
            label: '生产厂商',
            showOverflowTooltip: true,
            minWidth: 180
          }
        ],
        // 表格搜索条件
        where: { cpbh: this.cpbh, cpmc: this.cpmc },
        // 表格选中数据
        selection: [],
        showQRcode: false,
        size: 40,
        // 当前编辑数据
        current: null,
        statusData: [],
        // 是否显示导入弹窗
        qrCodeArr: [],
        datasource: [],
        statusData: []
      };
    },
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'WMS_PRODUCT_CODE.Status' }).then((response) => {
        this.statusData = response;
      });
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listbarcode({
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
        return arry;
      },
      done(res) {
        this.datasource = res.data;
      },
      query() {
        this.$refs.table.reload({ where: this.where });
      },
      getCellRender(field, row) {
        let temp = '';
        let color = '';
        if (field === 'Status') {
          this.statusData.some((item) => {
            temp = row.dm;
            if (item.dm === row.Status) {
              if (row.Status === '0') {
                color = '#FF6A6A';
              } else if (row.Status === '1') {
                color = '#FFA500';
              } else if (row.Status === '2') {
                color = '#00FF00';
              } else if (row.Status === '3') {
                color = '#008B45';
              } else {
                color = '#FF69B4';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        }
        return temp;
      },
      handleCloseCodePrint() {
        this.qrCodeArr = [];
      },
      print() {
        // console.log(this.$refs.printRef0[0].innerHTML)
        let pages = [];
        this.qrCodeArr.forEach((item, index) => {
          pages.push(this.$refs[`printRef${index}`][0].innerHTML);
        });
        printPage({
          pages,
          padding: '4px',
          style:
            '<style> .code-group-body {text-align: left;position: relative;padding: 0px 115px 0 -150px;min-height:50px;background-color:red;}.code-group-body>p {margin: 0px 0 3px 100px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body1 {margin-top:0px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body>.code-group-one,.code-group-body>span {position: absolute;left: 0px;top: 0px;}.code-group-body>span {top: 10px;left: 50px;} </style>',
          loading: false,
          header: '', // 页眉 html
          footer: '' // 页脚 html
        });
      },
      showQRcodeDialog() {
        if (this.selection.length === 0) {
          this.$message.warning('请选择需要打印的条码信息');
        } else {
          let temp = JSON.parse(JSON.stringify(this.selection));
          temp.forEach((item, index) => {
            this.qrCodeArr.push({
              id: item.Bar_code,
              cpgg3: item.cpgg3,
              cpgg2: item.cpgg2,
              code: item.Bar_code,
              sl: item.Quant,
              lpxx: item.Lotno
            });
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
        this.query();
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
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

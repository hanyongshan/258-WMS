<template>
  <div class="ele-body itemTrading">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        row-key="jlh"
        @done="done"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        :selection.sync="selection"
        :height="height.height1"
        highlight-current-row
        @row-dblclick="dbSelected"
        size="mini"
        :cache-key="lx + 'ckzlpane'"
      >
        <template slot="toolbar">
          <el-button @click="refresh" type="success" icon="el-icon-refresh-right" class="ele-btn-icon" size="small">刷新 </el-button>
          <el-button @click="removeInstruction" type="danger" icon="el-icon-delete" class="ele-btn-icon" v-if="hasDelInstPermission" size="small">删除指令</el-button>
          <el-button @click="executeSelectedInst('PICK_OUT')" type="primary" icon="el-icon-_share" class="ele-btn-icon" v-if="hasExecInstPermission" size="small">取出托盘</el-button>
          <el-button @click="executeSelectedInst('IN')" type="primary" icon="el-icon-_share" class="ele-btn-icon" v-if="hasExecInstPermission" size="small">送入托盘</el-button>
          <el-button @click="doFinishOrCancel(5)" type="warning" icon="el-icon-lock" class="ele-btn-icon" v-if="hasManualInstPermission" size="small">标示完成</el-button>
          <el-button @click="doFinishOrCancel(7)" type="warning" icon="el-icon-unlock" class="ele-btn-icon" v-if="hasManualInstPermission" size="small">取消完成</el-button>
          <span style="position: relative; left: 600px; top: 2px">请选择出入库口</span>
          <!-- <el-button @click="showQRcodeDialog" type="success" icon="el-icon-search" class="ele-btn-icon" size="small">
            预览条码</el-button>
          <el-button @click="QRcodeCF" type="success" icon="el-icon-search" class="ele-btn-icon" size="small">拆分条码
          </el-button>
          <el-button @click="showQRcodeCFDialog" type="success" icon="el-icon-printer" class="ele-btn-icon"
            size="small">打印条码</el-button> -->
        </template>
        <template slot="toolkit">
          <crkk-select v-model="entrance" style="width: 210px; margin-right: 10px"></crkk-select>
          <!--  <crkk-select v-model="entrance" style="width: 210px; right: 25%;"></crkk-select> -->
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zt', row)"></span>
        </template>
        <template slot="hkzt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('hkzt', row)"></span>
        </template>
        <template slot="ckqrzt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('ckqrzt', row)"></span>
        </template>
        <template slot="xzt" slot-scope="{ row }">
          <span v-html="getxztCellRender('xzt', row)"></span>
        </template>

        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyInstPermission" @click="openEdit(row)">修改</el-link>
          <el-popconfirm class="ele-action" title="确定要删除此指令吗？" @confirm="removeOne(row)">
            <el-link type="danger" slot="reference" :underline="false" v-if="hasDelInstPermission" icon="el-icon-delete">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <el-dialog title="修改指令" :visible.sync="showEdit" width="300px" @closed="handleClose" :close-on-click-modal="false">
      <el-form ref="form" :model="form" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="24">
            <el-form-item label="库位号" prop="kwbh">
              <el-input v-model="form.kwbh" :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="托盘号" prop="tpbh">
              <el-input v-model="form.tpbh" :disabled="false" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="出库数量" prop="sl">
              <el-input v-model="form.sl" :disabled="false" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 增加订单-->
    <el-dialog :title="'预览条码信息'" :visible.sync="showQRcode" width="1400px" @closed="handleClose" :close-on-click-modal="false">
      <el-form ref="whereForm" :model="whereForm" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="5">
            <el-form-item label="条码号" prop="slr">
              <el-input v-model="whereForm.xtm" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="物料编码" prop="slr">
              <el-input v-model="whereForm.cpbh" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="批号" prop="slr">
              <el-input v-model="whereForm.lpxx" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-button type="primary" @click="selectCode" icon="el-icon-search" style="margin-left: 3%">搜索</el-button>
          </el-col>
        </el-row>

        <el-card :body-style="{ padding: '10px' }" header="条码信息" shadow="always">
          <el-form ref="formmx" :model="formmx" :rules="rules" label-width="100px" label-position="center" custom-class="ele-dialog-form"> </el-form>
          <el-col :span="24">
            <el-form-item label-width="0px" prop="mx">
              <el-table v-model="datasourceCode" :data="datasourceCode" size="mini" highlight-current-row border :height="height.height1">
                <el-table-column prop="ckdh" label="出库单号"></el-table-column>
                <el-table-column prop="xtm" label="条码编号"></el-table-column>
                <el-table-column prop="cpbh" label="产品编号"></el-table-column>
                <el-table-column prop="lpxx" label="批号"></el-table-column>
                <el-table-column prop="ysl" label="原数量"></el-table-column>
                <el-table-column prop="sl" label="数量"></el-table-column>
                <el-table-column prop="smsj" label="扫码时间"></el-table-column>
                <el-table-column prop="tpbh" label="托盘编号"></el-table-column>
                <el-table-column prop="kwbh" label="库位编号"> </el-table-column>
                <el-table-column label="操作" width="100">
                  <template slot-scope="scope">
                    <el-button type="danger" size="mini" icon="el-icon-delete" @click="handleAttributeRemove(scope.$index, scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
        </el-card>
      </el-form>
    </el-dialog>
    <ele-modal
      title="条码预览"
      :visible.sync="showQRCFcode"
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
  import { listckdmxzl, maintainCkzl, listckzltm, listckzltmcf, listckzltmcfs } from '@/api/cpckgl/cpckgl';
  import { numberReg } from 'ele-admin/packages/utils/validate';
  import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
  import { printPage } from 'ele-admin';
  import crkkSelect from '@/skcomponents/crkk-select.vue';
  const DEFAULT_FORM = {
    kwbh: undefined,
    tpbh: undefined,
    mxbh: undefined,
    sl: undefined,
    jlh: undefined,
    pzbh: undefined
  };
  export default {
    name: 'cpckzl',
    components: { EleQrCodeSvg, crkkSelect },
    props: {
      height: [String, Number, Object],
      // entrance: [String],
      hasDelInstPermission: Boolean,
      hasExecInstPermission: Boolean,
      hasManualInstPermission: Boolean,
      hasModifyInstPermission: Boolean,
      lx: [String],
      columns: {
        type: Array,
        default() {
          return [
            {
              columnKey: 'selection',
              type: 'selection',
              width: 40,
              align: 'center'
            },
            {
              columnKey: 'index',
              type: 'index',
              width: 35,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'pzbh',
              label: '出库单号',
              showOverflowTooltip: true,
              sortable: true
            },
            {
              prop: 'mxbh',
              label: '明细编号',
              showOverflowTooltip: true,
              sortable: true
            },
            {
              prop: 'cpbh',
              label: '物料编号',
              showOverflowTooltip: true,
              sortable: true
            },
            {
              prop: 'cpmc',
              label: '物料名称',
              showOverflowTooltip: true
            },
            {
              prop: 'lpxx',
              label: '批号',
              showOverflowTooltip: true
            },
            {
              prop: 'txm',
              label: '出库条码',
              showOverflowTooltip: true
            },
            {
              prop: 'ykcs',
              label: '库存数量',
              showOverflowTooltip: true
            },
            {
              prop: 'sl',
              label: '出库数量',
              showOverflowTooltip: true
            },
            {
              prop: 'kwbh',
              label: '库位编号',
              showOverflowTooltip: true
            },
            {
              prop: 'tpbh',
              label: '托盘编号',
              showOverflowTooltip: true
            },
            {
              prop: 'zt',
              label: '出库状态',
              showOverflowTooltip: true,
              slot: 'zt'
            },
            {
              prop: 'hkzt',
              label: '回库状态',
              showOverflowTooltip: true,
              slot: 'hkzt'
            },
            {
              prop: 'wcsj',
              label: '完成时间',
              showOverflowTooltip: true,
              formatter: (row, column, cellValue) => {
                return this.$util.toDateString(cellValue);
              }
            },
            {
              prop: 'zlbh',
              label: '指令号',
              showOverflowTooltip: true
            },
            {
              prop: 'ckqrzt',
              label: '确认状态',
              showOverflowTooltip: true,
              slot: 'ckqrzt'
            },
            {
              prop: 'ckqrsj',
              label: '确认时间',
              showOverflowTooltip: true,
              formatter: (row, column, cellValue) => {
                return this.$util.toDateString(cellValue);
              }
            },
            {
              prop: 'ckqrsl',
              label: '确认数量',
              showOverflowTooltip: true
            },
            {
              prop: 'tpcrk',
              label: '库口',
              showOverflowTooltip: true
            },
            {
              columnKey: 'action',
              label: '操作',
              width: 130,
              align: 'center',
              resizable: false,
              slot: 'action'
            }
          ];
        }
      }
    },
    updated() {
      this.$nextTick(() => {
        this.$refs.table.doLayout();
      });
    },
    data() {
      return {
        entrance: null,
        ckdxx: [], //关联的出库单信息
        form: { ...DEFAULT_FORM },
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        tableData: [], //表格内的数据
        loading: false,
        datasourceCode: [],
        size: 40,
        showQRCFcode: false,
        where: {},
        qrCodeArr: [],
        whereForm: {},
        showQRcode: false,
        formmx: {
          mxCpbh: undefined,
          mxCpmc: undefined,
          mxCpgg: undefined,
          mxsl: undefined,
          mxlpxx: undefined,
          mxbz: undefined,
          mxJldw: undefined,
          mxJzl: undefined
        },
        rules: {
          mxsl: [
            {
              required: true,
              pattern: numberReg,
              message: '输入正确的数字',
              trigger: 'blur'
            }
          ],
          mxCpbh: [
            {
              required: true,
              message: '请选择入库物料',
              trigger: 'blur'
            }
          ]
        }
      };
    },

    methods: {
      /* 表格数据源 */
      datasource({ where }) {
        if (JSON.stringify(where) != '{}') {
          return listckdmxzl({
            ...where,
            fields: this.createFields().toString() + ',jlh,ykcs'
          });
        } else {
          return [];
        }
      },
      setMXcpxx(value) {
        if (value != null) {
          this.formmx.mxCpbh = value.cpbh;
          this.formmx.mxCpmc = value.cpmc;
          this.formmx.mxCpgg = value.cpgg1;
          this.formmx.mxJldw = value.jldw;
          this.formmx.mxJzl = value.jzl;
          this.formmx.wzlb = value.wzlb;
        } else {
          this.formmx.mxCpbh = undefined;
          this.formmx.mxCpmc = undefined;
          this.formmx.mxCpgg = undefined;
          this.formmx.mxJldw = undefined;
          this.formmx.mxJzl = undefined;
          this.formmx.wzlb = undefined;
        }
      },
      handleCloseCodePrint() {
        this.qrCodeArr = [];
      },
      closeQRcodeDialog() {
        this.showQRCFcode = false;
      },
      print() {
        // console.log(this.$refs.printRef0[0].innerHTML)
        //获取后台数据。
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
      showQRcodeCFDialog() {
        if (this.selection.length === 0) {
          this.$message.warning('无指令信息');
        } else {
          let temp = [];
          if (this.selection.length > 0) {
            this.selection.map((d) => {
              temp.push(d.jlh);
            });
            listckzltmcfs({ jlh: temp })
              .then((list) => {
                let temp = JSON.parse(JSON.stringify(list.data));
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
              })
              .catch((e) => {
                this.$message.error(e.message);
              });
          }

          this.showQRCFcode = true;
        }
      },

      QRcodeCF() {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          //查询获取
          let temp = [];
          if (this.selection.length > 0) {
            this.selection.map((d) => {
              temp.push(d.jlh);
            });
            listckzltmcf({ jlh: temp })
              .then((msg) => {
                this.$message.success(msg);
                this.refresh();
              })
              .catch((e) => {
                this.$message.error(e.message);
              });
          }
        }
      },
      showQRcodeDialog() {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          //查询获取
          let temp = [];
          let temp1 = [];
          if (this.selection.length > 0) {
            this.selection.map((d) => {
              temp.push(d.pzbh);
              temp1.push(d.jlh);
            });
            listckzltm({ pzbh: temp, jlh: temp1, extra: '' })
              .then((list) => {
                this.datasourceCode = list.data;
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
              });
            this.showQRcode = true;
          }
        }
      },

      selectCode() {
        //查询获取
        let temp = [];
        let temp1 = [];
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(this.whereForm.xtm)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(xtm = '" + this.whereForm.xtm + "')";
          and = true;
          this.$delete(this.whereForm, 'xtm');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpbh = '" + this.whereForm.cpbh + "')";
          and = true;
          this.$delete(this.whereForm, 'cpbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(lpxx = '" + this.whereForm.lpxx + "')";
          and = true;
          this.$delete(this.whereForm, 'lpxx');
        }
        if (this.selection.length > 0) {
          this.selection.map((d) => {
            temp.push(d.pzbh);
            temp1.push(d.jlh);
          });
          listckzltm({ pzbh: temp, jlh: temp1, extra: extra })
            .then((list) => {
              this.datasourceCode = list.data;
            })
            .catch((e) => {
              this.authLoading = false;
              this.$message.error(e.message);
            });
        }
      },

      /* 刷新表格 */
      reload(where) {
        if (where === null) {
          this.$refs.table.reload({ where: {} });
        } else {
          this.$refs.table.reload({ where: where });
        }
      },
      /* 显示编辑 */
      openEdit(row) {
        this.current = JSON.parse(JSON.stringify(row));
        Object.assign(this.form, row);
        this.showEdit = true;
      },
      createFields() {
        let arry = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arry.push(item.prop);
          }
        });
        return arry;
      },
      handleClose() {
        this.form = { ...DEFAULT_FORM };
        this.$refs.form.resetFields();
        this.current = {};
      },
      dbSelected(row) {
        // Object.assign(this.form, row);
        // this.showEdit = true;
        // this.current = JSON.parse(JSON.stringify(row));
      },
      refresh() {
        this.$refs.table.reload();
      },
      getZlztCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        if (field === 'zt') {
          value = row.zt;
        } else if (field === 'hkzt') {
          value = row.hkzt;
        } else if (field === 'ckqrzt') {
          value = row.ckqrzt;
          if (value === '0') {
            color = 'white';
            label = '就绪';
          } else if (value === '1') {
            color = 'green';
            label = '完成';
          }
        }

        if (field != 'ckqrzt') {
          if (value === '0') {
            color = 'white';
            label = '就绪';
          } else if (value === '1') {
            color = '#DDAA00';
            label = '执行中';
          } else if (value === '2') {
            color = 'green';
            label = '完成';
          } else if (value === '3') {
            color = 'red';
            label = '满入';
          } else if (value === '4') {
            color = 'red';
            label = '空出';
          }
        }

        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + label + '</span><br/>';
        return temp;
      },

      getxztCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        value = row.xzt;
        if (field === 'xzt') {
          if (value === '0') {
            color = 'white';
            label = '就绪';
          } else if (value === '1') {
            color = '#DDAA00';
            label = '执行中';
          } else if (value === '2') {
            color = 'green';
            label = '完成';
          }
        }

        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + label + '</span><br/>';
        return temp;
      },
      handleSubmit() {
        let temp = this.form;
        temp.cksl = temp.sl;
        this.current.cksl = this.current.sl;
        this.loading = true;
        maintainCkzl({ data: [this.current, temp], type: 2 })
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.handleClose();
            this.refresh();
            this.showEdit = false;
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      removeInstruction() {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          try {
            this.selection.map((item) => {
              if (item.zt === '2') {
                throw new Error('指令已经完成,不能删除');
              }
            });
          } catch (e) {
            this.$message.error(e.message);
            return;
          }
          maintainCkzl({ data: this.selection, type: 3 })
            .then((msg) => {
              this.$message.success(msg);
              this.refresh();
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      removeOne(row) {
        if (row.zt === '2') {
          this.$message.error('指令已经完成,不能删除');
        } else {
          maintainCkzl({ data: [row], type: 3 })
            .then((msg) => {
              this.$message.success(msg);
              this.refresh();
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      //标示完成或者取消完成
      doFinishOrCancel(lx) {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          const loading = this.$loading({ lock: true });
          let temp = [];
          this.selection.map((item) => {
            if (temp.indexOf(item.zlbh) < 0) {
              temp.push(item.zlbh);
            }
          });
          maintainCkzl({ data: temp, type: lx, table: 'cprkzl' })
            .then((msg) => {
              loading.close();
              this.$message.success(msg);
              this.refresh();
            })
            .catch((e) => {
              loading.close();
              this.$message.error(e.message);
            });
        }
      },
      executeSelectedInst(lx) {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else if (this.ckdxx.length === 0) {
          this.$message.warning('未找到出库单信息');
        } else {
          const loading = this.$loading({ lock: true });
          let temp = [];
          let statusField = 'zt';
          let instType = '入库';
          let para = [];
          try {
            this.selection.map((item) => {
              if (item.zt === '2') {
                throw new Error('出库指令已经完成');
              }
              if (temp.indexOf(item.zlbh) < 0) {
                let fromKwbh = '';
                let toKwbh = '';
                let 限定出库口 = '';
                if (lx === 'PICK_OUT') {
                  fromKwbh = item.kwbh;
                  instType = '整盘出库';
                  this.ckdxx.forEach((element) => {
                    //判断一下，当前库口与WMS库口
                    if (element.sflz === 0 && element.ckdh === item.pzbh) {
                      instType = '拣选出库';
                    }

                    限定出库口 = element.限定出库口;
                  });
                  if (instType === '整盘出库') {
                    //判断出库指令是否整盘出库
                    if (item.sl != item.ykcs) {
                      instType = '拣选出库';
                    }
                  }
                } else {
                  //送入托盘
                  toKwbh = item.kwbh;
                  statusField = 'hkzt';
                }

                let data = {
                  table: 'ckzl',
                  statusColumn: statusField,
                  ckdm: item.ckmc,
                  no: item.zlbh,
                  carrier: item.tpbh,
                  type: instType,
                  from: fromKwbh,
                  to: toKwbh,
                  producer: this.entrance,
                  限定出库口: 限定出库口
                };
                para.push(data);
                temp.push(item.zlbh);
              }
            });
          } catch (e) {
            this.$message.error(e.message);
            loading.close();
            return;
          }
          let zl = {
            data: temp,
            type: 100,
            table: 'ckzl',
            entrance: this.entrance,
            inst: para
          };
          maintainCkzl(zl)
            .then(() => {
              this.refresh();
              loading.close();
            })
            .catch((e) => {
              loading.close();
              this.$message.error(e.message);
            });
        }
      },
      setCkdxx(para) {
        this.ckdxx = para;
      },
      done(res) {
        this.tableData = res.data;
        this.$refs.table.setCurrentRow(res.data[0]);
      }
    }
  };
</script>

<style scoped></style>
<style>
  .itemTrading .el-table {
    overflow: auto;
  }
</style>

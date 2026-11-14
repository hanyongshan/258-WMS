<template>
  <div>
    <splitpanes class="default-theme" horizontal @resize="updatePaneSize" :style="{ height: heiht + 'px' }">
      <pane :size="paneSize1">
        <div class="demo-icon-header ele-bg-white">
          <rkd-pane
            @selection-change="selectionChangeRkd"
            @current-change="currentChangeRkd"
            @generateIntruction="generateIntruction"
            :generateIntructionEnable="hasmx"
            :rkdMxxx="rkdMxxx"
            :hasAddPermission="hasAddPermission"
            :hasGenPermission="hasGenPermission"
            :hasFinishPermission="hasFinishPermission"
            :hasUncheckPermission="hasUncheckPermission"
            :hasQueryPermission="hasQueryPermission"
            :hasPrintPermission="hasPrintPermission"
            :hasCreateCodePermission="hasCreateCodePermission"
            :hasModifyPermission="hasModifyPermission"
            :hasDeletePermission="hasDeletePermission"
            :lx="djlx"
            :columns="cprkdColumns"
            ref="rkd"
            :height="rkdStyle"
            :defaultFilter="defaultFilter"
            :cpkcxx_sfzc="cpkcxx_sfzc"
            style="margin-top: -20px; margin-left: -15px; margin-right: -15px; margin-bottom: 0px"
          >
            <template slot="rkdappend">
              <slot name="rkdappend" />
            </template>
          </rkd-pane>
        </div>
      </pane>
      <pane :size="paneSize2">
        <div class="demo-icon-header ele-bg-white">
          <el-tabs v-model="activeName" @tab-click="handleClick" style="margin-top: 0px; margin-left: 5px; margin-right: -15px">
            <el-tab-pane label="物资汇总" name="first" :key="'first'">
              <rkd-mx-pane
                ref="rkdmx"
                :height="rkdStyle"
                style="margin-top: -30px; margin-left: -19px; margin-right: -15px"
                @mxselection-change="selectionChangeRkdmx"
                @mxdata-change="mxdataChanged"
                :columns="cprkdmxColumns"
                @current-change="currentChangeRkdMX"
                :lx="djlx"
              ></rkd-mx-pane>
            </el-tab-pane>
            <el-tab-pane label="库位操作指令" name="second" :key="'second'" v-if="hasZlPane">
              <rkzl-pane
                ref="rkzl"
                :height="rkdStyle"
                style="margin-top: -30px; margin-left: -19px; margin-right: -15px"
                :entrance="entrance"
                :hasDelInstPermission="hasDelInstPermission"
                :hasExecInstPermission="hasExecInstPermission"
                :hasManualInstPermission="hasManualInstPermission"
                :hasModifyInstPermission="hasModifyInstPermission"
                :lx="djlx"
              ></rkzl-pane>
            </el-tab-pane>
          </el-tabs>
        </div>
      </pane>
    </splitpanes>
    <!--入库库位安排-->
    <el-dialog title="安排库位" :visible.sync="showEdit" width="1200px" fullscreen @closed="handleClose" :close-on-click-modal="false">
      <ele-pro-table
        :datasource="drkxData"
        :columns="columns"
        sub-title="待入库项"
        :need-page="false"
        :toolkit="[]"
        class="contentrkMain"
        highlight-current-row
        @update:current="currentChange"
        height="220px"
        size="mini"
      >
      </ele-pro-table>
      <el-form ref="form" :model="form" label-width="100px" label-position="center" custom-class="ele-dialog-form" :rules="rules">
        <el-row :gutter="2">
          <el-col :span="12">
            <ele-pro-table
              :datasource="yzrData"
              :columns="zrxxColumns"
              sub-title="新装入的物料信息"
              :need-page="false"
              :toolkit="[]"
              highlight-current-row
              height="200px"
              size="mini"
              @update:current="yzrcurrentChange"
            >
              <template slot="toolkit">
                <el-input v-model="form.frsl" placeholder="放入数量" :style="{ width: '90px', paddingRight: '10px' }" oninput="value=value.replace(/[^0-9.]/g,'')" />
                <el-button type="primary" size="small" @click="handleAttributeAdd" :disabled="form.row === undefined">装入 </el-button>
                <el-button type="danger" size="small" @click="handleAttributeRemove" :disabled="yzrData.length === 0">删除 </el-button>
              </template>
            </ele-pro-table>
          </el-col>
          <el-col :span="12">
            <ele-pro-table
              :datasource="kwykcxxData"
              :columns="kwkcColumns"
              sub-title="库位原库存信息"
              :need-page="false"
              :toolkit="[]"
              highlight-current-row
              height="220px"
              size="mini"
            ></ele-pro-table>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="20">
            <ele-pro-table
              :datasource="handletqkrkw"
              :columns="kwxxColumns"
              sub-title="库位提取"
              :need-page="true"
              :toolkit="[]"
              highlight-current-row
              height="200px"
              ref="kwtqtable"
              @done="done"
              size="mini"
              @update:current="krkwxxcurrentChange"
            >
              <template slot="toolkit">
                <el-input v-model="form.kwbh" placeholder="库位编号" :style="{ width: '150px', paddingRight: '10px' }" :clearable="true" />
                <el-input v-model="form.cxtp" placeholder="托盘号" :style="{ width: '150px', paddingRight: '10px' }" :clearable="true" />
                <el-select v-model="form.kwzt" :style="{ width: '200px', paddingRight: '10px' }" placeholder="筛选库位">
                  <el-option v-for="state in kwztOptions" :key="state.dm" :value="state.dm" :label="state.mc" />
                </el-select>
                <el-select v-model="form.kwlx" :style="{ width: '110px' }" placeholder="库位类型">
                  <el-option v-for="state in kwlxOptions" :key="state.dm" :value="state.dm" :label="state.mc" />
                </el-select>
              </template>
            </ele-pro-table>
          </el-col>
          <el-col :span="3">
            <el-row :style="{ paddingTop: '10px' }">
              <el-col :span="3">
                <el-button type="primary" @click="cliktqkrkw" :style="{ width: '130px', height: '35px' }">提取可入库位 </el-button>
              </el-col>
            </el-row>
            <el-row :style="{ paddingTop: '10px' }">
              <el-col :span="3">
                <el-form-item label-width="0">
                  <crkk-select v-model="form.entrance" :style="{ width: '130px', height: '35px' }"></crkk-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :style="{ paddingTop: '10px' }">
              <el-col :span="3">
                <el-button type="warning" @click="takeOutPallete" :style="{ width: '130px', height: '35px' }" :disabled="!this.form.kwxxrow">取出托盘</el-button>
              </el-col>
            </el-row>
            <el-row :style="{ paddingTop: '10px' }">
              <el-col :span="3">
                <el-form-item label-width="15px" label=" " prop="tpbh">
                  <el-input v-model="form.tpbh" placeholder="托盘号" :style="{ width: '115px' }" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { Splitpanes, Pane } from 'splitpanes';
  import rkdPane from '@/skcomponents/rkdPane.vue';
  import rkdMxPane from '@/skcomponents/rkdMxPane.vue';
  import rkzlPane from '@/skcomponents/rkzlPane.vue';
  import crkkSelect from '@/skcomponents/crkk-select.vue';
  import 'splitpanes/dist/splitpanes.css';
  import { listSqlData, listSqlDataWithPage } from '@/api/common/simpleData';
  import { genCprkzl, maintainCprkzl } from '@/api/cprkgl/cprkgl';
  import { integerReg } from 'ele-admin/lib/utils/validate';
  import { string } from 'mathjs';
  export default {
    name: 'split_pane_page',
    components: { Splitpanes, Pane, rkdPane, rkdMxPane, rkzlPane, crkkSelect },
    created() {
      if (this.$getJbjs() === 2) {
        //只能看到自己创建的单据
        if (this.defaultFilter.length > 0) {
          this.defaultFilter += ' AND yhm=' + "'" + this.$store.state.user.info.username + "'";
        } else {
          this.defaultFilter += ' yhm=' + "'" + this.$store.state.user.info.username + "'";
        }
      }
    },
    props: {
      djlx: [String],
      hasZlPane: {
        type: Boolean,
        default: true
      },
      cprkdColumns: Array,
      cprkdmxColumns: Array,
      hasAddPermission: Boolean,
      hasGenPermission: Boolean,
      hasFinishPermission: Boolean,
      hasUncheckPermission: Boolean,
      hasQueryPermission: Boolean,
      hasPrintPermission: Boolean,
      hasCreateCodePermission: Boolean,
      hasModifyPermission: Boolean,
      hasDeletePermission: Boolean,
      hasDelInstPermission: Boolean,
      hasExecInstPermission: Boolean,
      hasManualInstPermission: Boolean,
      hasModifyInstPermission: Boolean,
      cpkcxx_sfzc: String
    },
    data() {
      return {
        rules: {
          tpbh: [
            {
              required: true,
              message: '请输入',
              trigger: 'blur'
            }
          ]
        },
        defaultFilter: '',
        //单据的出入库口
        crkk: undefined,
        entrance: null,
        rkdSelection: [],
        hasmx: false,
        form: { frsl: undefined, row: undefined, tpbh: '', kwlx: undefined, kwzt: undefined, yzrrow: undefined, kwxxrow: undefined, kwbh: undefined, cxtp: undefined },
        //待入库信息
        drkxData: [],
        //已装入托盘物料明细信息
        yzrData: [],
        //库位原库存信息
        kwykcxxData: [],
        //可入库位数据信息
        krkwxxData: [],
        kkxxOptions: [
          { dm: '1001', mc: '1001' },
          { dm: '1002', mc: '1002' },
          { dm: '1003', mc: '1003' }
        ],
        kwztOptions: [
          { dm: 'NULL', mc: '扫托盘条码后自动确定' },
          { dm: 'M', mc: '存放同一物资库位' },
          { dm: 'T', mc: '存放空盘库位' },
          { dm: '0', mc: '空库位' },
          { dm: '', mc: '无限制' }
        ],
        kwlxOptions: [
          { dm: '0', mc: '常规库位' },
          { dm: '1', mc: '虚拟库位' }
        ],
        showEdit: false,
        activeName: 'first',
        isChildUpdate1: true,
        isChildUpdate2: false,
        paneSize1: 50,
        paneSize2: 50,
        heiht: 820,
        topScrollHeightObj1: {
          maxHeight: 420 + 'px',
          tableHeight: 380 + 'px',
          // maxWidth : 1000+'px',
          overflow: 'auto',
          whiteSpace: 'nowrap'
        },
        topScrollHeightObj2: {
          maxHeight: 420 + 'px',
          overflow: 'auto'
        },
        rkdStyle: { height: 400 + 'px', overflowY: 'auto', overflowX: 'hidden', height1: 400 + 'px', height2: 350 + 'px' },
        //待入库信息
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 35,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'ysdh',
            label: '入库单号',
            showOverflowTooltip: true,
            sortable: 'custom'
          },
          {
            prop: 'mxbh',
            label: '明细编号',
            showOverflowTooltip: true,
            sortable: 'custom'
          },
          {
            prop: 'cpbh',
            label: '品号',
            showOverflowTooltip: true,
            sortable: 'custom'
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true
          },
          {
            prop: 'pmh',
            label: '序列号',
            showOverflowTooltip: true
          },
          // {
          //   prop: 'cpgg2',
          //   label: '物料材质',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'cpgg3',
          //   label: '品牌',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'jldw',
          //   label: '计量单位',
          //   showOverflowTooltip: true,
          // },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'wapsl',
            label: '未安排数量(KG)',
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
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
        ],
        //装入
        zrxxColumns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 35,
            align: 'center'
          },
          {
            prop: 'mxbh',
            label: '明细编号',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '料号',
            showOverflowTooltip: true
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true
          },
          // {
          //   prop: 'pmh',
          //   label: '序列号',
          //   showOverflowTooltip: true,
          // },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'sl',
            label: '重量(KG)',
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true
          }
        ],
        //库位库存
        kwkcColumns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 40,
            align: 'center'
          },
          {
            prop: 'cpbh',
            label: '料号',
            showOverflowTooltip: true
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true
          },
          {
            prop: 'sl',
            label: '重量(KG)',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'gydw',
            label: '供应单位',
            showOverflowTooltip: true
          },
          {
            prop: 'rksj',
            label: '入库时间',
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true
          }
        ],
        //可入库位筛选
        kwxxColumns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 50,
            align: 'center'
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            showOverflowTooltip: true
          },
          {
            prop: 'zsl',
            label: '库存数',
            showOverflowTooltip: true
          },
          {
            prop: 'kp',
            label: '空盘?',
            formatter: (row, column, cellValue) => {
              return ['否', '是'][cellValue];
            }
          },
          {
            prop: 'qc',
            label: '已取出？'
          },
          {
            prop: 'ckk',
            label: '取出口',
            showOverflowTooltip: true
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            showOverflowTooltip: true
          }
        ],
        rkdMxxx: []
      };
    },
    methods: {
      updatePaneSize(e) {
        this.paneSize1 = Math.round(e[0]['size']);
        this.paneSize2 = Math.round(e[1]['size']);
        let temp1 = (this.heiht * this.paneSize1) / 100;
        this.topScrollHeightObj1.maxHeight = temp1 + 'px';
        let temp11 = temp1 - 120;
        this.rkdStyle.height1 = temp11 + 'px';
        let temp2 = (this.heiht * this.paneSize2) / 100;
        let temp22 = temp2 - 120;
        this.rkdStyle.height2 = temp22 + 'px';
        this.topScrollHeightObj2.maxHeight = temp2 + 'px';
      },
      handleClick(tab) {
        if (tab.name == 'first') {
          this.isChildUpdate1 = true;
          this.isChildUpdate2 = false;
          this.$refs.rkdmx.reload(); //重新加载明细
        } else if (tab.name == 'second') {
          this.isChildUpdate1 = false;
          this.isChildUpdate2 = true;
          this.$refs.rkzl.reload(); //重新加载明细
        }
      },
      selectionChangeRkd(selection) {
        this.rkdSelection = selection;
        let temp = [];
        let rkdxx = [];
        if (selection.length > 0) {
          selection.map((d) => {
            temp.push(d.ysdh);
            rkdxx.push({ ysdh: d.ysdh, sflz: d.sflz });
          });
          this.$refs.rkdmx.reload({ ysdh: temp });
          this.activeName = 'first';
          if (this.hasZlPane) {
            this.$refs.rkzl.setRkdxx(rkdxx); //设置入库指令的单据信息
          }
        } else {
          this.$refs.rkd.reload();
        }
      },
      currentChangeRkd(row) {
        if (row === null) {
          this.$refs.rkdmx.reload(null);
          let rkdxx = [];
          if (this.hasZlPane) {
            this.$refs.rkzl.setRkdxx(rkdxx); //设置指令的单据信息
          }
        } else {
          let temp = [];
          let rkdxx = [];
          temp.push(row.ysdh);
          rkdxx.push({ ysdh: row.ysdh, sflz: row.sflz });
          this.$refs.rkdmx.reload({ ysdh: temp });
          this.activeName = 'first';
          if (this.hasZlPane) {
            this.$refs.rkzl.setRkdxx(rkdxx); //设置入库指令的单据信息
          }
        }
      },
      selectionChangeRkdmx(selection) {
        let temp = [];
        selection.map((d) => {
          temp.push(d.mxbh);
        });
        if (temp.length > 0) {
          if (this.hasZlPane) {
            this.$refs.rkzl.reload({ mxbh: temp });
          }
        }
      },
      currentChangeRkdMX(row) {
        if (row === null) {
          this.$refs.rkzl.reload(null);
        } else {
          let temp = [];
          temp.push(row.mxbh);
          if (temp.length > 0) {
            if (this.hasZlPane) {
              this.$refs.rkzl.reload({ mxbh: temp });
            }
          }
        }
      },
      mxdataChanged(boolean) {
        this.hasmx = boolean;
        // this.$refs.rkd.setRkdMxxx()
        this.rkdMxxx = this.$refs.rkdmx.getTabledata(); //设置入库指令的单据信息
      },
      generateIntruction() {
        this.showEdit = true;
        let temp = [];
        this.$refs.rkdmx.getTabledata().forEach((item) => {
          if (item.wapsl > 0) {
            temp.push(JSON.parse(JSON.stringify(item)));
          }
        });
        this.drkxData = temp;
      },
      handleSubmit() {
        this.$refs['form'].validate((valid) => {
          if (!valid) {
            return false;
          }
          if (this.yzrData.length != 0) {
            this.yzrData.map((v) => {
              this.$set(v, 'tpbh', this.form.tpbh);
              this.$set(v, 'ckdm', 'LTCK');
              this.$set(v, 'kwbh', this.form.kwxxrow?.kwbh);
              this.$set(v, 'ykcs', this.form.kwxxrow?.zsl);
            });
            const loading = this.$loading({ lock: true });
            genCprkzl({ data: this.yzrData })
              .then((res) => {
                loading.close();
                this.$refs.rkdmx.reload();
                this.$message({ type: 'success', message: res });
                this.showEdit = false;
                this.handleClose();
              })
              .catch((e) => {
                loading.close();
                this.$message.error(e.message);
              });
          } else {
            this.$message.warning('请先装入物料');
          }
        });
      },
      /**
       * 取消和关闭对话框会调用这个方法 提交完成
       */
      handleClose() {
        this.drkxData = [];
        this.yzrData = [];
        this.kwykcxxData = [];
        this.krkwxxData = [];
        this.form.frsl = undefined;
        this.form.row = undefined;
        this.form.tpbh = undefined;
        this.form.kwlx = undefined;
        this.form.kwzt = undefined;
        this.form.yzrrow = undefined;
        this.form.kwxxrow = undefined;
      },
      /**
       * 待入库项当前行发生改变
       * @param {*} row
       */
      currentChange(row) {
        if (row) {
          this.form.frsl = row.wapsl;
          this.form.row = row;
        }
      },
      /**
       * 已装入的表格，当前行发生变化
       * @param {*} row
       */
      yzrcurrentChange(row) {
        this.form.yzrrow = row;
      },
      /**
       * 组盘删除已加入项
       */
      handleAttributeRemove() {
        if (this.form.yzrrow) {
          this.drkxData.map((v) => {
            if (v.mxbh === this.form.yzrrow.mxbh && v.cpbh === this.form.yzrrow.cpbh && v.lpxx === this.form.yzrrow.lpxx) {
              let temp = v.wapsl;
              v.wapsl = +temp + +this.form.yzrrow.sl;
            }
          });
          this.yzrData.splice(this.yzrData.indexOf(this.form.yzrrow), 1);
        } else {
          this.$message.warning('请先选择需要删除的明细');
        }
      },
      /**
       * 组盘增加新装入明细
       */
      handleAttributeAdd() {
        let found = false;
        this.yzrData.map((v) => {
          if (v.ysdh === this.form.row.ysdh && v.mxbh === this.form.row.mxbh && v.cpbh === this.form.row.cpbh && v.lpxx === this.form.row.lpxx) {
            found = true;
          }
        });
        if (found) {
          this.$message.error('已装入该物料');
          return;
        }
        if (this.form.row.wapsl - this.form.frsl >= 0 && this.form.frsl > 0) {
          Object.assign(this.form.row, { sl: this.form.frsl });
          let temp = this.form.row.wapsl;
          this.form.row.wapsl = temp - this.form.frsl;
          this.yzrData.push(this.form.row);

          this.drkxData.map((v) => {
            if (v.ysdh === this.form.row.ysdh && v.mxbh === this.form.row.mxbh && v.cpbh === this.form.row.cpbh && v.lpxx === this.form.row.lpxx) {
              v.wapsl = this.form.row.wapsl;
            }
          });
        } else {
          this.$message.error('放入数量不能多于未安排数量且不能为0');
        }
      },
      cliktqkrkw() {
        this.$refs.kwtqtable.reload();
      },
      done(res) {
        this.krkwxxData = res.data;
      },
      handletqkrkw({ page, limit }) {
        let sql =
          "SELECT kwbh,zsl,CASE WHEN sfwzzl='T' THEN 1 ELSE 0 END kp,CASE WHEN zsl>0 THEN '否' ELSE '不用取' END qc,NULL,tpbh,NULL,xnkw" +
          ",COUNT(*) OVER(PARTITION BY '') AS total FROM kwjbxx A " +
          'WHERE sfyx=1 AND (sfsd=0) ';
        if (this.form.kwlx != undefined) {
          sql += 'AND xnkw=' + this.form.kwlx;
        }
        if (this.form.kwbh != undefined && this.form.kwbh != '') {
          sql += 'AND kwbh=' + "'" + this.form.kwbh + "'";
        }
        if (this.form.cxtp != undefined && this.form.cxtp != '') {
          sql += 'AND tpbh=' + "'" + this.form.cxtp + "'";
        }
        if (this.form.kwzt != undefined) {
          if (this.form.kwzt === 'NULL') {
            sql += 'AND 1=2 ';
          } else if (this.form.kwzt === 'M') {
            if (this.yzrData.length > 0) {
              sql += '\nAND EXISTS(SELECT 2 FROM cpkcxx K\nWHERE K.ckmc=A.ckmc';
              sql += '\nAND K.kwbh=A.kwbh';
              sql += '\nAND (cpbh IN(';
              this.yzrData.forEach((v, index) => {
                sql += "'";
                sql += v.cpbh;
                sql += "'";
                if (index != this.yzrData.length - 1) {
                  sql += ',';
                }
              });
              sql += '))';
              sql += ')';
            }
          } else if (this.form.kwzt === '0') {
            sql += '\nAND ';
            sql += 'zsl=0';
          } else if (this.form.kwzt === 'T') {
            sql += '\nAND ';
            sql += "zsl>0 AND sfwzzl='T'";
          }
        }
        sql += " AND (zlzt IS NULL OR zlzt='2') ";
        sql += 'ORDER BY zsl,storeDist,pai';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        return listSqlDataWithPage({ sql });
      },
      /**
       * 入库库位，当前行发生变化
       * @param {*} row
       */
      krkwxxcurrentChange(row) {
        //无记录时this.form.kwxxrow 为null
        this.form.kwxxrow = row;
        if (this.form.kwxxrow) {
          let sql = "select cpbh,cpmc,sl,lpxx,gydw,rksj,bz from cpkcxx where kwbh='" + row.kwbh + "'";
          listSqlData({ sql })
            .then((res) => {
              this.kwykcxxData = res;
              this.form.tpbh = this.form.kwxxrow.tpbh;
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      //取出托盘
      takeOutPallete() {
        if (this.form.kwxxrow) {
          // if(this.form.kwxxrow.xnkw === '1')
          // {
          //   this.$message.error('虚拟库位不需要下发任务');
          //   return
          // }
          const loading = this.$loading({ lock: true });
          maintainCprkzl({
            data: [this.form.kwxxrow],
            type: 200,
            kpbj: this.form.kwxxrow.kp,
            producer: this.form.entrance,
            ckdm: 'LTCK'
          })
            .then((msg) => {
              this.$message.success(msg);
              loading.close();
            })
            .catch((e) => {
              loading.close();
              this.$message.error(e.message);
            });
        }
      },
      reloadRkd() {
        this.$refs.rkd.reload();
      }
    }
  };
</script>
<style lang="scss">
  .splitpanes {
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  }

  .splitpanes--vertical > .splitpanes__splitter {
    min-width: 3px;
    background: linear-gradient(90deg, #ccc, #111);
  }

  .splitpanes--horizontal > .splitpanes__splitter {
    min-height: 3px;
    background: linear-gradient(45deg, #ccc, #111);
    //  background-image: linear-gradient(to bottom right, red , yellow);
  }

  .contentrkMain tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="ysdh+mxbh"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        :selection.sync="selection"
        @update:selection="selectionChange"
        @update:current="currentChange"
        @done="done"
        :height="height.height1"
        highlight-current-row
        :current.sync="current"
        size="mini"
        border
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button @click="showQueryDialog" type="success" icon="el-icon-search" class="ele-btn-icon" v-if="hasQueryPermission" size="small">查询</el-button>
          <el-button @click="showQRcodeDialog" type="success" icon="el-icon-printer" class="ele-btn-icon" v-if="hasPrintPermission" size="small" :disabled="!generateIntructionEnable"
            >打印条码</el-button
          >
          <el-button @click="updateCode" type="success" icon="el-icon-printer" class="ele-btn-icon" size="small">重置条码</el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>
        <template slot="zl" slot-scope="{ row }">
          <span v-html="getCellRender('zl', row)"></span>
        </template>
        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyPermission" @click="openEdit(row)" :disabled="row.zt == 1">修改</el-link>

          <el-popconfirm class="ele-action" title="确定要删除此单据吗？" @confirm="doDelete(row)" v-if="row.zt != 1">
            <el-link type="danger" slot="reference" :underline="false" v-if="hasDeletePermission" icon="el-icon-delete" :disabled="row.zt == 1">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>

    <!-- 增加订单-->
    <el-dialog :title="isUpdate ? '修改单据' : '增加单据'" :visible.sync="showEdit" width="1400px" @closed="handleClose" :close-on-click-modal="false">
      <el-form ref="form" :model="form" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="6">
            <el-form-item label="入库日期" prop="ysrq">
              <el-date-picker v-model="form.ysrq" suffix-icon="el-icon-date" type="date" placeholder="选择日期" value-format="yyyy-MM-dd" :clearable="false"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="入库单号" prop="ysdh">
              <el-input v-model="form.ysdh" :disabled="true" placeholder="自动编号" />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="是否蓝字" prop="sflz">
              <el-select v-model="form.sflz">
                <el-option v-for="state in sflzOptions" :key="state.dm" :value="state.dm" :label="state.mc" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="质量状态" prop="zl">
              <el-select v-model="form.zl">
                <el-option v-for="state in zlztOptions" :key="state.dm" :value="state.dm" :label="state.mc" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="制单人" prop="yhm">
              <el-input v-model="form.yhm" :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">
            <el-form-item label="供货商" prop="ghs">
              <el-input v-model="form.ghs" :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <ghs-select @change="setFormGhs" ref="ghs"></ghs-select>
          </el-col>
          <el-col :span="5">
            <el-form-item label="收料人" prop="slr">
              <el-input v-model="form.slr" />
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label="仓库名称" prop="ckbh">
              <el-input v-model="form.ckbh" :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="备注" style="margin-left: 0px" prop="bz">
              <el-input v-model="form.bz" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-card :body-style="{ padding: '10px' }" header="明细" shadow="always">
          <el-form ref="formmx" :model="formmx" :rules="rules" label-width="100px" label-position="center" custom-class="ele-dialog-form">
            <el-row>
              <el-col :span="5">
                <el-form-item label="物料信息" prop="mxCpbh">
                  <el-input v-model="formmx.mxCpbh" :disabled="true" />
                </el-form-item>
              </el-col>
              <el-col :span="10">
                <cpxx-select @change="setMXcpxx" ref="cpxx"></cpxx-select>
              </el-col>
              <el-col :span="2">
                <el-button style="float: right" type="primary" size="small" @click="handleAttributeAdd">添加明细</el-button>
              </el-col>
            </el-row>
            <el-row :style="{ padding: '10px' }">
              <el-col :span="7">
                <el-form-item label="批次" prop="mxlpxx">
                  <el-input v-model="formmx.mxlpxx" />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item label="数量" prop="mxsl">
                  <el-input v-model="formmx.mxsl" />
                </el-form-item>
              </el-col>
              <el-col :span="11">
                <el-form-item label="明细备注" prop="mxbz">
                  <el-input v-model="formmx.mxbz" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <el-col :span="24">
            <el-form-item label-width="0px" prop="mx">
              <el-table v-model="form.mx" :data="form.mx" size="mini" highlight-current-row border :height="height.height1">
                <el-table-column prop="mxbh" label="编号"></el-table-column>
                <el-table-column prop="cpbh" label="物料编码"></el-table-column>
                <el-table-column prop="cpmc" label="物料名称"></el-table-column>
                <el-table-column prop="cpgg1" label="规格"></el-table-column>
                <el-table-column prop="jldw" label="计量单位"></el-table-column>
                <el-table-column prop="wzlb" label="类别"></el-table-column>
                <el-table-column prop="lpxx" label="批号">
                  <template slot-scope="{ row }">
                    <template v-if="row.edit">
                      <el-input v-model="row.lpxx" class="edit-input" size="mini" />
                      <el-button class="cancel-btn" size="mini" icon="el-icon-refresh" type="warning" @click="cancelEdit(row)">取消</el-button>
                    </template>
                    <span v-else>{{ row.lpxx }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="rksl" label="应收数量">
                  <template slot-scope="scope">
                    <template v-if="scope.row.edit">
                      <el-input v-model="scope.row.rksl" class="edit-input" size="mini" oninput="value=value.replace(/[^0-9.]/g,'')" />
                      <el-button class="cancel-btn" size="mini" icon="el-icon-refresh" type="warning" @click="cancelEditSL(scope.row)">取消</el-button>
                    </template>
                    <span v-else>{{ scope.row.rksl }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="bz" label="备注">
                  <template slot-scope="scope">
                    <template v-if="scope.row.edit">
                      <el-input v-model="scope.row.bz" class="edit-input" size="mini" />
                      <el-button class="cancel-btn" size="mini" icon="el-icon-refresh" type="warning" @click="cancelEditBZ(scope.row)">取消</el-button>
                    </template>
                    <span v-else>{{ scope.row.bz }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="150">
                  <template slot-scope="scope">
                    <el-button type="danger" icon="el-icon-minus" size="mini" circle @click="handleAttributeRemove(scope.$index, scope.row)" />
                    <el-button v-if="scope.row.edit" type="success" size="mini" icon="el-icon-circle-check-outline" @click="confirmEdit(scope.row)">确认</el-button>
                    <el-button v-else type="primary" size="mini" icon="el-icon-edit" @click="scope.row.edit = !scope.row.edit">修改</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
        </el-card>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="检索" :visible.sync="showQuery" width="760px" @closed="handleQueryClose" :close-on-click-modal="false">
      <el-form ref="whereForm" :model="whereForm" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="12">
            <el-form-item label="入库单号" prop="ysdh">
              <el-input v-model="whereForm.ysdh" :clearable="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="明细编号" prop="mxbh">
              <el-input v-model="whereForm.mxbh" :clearable="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="生产厂商" prop="ghs">
              <el-input v-model="whereForm.ghs" :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <ghs-select @change="setFormGhs" ref="ghs"></ghs-select>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="ERP单据号" prop="djbh">
              <el-input v-model="whereForm.djbh" :clearable="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="ERP明细编号" prop="erpmxbh">
              <el-input v-model="whereForm.erpmxbh" :clearable="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="入库日期" prop="ysrq">
              <el-date-picker
                v-model="whereForm.ysrq"
                suffix-icon="el-icon-date"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
                :clearable="true"
                :picker-options="pickerOptions2"
                >></el-date-picker
              >
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="生成时间" prop="scsj">
              <el-date-picker
                v-model="whereForm.scsj"
                suffix-icon="el-icon-date"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="时间"
                value-format="yyyy-MM-dd HH:mm"
                :clearable="true"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="物料编号" prop="cpbh">
              <el-input v-model="whereForm.cpbh" :clearable="true" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="批号" prop="lpxx">
              <el-input v-model="whereForm.lpxx" :clearable="true" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleQuery" :loading="loading">确 定</el-button>
        <el-button @click="showQuery = false">取 消</el-button>
        <el-button @click="handleQueryClose">重置</el-button>
      </div>
    </el-dialog>

    <ele-modal
      title="'条码预览'"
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
  import { addCprkd, listrkdmx, finishRkd, modifyOrdeleteRkd, modifyOrdeleteRkdMX } from '@/api/cprkgl/cprkgl';
  import { listcpprkd, resetTmxx } from '@/api/cppdy/dygl';
  import ghsSelect from './ghs-select.vue';
  import cpxxSelect from './cpxx-select.vue';
  import { numberReg } from 'ele-admin/packages/utils/validate';
  import { listDmMc } from '@/api/common/simpleData';
  import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
  import { printPage } from 'ele-admin';

  const DEFAULT_FORM = {
    ysdh: undefined,
    ysrq: undefined,
    slr: undefined,
    zl: '2',
    sflz: '1',
    ckbh: 'LTCK',
    ghs: undefined,
    bz: undefined,
    yhm: undefined,
    mx: []
  };
  const DEFAULT_SEARCH_FORM = {
    zt: '0',
    ysdh: undefined,
    djbh: undefined,
    yhm: undefined,
    ghs: undefined,
    bz: undefined,
    ysrq: undefined,
    shsj: undefined,
    cpbh: undefined,
    cpgg1: undefined,
    cpgg2: undefined,
    cpmc: undefined,
    lpxx: undefined
  };
  export default {
    name: 'Department',
    components: { ghsSelect, cpxxSelect, EleQrCodeSvg },
    props: {
      height: [String, Number, Object],
      generateIntructionEnable: [Boolean],
      rkdMxxx: [], //入库单明细数据
      rkdMxxxselect: [],
      lx: [String],
      hasAddPermission: Boolean,
      hasGenPermission: Boolean,
      hasFinishPermission: Boolean,
      hasUncheckPermission: Boolean,
      hasQueryPermission: Boolean,
      hasPrintPermission: Boolean,
      hasCreateCodePermission: Boolean,
      hasModifyPermission: Boolean,
      hasDeletePermission: Boolean
    },
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'ZLZTZHD.SHZT' }).then((response) => {
        this.djztData = response;
      });
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'ZL' }).then((response) => {
        this.zlztData = response;
      });
    },
    data() {
      return {
        pickerOptions2: {
          shortcuts: [
            {
              text: '最近一周',
              onClick(picker) {
                const end = new Date();
                const start = new Date();
                start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                picker.$emit('pick', [start, end]);
              }
            }
          ]
        },
        showQuery: false,
        showQRcode: false,
        //质量状态
        zlztData: [],
        //单据状态映射：
        djztData: [],
        selection: [],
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
        },
        isUpdate: false,
        form: {
          ...DEFAULT_FORM
        },
        whereForm: {
          ...DEFAULT_SEARCH_FORM
        },
        formmx: {
          mxCpbh: undefined,
          mxCpmc: undefined,
          mxCpgg: undefined,
          mxsl: undefined,
          mxlpxx: undefined,
          mxbz: undefined,
          mxJldw: undefined
        },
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
            width: 35,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'ysdh',
            label: '入库单号',
            showOverflowTooltip: true
          },
          {
            prop: 'mxbh',
            label: '明细编号',
            showOverflowTooltip: true
          },

          {
            prop: 'djbh',
            label: 'ERP单据编号',
            showOverflowTooltip: true
          },
          {
            prop: 'erpmxbh',
            label: 'ERP明细编号',
            showOverflowTooltip: true
          },
          {
            prop: 'scsj',
            label: '生成时间',
            showOverflowTooltip: true,
            sortable: 'custom'
          },
          {
            prop: 'ysrq',
            label: '入库日期',
            showOverflowTooltip: true,
            sortable: 'custom'
          },
          {
            prop: 'ghs',
            label: '生产厂商',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '产品编号',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          }
        ],
        // 表格搜索条件
        where: {
          zt: 0,
          ysdh: undefined,
          yhm: undefined,
          ghs: undefined,
          extra: undefined
        },
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,

        zlztOptions: [
          { dm: '0', mc: '不合格品' },
          { dm: '1', mc: '待验品' },
          { dm: '2', mc: '合格品' }
        ],
        sflzOptions: [
          { dm: '0', mc: '红字' },
          { dm: '1', mc: '蓝字' }
        ],
        loading: false,
        level: 'L',
        size: 40,
        margin: 0,
        showImage: true,
        center: true,
        qrCodeArr: []
      };
    },

    methods: {
      handleCloseCodePrint() {
        this.qrCodeArr = [];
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
      done(res) {
        if (res.data.length > 0) {
          this.$refs.table.setCurrentRow(res.data[0]);
        }
      },
      generateIntruction() {
        this.$emit('generateIntruction', null);
      },
      selectionChange(selection) {
        this.$emit('selection-change', selection);
      },
      currentChange(row) {
        this.$emit('current-change', row);
      },
      /* 表格数据源 */
      datasource({ where }) {
        return listcpprkd({
          ...where,
          lx: this.lx,
          fields: this.createFields().toString() + ',lx'
        });
      },
      /* 刷新表格 */
      reload(where) {
        Object.assign(this.where, where);
        this.$refs.table.reload({ where: this.where });
      },
      /* 显示编辑 */
      openEdit(row) {
        this.form.mx = [];
        if (row) {
          this.isUpdate = true;
          Object.assign(this.form, row);
          let ysdh = [row.ysdh];
          listrkdmx({
            ysdh: ysdh,
            fields: 'ysdh,mxbh,cpbh,cpmc,lpxx,cpgg1,rksl,bz,wzlb'
          })
            .then((res) => {
              res = res.map((v) => {
                this.$set(v, 'edit', false);
                v.originalTitle = v.lpxx;
                v.originalBz = v.bz;
                v.originalSl = v.rksl;
                return v;
              });
              this.form.mx = res;
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        } else {
          this.isUpdate = false;
          this.form.yhm = this.$store.state.user.info.username;
          this.form.ysrq = this.$util.toDateString(new Date(), 'yyyy-MM-dd');
        }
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
      handleSubmit() {
        let temp = this.form;
        temp.mx = temp.mx.map((v) => {
          this.$delete(v, 'edit');
          this.$delete(v, 'originalTitle');
          this.$delete(v, 'originalBz');
          this.$delete(v, 'originalSl');
          return v;
        });
        const data = {
          ...temp,
          lx: this.lx
        };
        if (this.isUpdate) {
          modifyOrdeleteRkd({ data: data, type: 2 })
            .then((res) => {
              this.$message({ type: 'success', message: res });
              this.loading = false;
              this.handleClose();
              this.reload();
              this.showEdit = false;
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
            });
        } else {
          this.loading = true;
          addCprkd(data)
            .then((msg) => {
              this.loading = false;
              this.$message.success(msg);
              this.handleClose();
              this.reload();
              this.showEdit = false;
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
            });
        }
      },
      handleAttributeAdd() {
        this.$refs['formmx'].validate((valid) => {
          if (!valid) {
            return false;
          }
          let index = this.form.mx.findIndex((item) => item.cpbh === this.formmx.mxCpbh);
          if (index === 0) {
            this.$message({
              message: '明细中已经存在相同物料记录',
              type: 'warning'
            });
            return false;
          }
          this.form.mx.push({
            cpbh: this.formmx.mxCpbh,
            cpmc: this.formmx.mxCpmc,
            cpgg1: this.formmx.mxCpgg,
            lpxx: this.formmx.mxlpxx,
            rksl: this.formmx.mxsl,
            bz: this.formmx.mxbz,
            jldw: this.formmx.mxJldw,
            wzlb: this.formmx.wzlb,
            mxbh: '',
            wapsl: 0,
            yapsl: 0
          });
          this.form.mx = this.form.mx.map((v) => {
            this.$set(v, 'edit', false);
            v.originalTitle = v.lpxx;
            v.originalBz = v.bz;
            v.originalSl = v.rksl;
            return v;
          });
        });
      },
      /**
       * 修改单个明细行
       * @param {*} row
       */
      cancelEdit(row) {
        row.lpxx = row.originalTitle;
        row.edit = false;
        this.$message({
          message: 'The lpxx has been restored to the original value',
          type: 'warning'
        });
      },
      cancelEditBZ(row) {
        row.bz = row.originalBz;
        row.edit = false;
        this.$message({
          message: 'The remark has been restored to the original value',
          type: 'warning'
        });
      },
      cancelEditSL(row) {
        row.rksl = row.originalSl;
        row.edit = false;
        this.$message.warning('The QTY has been restored to the original value');
      },
      confirmEdit(row) {
        row.edit = false;
        if (row.mxbh != null || row.mxbh != undefined) {
          this.loading = true;
          let temp = JSON.parse(JSON.stringify(row));
          this.$delete(temp, 'edit');
          this.$delete(temp, 'originalTitle');
          this.$delete(temp, 'originalBz');
          this.$delete(temp, 'originalSl');
          modifyOrdeleteRkdMX({ type: 2, data: temp })
            .then(() => {
              row.originalTitle = row.lpxx;
              row.originalBz = row.bz;
              row.originalSl = row.rksl;
              this.loading = false;
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
              row.lpxx = row.originalTitle;
              row.bz = row.originalBz;
              row.rksl = row.originalSl;
            });
        } else {
          row.originalTitle = row.lpxx;
          row.originalBz = row.bz;
          row.originalSl = row.rksl;
        }
      },
      handleAttributeRemove(index, row) {
        this.$confirm('是否确认删除选中的数据项?', '警告', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            if (row.mxbh != null && row.mxbh != undefined && row.mxbh != '') {
              this.loading = true;
              modifyOrdeleteRkdMX({
                type: 3,
                data: { mxbh: row.mxbh, ysdh: row.ysdh }
              })
                .then(() => {
                  this.form.mx.splice(index, 1);
                  this.loading = false;
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            } else {
              this.form.mx.splice(index, 1);
            }
          })
          .catch(() => this.$message.info('已取消删除'));
      },
      setMXcpxx(value) {
        if (value != null) {
          this.formmx.mxCpbh = value.cpbh;
          this.formmx.mxCpmc = value.cpmc;
          this.formmx.mxCpgg = value.cpgg1;
          this.formmx.mxJldw = value.jldw;
          this.formmx.wzlb = value.wzlb;
        } else {
          this.formmx.mxCpbh = undefined;
          this.formmx.mxCpmc = undefined;
          this.formmx.mxCpgg = undefined;
          this.formmx.mxJldw = undefined;
          this.formmx.wzlb = undefined;
        }
      },
      setFormGhs(value) {
        if (value != null) {
          this.form.ghs = value.mc;
          this.whereForm.ghs = value.mc;
        } else {
          this.form.ghs = undefined;
          this.whereForm.ghs = undefined;
        }
      },
      /**
       * 取消和关闭对话框会调用这个方法
       */
      handleClose() {
        this.form = { ...DEFAULT_FORM };
        // this.$refs.form.resetFields() //没有重新赋值的form可以用resetFields
        this.$refs.formmx.resetFields();
        this.form.mx = [];
        this.$refs.ghs.reSet();
        this.$refs.cpxx.reSet();
      },

      getCellRender(field, row) {
        let temp = '';
        let color = '';
        if (field === 'zt') {
          temp = row.zt;
          this.djztData.some((item) => {
            if (item.dm === row.zt) {
              if (row.zt === '0') {
                color = '#00BFFF';
              } else {
                color = '#FF69B4';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        } else if (field === 'zl') {
          this.zlztData.some((item) => {
            temp = row.zl;
            if (item.dm === row.zl) {
              if (row.zl === '0') {
                color = '#DC143C';
              } else if (row.zl === '1') {
                color = '#FFD700';
              } else {
                color = '#2E8B57';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        }
        return temp;
      },
      doFinish() {
        if (this.current.zt === '1') {
          this.$message.warning('单据已经审核');
        } else {
          const loading = this.$loading({ lock: true });
          let showMxap = false;
          this.rkdMxxx.forEach((item) => {
            if (item.ysdh === this.current.ysdh) {
              if (item.wapsl > 0) {
                showMxap = true;
              }
            }
          });
          this.$confirm(showMxap ? '还有明细未组盘，是否继续审核' : '是否确认审核选中的单据?', '警告', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              finishRkd({
                type: 5,
                data: { ...this.current, rkck: this.current.ckbh }
              })
                .then((res) => {
                  this.$message.success(res);
                  this.reload();
                  loading.close();
                })
                .catch((e) => {
                  loading.close();
                  this.$message.error(e.message);
                });
            })
            .catch(() => {
              loading.close();
              this.$message.info('已取消操作');
            });
        }
      },
      doUncheck() {
        if (this.current.zt === '0') {
          this.$message.warning('单据未审核');
        } else {
          const loading = this.$loading({ lock: true });
          this.$confirm('是否确认审核选中的单据?', '警告', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              finishRkd({
                type: -5,
                data: { ...this.current, rkck: this.current.ckbh }
              }).then((res) => {
                this.$message.success(res);
                this.reload();
                loading.close();
              });
            })
            .catch(() => {
              loading.close();
              this.$message.info('已取消操作');
            });
        }
      },
      doDelete(row) {
        const loading = this.$loading({ lock: true });
        modifyOrdeleteRkd({ data: row, type: 3 })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      // setRkdMxxx(para) {
      //     this.rkdMxxx = para
      // },
      handleQueryClose() {
        this.whereForm = { ...DEFAULT_SEARCH_FORM };
        this.$refs.whereForm.resetFields();
        this.$refs.ghs.reSet();
      },
      handleQuery() {
        var extra = '';
        var and = false;
        if (!this.$clientUtil.isNull(this.whereForm.ysdh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ysdh = '" + this.whereForm.ysdh + "')";
          and = true;
          this.$delete(this.whereForm, 'ysdh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.mxbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(mxbh = '" + this.whereForm.mxbh + "')";
          and = true;
          this.$delete(this.whereForm, 'mxbh');
        }
        // if (this.whereForm.zt != undefined) {
        //     extra += "(zt = " + this.whereForm.zt + ")"
        //     and = true
        //     this.$delete(this.whereForm, 'zt')
        // }
        if (!this.$clientUtil.isNull(this.whereForm.ghs)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ghs = '" + this.whereForm.ghs + "')";
          and = true;
          this.$delete(this.whereForm, 'ghs');
        }
        if (!this.$clientUtil.isNull(this.whereForm.yhm)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(yhm = '" + this.whereForm.yhm + "')";
          and = true;
          this.$delete(this.whereForm, 'yhm');
        }
        if (!this.$clientUtil.isNull(this.whereForm.bz)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(bz like '%" + this.whereForm.bz + "%')";
          and = true;
          this.$delete(this.whereForm, 'bz');
        }
        if (!this.$clientUtil.isNull(this.whereForm.djbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(djbh like '%" + this.whereForm.djbh + "%')";
          and = true;
          this.$delete(this.whereForm, 'djbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.erpmxbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(erpmxbh = '" + this.whereForm.erpmxbh + "')";
          and = true;
          this.$delete(this.whereForm, 'erpmxbh');
        }

        if (!this.$clientUtil.isNull(this.whereForm.ysrq)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ysrq between '" + this.whereForm.ysrq[0] + "' and '" + this.whereForm.ysrq[1] + "')";
          and = true;
          this.$delete(this.whereForm, 'ysrq');
        }
        if (!this.$clientUtil.isNull(this.whereForm.shsj)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(shsj between '" + this.whereForm.shsj[0] + "' and '" + this.whereForm.shsj[1] + "')";
          and = true;
          this.$delete(this.whereForm, 'shsj');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += this.getExtra('cpbh', this.whereForm.cpbh);
          and = true;
          this.$delete(this.whereForm, 'cpbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpmc)) {
          if (and) {
            extra += ' and ';
          }
          extra += this.getExtra('cpmc', this.whereForm.cpmc);
          and = true;
          this.$delete(this.whereForm, 'cpmc');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpgg1)) {
          if (and) {
            extra += ' and ';
          }
          extra += this.getExtra('cpgg1', this.whereForm.cpgg1);
          and = true;
          this.$delete(this.whereForm, 'cpgg1');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpgg2)) {
          if (and) {
            extra += ' and ';
          }
          extra += this.getExtra('cpgg2', this.whereForm.cpgg2);
          and = true;
          this.$delete(this.whereForm, 'cpgg2');
        }
        if (!this.$clientUtil.isNull(this.whereForm.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += this.getExtra('lpxx', this.whereForm.lpxx);
          and = true;
          this.$delete(this.whereForm, 'lpxx');
        }
        this.whereForm.extra = extra;
        this.reload({ ...this.whereForm });
        this.showQuery = false;
      },
      getExtra(field, value) {
        return 'EXISTS(SELECT 2 FROM WMS_PRODUCT_CODE m WHERE ' + field + " LIKE '%" + value + "%'" + ' AND m.wmsin_id = cprkd.ysdh' + ')';
      },
      showQueryDialog() {
        this.showQuery = true;
        // this.whereForm.yhm = this.$store.state.user.info.username,
        this.whereForm.ysrq = [this.$util.toDateString(new Date(), 'yyyy-MM-dd'), this.$util.toDateString(new Date(), 'yyyy-MM-dd')];
        // this.whereForm.shsj = [this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm"),this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm")]
        this.whereForm.zt = '0';
      },
      showQRcodeDialog() {
        if (this.rkdMxxx.length === 0) {
          this.$message.warning('无明细信息');
        }
        let temp = JSON.parse(JSON.stringify(this.rkdMxxx));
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
      },
      closeQRcodeDialog() {
        this.showQRcode = false;
      },
      updateCode() {
        const loading = this.$loading({ lock: true });
        //提交重置选中明细
        let temp = [];
        this.rkdMxxxselect.map((item) => {
          if (temp.indexOf(item.Bar_code) < 0) {
            if (item.Status != '2') {
              this.$message.error('只能修改已经组盘的条码,条码' + item.Bar_code + '当前状态代码为：' + item.Status);
              loading.close();
              throw new Error();
            } else {
              temp.push(item.Bar_code);
            }
          }
        });
        if (temp.length > 0) {
          resetTmxx({ data: temp })
            .then((res) => {
              this.$message.success(res);
              this.reload();
              loading.close();
            })
            .catch((e) => {
              loading.close();
              this.$message.error(e.message);
            });
        }
      }
    }
  };
</script>

<style scoped></style>

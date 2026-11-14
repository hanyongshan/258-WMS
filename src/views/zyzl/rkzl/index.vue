<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="jlh"
        size="mini"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        :selection.sync="selection"
        @done="done"
        class="contentz3s"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
        cache-key="zyzlrkzlTable"
      >
        <template slot="toolbar">
          <el-button @click="refresh" type="success" icon="el-icon-refresh-right" class="ele-btn-icon" size="small">刷新 </el-button>
          <el-button @click="showQueryDialog" type="success" icon="el-icon-search" class="ele-btn-icon" size="small">查询 </el-button>
          <el-button @click="removeInstruction" type="danger" icon="el-icon-delete" class="ele-btn-icon" size="small"> 删除指令</el-button>
          <el-button @click="doFinishOrCancel(5)" type="warning" icon="el-icon-lock" class="ele-btn-icon" size="small"> 标示完成</el-button>
          <el-button @click="doFinishOrCancel(7)" type="warning" icon="el-icon-unlock" class="ele-btn-icon" size="small">取消完成</el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zt', row)"></span>
        </template>
        <template slot="qczt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('qczt', row)"></span>
        </template>

        <template slot="zt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zt', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <!--查询界面-->
    <el-dialog title="检索" :visible.sync="showQuery" width="760px" @closed="handleQueryClose" :close-on-click-modal="false">
      <el-form ref="whereForm" :model="whereForm" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="12">
            <el-form-item label="指令状态" prop="zt">
              <el-select v-model="whereForm.zt" :clearable="true">
                <el-option v-for="state in statusData" :key="state.dm" :value="state.dm" :label="state.mc" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单号" prop="pzbh">
              <el-input clearable v-model="whereForm.pzbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="物料编号" prop="cpbh">
              <el-input clearable v-model="whereForm.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="物料名称" prop="cpmc">
              <el-input clearable v-model="whereForm.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="cpgg1">
              <el-input clearable v-model="whereForm.cpgg1" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="品牌" prop="cpgg3">
              <el-input clearable v-model="whereForm.cpgg3" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="批号" prop="lpxx">
              <el-input clearable v-model="whereForm.lpxx" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指令号" prop="zlbh">
              <el-input clearable v-model="whereForm.zlbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="托盘号" prop="tpbh">
              <el-input clearable v-model="whereForm.tpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="库位编号" prop="kwbh">
              <el-input clearable v-model="whereForm.kwbh" placeholder="请输入" />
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
  </div>
</template>

<script>
  import { maintainCprkzl } from '@/api/cprkgl/cprkgl';
  import { listDmMc } from '@/api/common/simpleData';
  import { listnorkdzl } from '@/api/cprkgl/cprkgl';

  const DEFAULT_SEARCH_FORM = {
    zt: '0',
    pzbh: undefined,
    cpbh: undefined,
    cpmc: undefined,
    cpgg1: undefined,
    cpgg3: undefined,
    lpxx: undefined,
    zlbh: undefined,
    tpbh: undefined,
    kwbh: undefined
  };
  export default {
    name: 'zyzlrkzl',
    components: {},
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'zl.zt' }).then((response) => {
        this.statusData = response;
      });
    },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 45,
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
            label: '入库单号',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'mxbh',
            label: '明细',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 70
          },

          {
            prop: 'zt',
            label: '状态',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'zt'
          },
          {
            prop: 'cpbh',
            label: '物料编码',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'cpgg1',
            label: '产品规格',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'cpgg3',
            label: '品牌',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'lpxx',
            label: '批号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          // {
          //   prop: 'zlzt',
          //   label: '质量状态',
          //   sortable: 'custom',
          //   showOverflowTooltip: true,
          //   minWidth: 110,
          //   slot: 'zlzt'
          // },
          {
            prop: 'sl',
            label: '放入数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'zlbh',
            label: '指令号',
            sortable: true,
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 110
          },

          {
            prop: 'scsj',
            label: '生成时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 180
          },
          {
            prop: 'wcsj',
            label: '完成时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 180
          },
          {
            prop: 'czr',
            label: '操作人',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'tpcrk',
            label: '托盘出入库口',
            showOverflowTooltip: true,
            minWidth: 110
          }
        ],
        // 表格搜索条件
        where: { extra: undefined },
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        statusData: [],
        showQuery: false,
        loading: false,
        whereForm: {
          ...DEFAULT_SEARCH_FORM
        },
        datasource: []
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listnorkdzl({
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
      getZlztCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        if (field === 'zt') {
          value = row.zt;
        } else if (field === 'qczt') {
          value = row.qczt;
        }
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
        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' + label + '</span><br/>';
        return temp;
      },
      refresh() {
        this.$refs.table.reload();
      },
      handleQueryClose() {
        this.whereForm = { ...DEFAULT_SEARCH_FORM };
        this.$refs.whereForm.resetFields();
      },
      /* 刷新表格 */
      reload(where) {
        Object.assign(this.where, where);
        this.$refs.table.reload({ where: this.where });
      },
      removeInstruction() {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          maintainCprkzl({ data: this.selection, type: 3 })
            .then((msg) => {
              this.$message.success(msg);
              this.refresh();
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      showQueryDialog() {
        this.showQuery = true;
        this.whereForm.zt = '0';
      },
      handleQuery() {
        var extra = '';
        var and = false;
        if (!this.$clientUtil.isNull(this.whereForm.pzbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(pzbh = '" + this.whereForm.pzbh + "')";
          and = true;
          this.$delete(this.whereForm, 'pzbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpbh = '" + this.whereForm.cpbh + "')";
          and = true;
          this.$delete(this.whereForm, 'cpbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpmc)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpmc = '" + this.whereForm.cpmc + "')";
          and = true;
          this.$delete(this.whereForm, 'cpmc');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpgg1)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpgg1 like '%" + this.whereForm.cpgg1 + "%')";
          and = true;
          this.$delete(this.whereForm, 'cpgg1');
        }
        if (!this.$clientUtil.isNull(this.whereForm.cpgg3)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpgg3 like '%" + this.whereForm.cpgg3 + "%')";
          and = true;
          this.$delete(this.whereForm, 'cpgg3');
        }
        if (!this.$clientUtil.isNull(this.whereForm.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(lpxx like '%" + this.whereForm.lpxx + "%')";
          and = true;
          this.$delete(this.whereForm, 'lpxx');
        }
        if (!this.$clientUtil.isNull(this.whereForm.zlbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(zlbh like '%" + this.whereForm.zlbh + "%')";
          and = true;
          this.$delete(this.whereForm, 'zlbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.tpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(tpbh like '%" + this.whereForm.tpbh + "%')";
          and = true;
          this.$delete(this.whereForm, 'tpbh');
        }
        if (!this.$clientUtil.isNull(this.whereForm.kwbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kwbh like '%" + this.whereForm.kwbh + "%')";
          and = true;
          this.$delete(this.whereForm, 'kwbh');
        }
        this.whereForm.extra = extra;
        this.reload({ ...this.whereForm });
        this.showQuery = false;
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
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
          maintainCprkzl({ data: temp, type: lx, table: 'cprkzl' })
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

  .contentz3s tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

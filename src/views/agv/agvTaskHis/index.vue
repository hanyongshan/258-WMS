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
          <el-button
            @click="refresh"
            type="success"
            icon="el-icon-refresh-right"
            class="ele-btn-icon"
            size="small"
            >刷新
          </el-button>
          <el-button
            @click="showQueryDialog"
            type="success"
            icon="el-icon-search"
            class="ele-btn-icon"
            size="small"
            >查询
          </el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zt', row)"></span>
        </template>
        <template slot="type" slot-scope="{ row }">
          <span v-html="getZlztCellRender('type', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <!--查询界面-->
    <el-dialog
      title="检索"
      :visible.sync="showQuery"
      width="760px"
      @closed="handleQueryClose"
      :close-on-click-modal="false"
    >
      <el-form
        ref="whereForm"
        :model="whereForm"
        label-width="100px"
        label-position="center"
        custom-class="ele-dialog-form"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="指令状态" prop="code">
              <el-select v-model="whereForm.code" :clearable="true">
                <el-option
                  v-for="state in statusData"
                  :key="state.dm"
                  :value="state.dm"
                  :label="state.mc"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="作业类型" prop="type">
              <el-select v-model="whereForm.type" :clearable="true">
                <el-option
                  v-for="state in typeOptions"
                  :key="state.dm"
                  :value="state.dm"
                  :label="state.mc"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="托盘号" prop="ctnrCode">
              <el-input
                clearable
                v-model="whereForm.ctnrCode"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指令号" prop="reqCode">
              <el-input
                clearable
                v-model="whereForm.reqCode"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="起始位置" prop="startLocaltion">
              <el-input
                clearable
                v-model="whereForm.startLocaltion"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="目标位置" prop="endLocaltion">
              <el-input
                clearable
                v-model="whereForm.endLocaltion"
                placeholder="请输入"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="创建日期" prop="reqTime">
              <el-date-picker
                v-model="whereForm.reqTime"
                suffix-icon="el-icon-date"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd HH:mm"
                :clearable="true"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="完成时间" prop="respTime">
              <el-date-picker
                v-model="whereForm.respTime"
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
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleQuery" :loading="loading"
          >确 定</el-button
        >
        <el-button @click="showQuery = false">取 消</el-button>
        <el-button @click="handleQueryClose">重置</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { listAgvTaskHis } from '@/api/agv/agvgl';
  import { listDmMc } from '@/api/common/simpleData';

  const DEFAULT_SEARCH_FORM = {
    // code: '0',
    pzbh: undefined,
    cpbh: undefined,
    cpmc: undefined,
    cpgg1: undefined,
    cpgg3: undefined,
    lpxx: undefined,
    zlbh: undefined,
    tpbh: undefined,
    kwbh: undefined,
    txm: undefined,
    scsj: undefined,
    wcsj: undefined
  };
  const DEFAULT_FORM = {
    type: undefined,
    start: undefined,
    end: undefined,
    tpbh: undefined,
    width: undefined
  };

  export default {
    name: 'agvtask',
    components: {},
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'agv.zt' }).then((response) => {
        this.statusData = response;
      });
    },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'selection', // 选择框
            type: 'selection',
            width: 45,
            align: 'center'
          },
          {
            columnKey: 'index', // 索引
            type: 'index',
            width: 35,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'reqCode',
            label: ' wms指令编号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'taskTyp',
            label: '任务类型',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'type'
          },
          {
            prop: 'startLocaltion',
            label: '起始位置',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'endLocaltion',
            label: '目标位置',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'code',
            label: '状态',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'zt'
          },
          {
            prop: 'width',
            label: '高度',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'ctnrCode',
            label: '托盘编号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'reqTime',
            label: '创建时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'respTime',
            label: '完成时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'HistroyTime',
            label: '转历史时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'message',
            label: '报错代码',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 200
          }
        ],
        // 表格搜索条件
        where: { extra: '' },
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
        typeOptions: [
          { dm: '0', mc: '入库' },
          { dm: '1', mc: '出库' }
        ],
        datasource: [],
        form: {
          ...DEFAULT_FORM
        }
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listAgvTaskHis({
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
      getZlztCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        if (field === 'zt') {
          value = row.code;
          if (value === 'ready') {
            color = 'white';
            label = '就绪';
          } else if (value === 'issueSuccess') {
            color = '#DDAA00';
            label = '接收成功';
          } else if (value === 'start') {
            color = '#DDAA00';
            label = '执行中';
          } else if (value === 'end') {
            color = 'green';
            label = '完成';
          } else if (value === 'issueError') {
            color = 'red';
            label = '异常';
          } else if (value === 'cancelError') {
            color = 'red';
            label = '取消异常';
          } else if (value === 'cancel') {
            color = 'red';
            label = '取消';
          }
        } else if (field === 'type') {
          value = row.taskTyp;
          if (value === '1') {
            color = 'green';
            label = '入库';
          } else if (value === '2') {
            color = '#DDAA00';
            label = '出库';
          }
        }
        temp =
          '<span style="color:black;display:inline-block;background-color:' +
          color +
          ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' +
          label +
          '</span><br/>';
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
        this.whereForm = { ...DEFAULT_SEARCH_FORM };
        this.where = { extra: '' };
      },
      showQueryDialog() {
        this.showQuery = true;
        // this.whereForm.zt = '0';
      },
      handleQuery() {
        var extra = '';
        var and = false;
        if (!this.$clientUtil.isNull(this.whereForm.ctnrCode)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ctnrCode = '" + this.whereForm.ctnrCode + "')";
          and = true;
          this.$delete(this.whereForm, 'ctnrCode');
        }
        if (!this.$clientUtil.isNull(this.whereForm.reqCode)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(reqCode = '" + this.whereForm.reqCode + "')";
          and = true;
          this.$delete(this.whereForm, 'reqCode');
        }
        if (!this.$clientUtil.isNull(this.whereForm.startLocaltion)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(startLocaltion = '" + this.whereForm.startLocaltion + "')";
          and = true;
          this.$delete(this.whereForm, 'startLocaltion');
        }
        if (!this.$clientUtil.isNull(this.whereForm.endLocaltion)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(endLocaltion = '" + this.whereForm.endLocaltion + "')";
          and = true;
          this.$delete(this.whereForm, 'endLocaltion');
        }
        if (!this.$clientUtil.isNull(this.whereForm.type)) {
          if (and) {
            extra += ' and ';
          }
          if (this.whereForm.type == '0') {
            this.whereForm.type = '1';
          } else if (this.whereForm.type == '1') {
            this.whereForm.type = '2';
          }
          extra += "(taskTyp = '" + this.whereForm.type + "')";
          and = true;
          this.$delete(this.whereForm, 'type');
        }

        if (!this.$clientUtil.isNull(this.whereForm.reqTime)) {
          if (and) {
            extra += ' and ';
          }
          extra +=
            "(reqTime between '" +
            this.whereForm.reqTime[0] +
            "' and '" +
            this.whereForm.reqTime[1] +
            "')";
          and = true;
          this.$delete(this.whereForm, 'reqTime');
        }
        if (!this.$clientUtil.isNull(this.whereForm.respTime)) {
          if (and) {
            extra += ' and ';
          }
          extra +=
            "(respTime between '" +
            this.whereForm.respTime[0] +
            "' and '" +
            this.whereForm.respTime[1] +
            "')";
          and = true;
          this.$delete(this.whereForm, 'respTime');
        }
        let zt = '';

        if (this.whereForm.code === '0') {
          this.whereForm.code = 'ready';
        } else if (this.whereForm.code === '1') {
          this.whereForm.code = 'start';
        } else if (this.whereForm.code === '2') {
          this.whereForm.code = 'end';
        } else if (this.whereForm.code === '3') {
          this.whereForm.code = 'issueError';
        } else if (this.whereForm.code === '4') {
          this.whereForm.code = 'cancel';
        }

        if (!this.$clientUtil.isNull(this.whereForm.code)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(code = '" + this.whereForm.code + "')";
          and = true;
          this.$delete(this.whereForm, 'code');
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
    max-height: calc(100% - 30px);
    max-width: calc(100% - 30px);
  }

  .contentz3s tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

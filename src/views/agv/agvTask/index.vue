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
            @click="openEdit(null)"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            size="small"
            >添加
          </el-button>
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
          <el-button
            @click="openEdit1(row)"
            type="danger"
            icon="el-icon-delete"
            class="ele-btn-icon"
            size="small"
          >
            修改状态</el-button
          >
          <!-- <el-button @click="doDelete(1)" type="warning" icon="el-icon-lock" class="ele-btn-icon" size="small">
              手动下发AGV搬运任务</el-button> -->
          <!-- <el-button @click="doFinish" type="warning" icon="el-icon-unlock" class="ele-btn-icon"
              size="small">手动完成</el-button> -->
          <el-button
            @click="doCancel"
            type="warning"
            icon="el-icon-unlock"
            class="ele-btn-icon"
            size="small"
            >取消任务
          </el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zt', row)"></span>
        </template>
        <template slot="type" slot-scope="{ row }">
          <span v-html="getZlztCellRender('type', row)"></span>
        </template>
        <template slot="action" slot-scope="{ row }">
          <el-popconfirm
            class="ele-action"
            title="确定要删除此任务吗？"
            @confirm="removeInstruction(row)"
          >
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              icon="el-icon-delete"
              :disabled="row.code == 'end'"
              >删除</el-link
            >
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 增加指令-->
    <el-dialog
      title="添加任务"
      :visible.sync="showEdit"
      width="350px"
      @closed="handleClose"
      :close-on-click-modal="false"
    >
      <el-form
        ref="form"
        :model="form"
        label-width="100px"
        label-position="center"
        custom-class="ele-dialog-form"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="任务类型" prop="type">
              <el-select v-model="form.type">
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
          <el-col :span="24">
            <el-form-item label="起始位置" prop="start">
              <el-input v-model="form.start" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="终点位置" prop="end">
              <el-input v-model="form.end" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- <el-row>
            <el-col :span="24">
              <el-form-item label="高度" prop="width">
                <el-input v-model="form.width" />
              </el-form-item>
            </el-col>
          </el-row> -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="托盘编号" prop="tpbh">
              <el-input v-model="form.tpbh" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit" :loading="loading"
          >确 定</el-button
        >
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
    <el-dialog
      title="修改状态"
      :visible.sync="showEdit1"
      width="350px"
      @closed="handleClose"
      :close-on-click-modal="false"
    >
      <el-form
        ref="form"
        :model="form"
        label-width="100px"
        label-position="center"
        custom-class="ele-dialog-form"
      >
        <el-row>
          <el-col :span="24">
            <el-form-item label="任务类型" prop="code">
              <el-select v-model="code">
                <el-option
                  v-for="state in ztOptions"
                  :key="state.dm"
                  :value="state.dm"
                  :label="state.mc"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit1" :loading="loading"
          >确 定</el-button
        >
        <el-button @click="showEdit1 = false">取 消</el-button>
      </div>
    </el-dialog>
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
  import {
    addAgvTask,
    listAgvTask,
    cancelAgvTask,
    deleteAgvTask,
    modifyAgvTask
  } from '@/api/agv/agvgl';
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
            prop: 'wmstable',
            label: ' 操作表',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'type',
            label: '作业类型',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'type'
          },
          {
            prop: 'taskTyp',
            label: 'agv任务类型',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'code',
            label: '任务状态',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'zt'
          },
          {
            prop: 'agvCode',
            label: 'AGV状态',
            align: 'center',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'updateTime',
            label: '更新时间',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150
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
            prop: 'ctnrCode',
            label: '托盘编号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'priority',
            label: '优先级',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'bcakReqCode',
            label: '上级wms指令编号',
            sortable: 'custom',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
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
            prop: 'agvreqCode',
            label: 'agv确认任务编号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'agvdata',
            label: 'agv子任务编号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 200
          },
          {
            prop: 'message',
            label: '消息',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 200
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
        where: { extra: "code != 'end'" },
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        statusData: [],
        showQuery: false,
        loading: false,
        code: '',
        whereForm: {
          ...DEFAULT_SEARCH_FORM
        },
        typeOptions: [
          { dm: '1', mc: '入库' },
          { dm: '2', mc: '出库' },
          { dm: '3', mc: '搬运' }
        ],
        ztOptions: [
          { dm: '0', mc: '就绪' },
          { dm: '21', mc: '开始执行' },
          { dm: '22', mc: '申请取货' },
          { dm: '23', mc: '取货完成' },
          { dm: '24', mc: '申请放货' },
          { dm: '25', mc: '放货完成' },
          { dm: '32', mc: '申请取货已处理' },
          { dm: '33', mc: '取货完成已处理' },
          { dm: '34', mc: '申请放货已处理' },
          { dm: '7', mc: '任务完成' },
          { dm: 'apply', mc: '等待' }
        ],
        datasource: [],
        showEdit: false,
        showEdit1: false,
        form: {
          ...DEFAULT_FORM
        }
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listAgvTask({
          ...where,
          fildes: this.createFilds().toString(),
          page,
          limit
        });
      },

      /* 显示编辑 */
      openEdit(row) {
        this.showEdit = true;
      },
      openEdit1(row) {
        // this.current = row
        // this.code = this.selection[0].code
        // console.log(this.code)
        this.showEdit1 = true;
      },
      handleClose() {
        this.form = { ...DEFAULT_FORM };
        this.$refs.form.resetFields();
      },
      handleClose1() {
        // this.code = ''
      },
      handleSubmit1() {
        console.log(this.selection);
        if (this.selection.length > 1) {
          this.$message.error('只能选择一条');
          this.showEdit1 = false;
          return;
        }
        // let temp = this.form
        const data = {
          type: this.code,
          zlbh: this.selection[0].reqCode
        };
        console.log(data);
        modifyAgvTask(data)
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.handleClose1();
            this.reload();
            this.showEdit1 = false;
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      handleSubmit() {
        let temp = this.form;
        const data = {
          ...temp
        };
        if (data.type === undefined || data.type === '') {
          this.$message.error('选择任务类型');
          this.showEdit = false;
          return;
        }
        if (data.start === undefined || data.start === '') {
          this.$message.error('选择起点位置');
          this.showEdit = false;
          return;
        }
        if (data.end === undefined || data.end === '') {
          this.$message.error('选择终点位置');
          this.showEdit = false;
          return;
        }
        // if (data.width === undefined || data.width === '') {
        //   this.$message.error('输入高度');
        //   this.showEdit = false
        //   return
        // }
        // loading  加载中
        this.loading = true;
        // console.log(data);
        addAgvTask(data)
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
          if (value === '0') {
            label = '就绪';
          } else if (value === '21') {
            label = '开始执行';
          } else if (value === '22') {
            label = '申请取货';
          } else if (value === '23') {
            label = '取货完成';
          } else if (value === '24') {
            label = '申请放货';
          } else if (value === '25') {
            label = '放货完成';
          } else if (value === '32') {
            label = '申请取货已处理';
          } else if (value === '33') {
            label = '取货完成已处理';
          } else if (value === '34') {
            label = '申请放货已处理';
          } else if (value === '7') {
            label = '任务完成';
          } else if (value === '11') {
            label = '任务已下发';
          } else if (value === '44') {
            label = '任务取消';
          } else if (value === '45') {
            label = '任务取消失败';
          } else if (value === '46') {
            label = '下发失败';
          } else if (value === 'apply') {
            label = '等待执行';
          }
        } else if (field === 'type') {
          value = row.type;
          if (value === '1') {
            color = 'green';
            label = '入库';
          } else if (value === '2') {
            color = '#DDAA00';
            label = '出库';
          } else if (value === '3') {
            color = '#DDAA00';
            label = '搬运';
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
        this.where = { extra: "code != 'end'" };
      },
      removeInstruction(row) {
        if (row) {
          // deleteAgvTask({ data: [row] })
          deleteAgvTask({ reqCode: row.reqCode })
            .then((msg) => {
              this.$message.success(msg);
              this.refresh();
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        } else {
          if (this.selection.length === 0) {
            this.$message.warning('请勾选指令');
          } else {
            deleteAgvTask({ data: this.selection })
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
      },
      //取消任务
      doCancel() {
        if (this.selection.length === 0) {
          this.$message.warning('请勾选指令');
        } else {
          const loading = this.$loading({ lock: true });
          let temp = [];
          this.selection.map((item) => {
            if (temp.indexOf(item.reqCode) < 0) {
              temp.push(item.reqCode);
            }
          });
          cancelAgvTask({ data: temp })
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
      //标示完成或者取消完成
      doFinish(lx) {
        // if (this.selection.length === 0) {
        //   this.$message.warning('请勾选指令');
        // } else {
        //   const loading = this.$loading({ lock: true });
        //   let temp = [];
        //   this.selection.map((item) => {
        //     if (temp.indexOf(item.zlbh) < 0) {
        //       temp.push(item.zlbh);
        //     }
        //   });
        //   maintainCprkzl({ data: temp, type: lx, table: 'cprkzl' })
        //     .then((msg) => {
        //       loading.close();
        //       this.$message.success(msg);
        //       this.refresh();
        //     })
        //     .catch((e) => {
        //       loading.close();
        //       this.$message.error(e.message);
        //     });
        // }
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

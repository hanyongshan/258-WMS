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
        :need-page="false"
        :selection.sync="selection"
        @done="done"
        class="contentz3s"
        cache-key="zyzlckzlTable"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
      >
        <template slot="toolbar">
          <!-- <el-button @click="refresh" type="success" icon="el-icon-refresh-right" class="ele-btn-icon" size="small">刷新
          </el-button> -->
          <el-form
            size="small"
            class="ele-form-search"
            @keyup.enter.native="search"
            @submit.native.prevent
          >
            <el-row :gutter="10">
              <el-col v-bind="true ? { md: 3 } : { span: 3 }">
                <el-form-item>
                  <el-select v-model="where.cklx" placeholder="请选择单据类型" :clearable="true">
                    <el-option
                      v-for="state in cklxData"
                      :key="state.dm"
                      :value="state.dm"
                      :label="state.mc"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item prop="cpbh">
                  <el-input
                  :clearable="true"
                    v-model="where.cpbh"
                    placeholder="请输入物料编号"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item prop="lpxx">
                  <el-input
                  :clearable="true"
                    v-model="where.lpxx"
                    placeholder="请输入批号"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item prop="kwbh">
                  <el-input
                  :clearable="true"
                    v-model="where.kwbh"
                    placeholder="请输入库位编号"
                  />
                </el-form-item>
              </el-col>
              <el-col v-bind="true ? { md: 4 } : { span: 4 }">
                <el-form-item>
                  <el-radio-group v-model="radio1" size="small">
                    <el-radio-button label="自动刷新"></el-radio-button>
                    <el-radio-button label="不自动刷新"></el-radio-button>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <!-- <el-col v-bind="true ? { md: 2 } : { span: 2 }">
        <el-form-item>
          <el-button @click="showQueryDialog" type="success" icon="el-icon-search" class="ele-btn-icon" size="small">更多查询
    </el-button>

          <slot></slot>
        </el-form-item>
      </el-col> -->
            </el-row>
          </el-form>

          <!-- <el-button @click="removeInstruction" type="danger" icon="el-icon-delete" class="ele-btn-icon" size="small">
            删除指令</el-button> -->
          <!-- <el-button @click="doFinishOrCancel(5)" type="warning" icon="el-icon-lock" class="ele-btn-icon" size="small">
            标示完成</el-button> -->
          <!-- <el-button @click="doFinishOrCancel(7)" type="warning" icon="el-icon-unlock" class="ele-btn-icon"
            size="small">取消完成</el-button> -->
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>
        <template slot="qczt" slot-scope="{ row }">
          <span v-html="getCellRender('qczt', row)"></span>
        </template>

        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>

        <template slot="ckqrzt" slot-scope="{ row }">
          <span v-html="getCellRender('ckqrzt', row)"></span>
        </template>

        <template slot="ccqy" slot-scope="{ row }">
          <span v-html="getCellRender('ccqy', row)"></span>
        </template>

        <template slot="cklx" slot-scope="{ row }">
          <span v-html="getCellRender('cklx', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <!--查询界面-->
    <!-- <el-dialog title="检索" :visible.sync="showQuery" width="760px" @closed="handleQueryClose"
      :close-on-click-modal="false">
      <el-form ref="whereForm" :model="whereForm" label-width="100px" label-position="center"
        custom-class="ele-dialog-form">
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
    </el-dialog> -->
  </div>
</template>

<script>
  import { maintainCkzl } from '@/api/cpckgl/cpckgl';
  import { listDmMc } from '@/api/common/simpleData';
  import { listnockdzl } from '@/api/cpckgl/cpckgl';
  import { errorMessage } from '@/api/cpckgl/cpckgl';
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
    name: 'zyzlckzl',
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
          // {
          //   columnKey: 'selection',
          //   type: 'selection',
          //   width: 45,
          //   align: 'center'
          // },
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
            prop: 'cklx',
            label: '单据类型',
            align: 'center',
            sortable: true,
            slot: 'cklx',
            showOverflowTooltip: true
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
            showOverflowTooltip: true
          },
          {
            prop: 'ccqy',
            label: 'IFS存储区域',
            showOverflowTooltip: true,
            slot: 'ccqy',
            sortable: 'custom'
          },
          // {
          //   prop: 'cpgg1',
          //   label: '产品规格',
          //   sortable: 'custom',
          //   sortable: true,
          //   showOverflowTooltip: true,
          //   minWidth: 120
          // },
          // {
          //   prop: 'cpgg3',
          //   label: '品牌',
          //   sortable: 'custom',
          //   showOverflowTooltip: true,
          //   minWidth: 120
          // },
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
            label: '出库数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            sortable: true,
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110
          },
          // {
          //   prop: 'zlbh',
          //   label: '指令号',
          //   sortable: true,
          //   align: 'center',
          //   showOverflowTooltip: true,
          //   minWidth: 110
          // },
          // {
          //   prop: 'ckqrsl',
          //   label: '确认数量',
          //   showOverflowTooltip: true
          // },

          // {
          //   prop: 'qrr',
          //   label: '确认人',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'ckqrzt',
          //   label: '确认状态',
          //   showOverflowTooltip: true,
          //   slot: 'ckqrzt'
          // }

          // {
          //   prop: 'scsj',
          //   label: '生成时间',
          //   sortable: true,
          //   sortable: 'custom',
          //   showOverflowTooltip: true,
          //   minWidth: 180
          // },
          // {
          //   prop: 'ckqrsj',
          //   label: '确认时间',
          //   showOverflowTooltip: true,
          //   formatter: (row, column, cellValue) => {
          //     return this.$util.toDateString(cellValue);
          //   }
          // },
        ],
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        radio1: '自动刷新',
        // 是否显示编辑弹窗
        showEdit: false,
        statusData: [],
        where: { extra: undefined },
        showQuery: false,
        whereForm: {
          ...DEFAULT_SEARCH_FORM
        },
        // 是否显示导入弹窗
        showImport: false,
        loading: false,
        datasource: [],
        kqbsData: [],
        cklxData: [],
        cklx: ''
      };
    },
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'ZLZTZHD.SHZT' }).then(
        (response) => {
          this.djztData = response;
        }
      );
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'zxzt' }).then((response) => {
        this.zxztData = response;
      });
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'cklx' }).then((response) => {
        this.cklxData = response;
      });
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'kwjbxx.kqbs' }).then(
        (response) => {
          this.kqbsData = response;
        }
      );
    },
    mounted() {
      this.sendErrorMesssage();
      window.addEventListener('beforeunload', (e) =>
        this.beforeunloadHandler(e)
      );
      window.addEventListener('unload', (e) => this.unloadHandler(e));
    },
    destroyed() {
      window.removeEventListener('beforeunload', (e) =>
        this.beforeunloadHandler(e)
      );
      window.removeEventListener('unload', (e) => this.unloadHandler(e));
      if (this.timer) {
        clearInterval(this.timer); // 在Vue实例销毁前，清除我们的定时器
      }
    },
    methods: {
      sendErrorMesssage() {
        this.timer = setInterval(() => {
          //不停刷新数据。获取最新的数据。
          console.log('尝试刷新界面：' + this.radio1);
          if (this.radio1 === '自动刷新') {
            console.log('刷新界面一次' + this.radio1);
            this.query();
          }

          //    errorMessage()
          //   .then((data) => {
          //     if(data!= null)
          //     {
          //       console.log(data)
          //     this.$notify.error({
          //       title: '错误',
          //       message: "66666"
          // });
          //     }

          //   })
          //   .catch((e) => {
          //     this.$message.error(e.message);
          //   });
        }, 1000); //1000是1秒
      },

      beforeunloadHandler() {
        this._beforeUnload_time = new Date().getTime();
      },
      /* 表格数据源 */
      datasourceMehod({ where }) {
        return listnockdzl({
          ...where,
          fildes: this.createFilds().toString()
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
      showQueryDialog() {
        this.showQuery = true;
        this.whereForm.zt = '0';
      },
      handleQueryClose() {
        this.whereForm = { ...DEFAULT_SEARCH_FORM };
        this.$refs.whereForm.resetFields();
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
      showQueryDialog() {
        this.showQuery = true;
        this.whereForm.zt = '0';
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
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        }
        return temp;
      },
      getCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        if (field === 'zt') {
          temp = row.zt;
          this.djztData.some((item) => {
            if (item.dm === row.zt) {
              if (row.zt === '0') {
                color = '#00BFFF';
              } else {
                color = '#FF69B4';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        } else if (field === 'xzt') {
          temp = row.xzt;
          this.xztData.some((item) => {
            if (item.dm === row.xzt) {
              if (row.xzt === '0') {
                color = '#00BFFF';
              } else if (row.xzt === '1') {
                color = '#2E8B57';
              } else {
                color = 'red';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        } else if (field === 'ccqy') {
          temp = row.ccqy;
          this.kqbsData.some((item) => {
            if (item.dm === row.ccqy) {
              if (row.ccqy === 'AW') {
                color = '#00BFFF';
              } else if (row.ccqy === 'CH') {
                color = '	#54FF9F';
              } else if (row.ccqy === 'ML') {
                color = '#FF6A6A';
              } else if (row.ccqy === 'PK') {
                color = '	#BA55D3';
              } else if (row.ccqy === 'TC') {
                color = '#F0FFF0';
              } else {
                color = 'red';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        }
        else if (field === 'ckqrzt') {
          temp = row.ckqrzt;
        if (row.ckqrzt === '0') {
          color = 'white';
          label = '就绪';
        } else if (row.ckqrzt === '1') {
          color = 'green';
          label = '完成';
        }
        temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                label +
                '</span><br/>';
              return temp;
      }
        else if (field === 'cklx') {
          temp = row.cklx;
          this.cklxData.some((item) => {
            if (item.dm === row.cklx) {
              if (row.cklx === '0006') {
                color = '#00BFFF';
              } else if (row.cklx === '0018') {
                color = '	#54FF9F';
              } else if (row.cklx === '0070') {
                color = '#FF6A6A';
              } else if (row.cklx === '6034') {
                color = '	#BA55D3';
              } else {
                color = 'red';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        } else if (field === 'zxzt') {
          temp = row.zxzt;
          this.zxztData.some((item) => {
            if (item.dm === row.zxzt) {
              if (row.zxzt === '0') {
                color = '#00BFFF';
              } else {
                color = '#FF69B4';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        } else if (field === 'erpTransferDirect') {
          this.ERPgzztData.some((item) => {
            temp = row.erpTransferDirect;
            if (item.dm === row.erpTransferDirect) {
              if (row.erpTransferDirect === '0') {
                color = '#00BFFF';
              } else if (row.erpTransferDirect === '1') {
                color = '#2E8B57';
              } else {
                color = 'red';
              }
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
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
              temp =
                '<span style="color:black;display:inline-block;background-color:' +
                color +
                ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                item.mc +
                '</span><br/>';
              return true;
            }
          });
        }
        // else if (field === 'yxdj') {
        //     let txt = ''
        //     if (row.yxdj === '2') {
        //         color = '#DC143C'
        //         txt = '高'
        //     }
        //     else if (row.yxdj === '1') {
        //         color = '#FFD700'
        //         txt = '中'
        //     }
        //     else {
        //         color = '#2E8B57'
        //         txt = '低'
        //     }
        //     temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + txt + '</span><br/>'
        // }
        return temp;
      },
      refresh() {
        this.$refs.table.reload();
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
          maintainCkzl({ data: temp, type: lx, table: 'ckzl' })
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

  /* .el-dialog .el-dialog__body {
  flex: 1;
  overflow: auto;
} */
</style>

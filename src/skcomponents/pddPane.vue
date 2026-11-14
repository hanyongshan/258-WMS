<template>
  <div class="ele-body">
    <el-card shadow="never">
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="12">
          <el-col :md="4" :sm="12">
            <el-form-item label="单据号">
              <el-input clearable v-model="where.dh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="状态:">
              <el-select v-model="where.sftz" placeholder="单据状态" class="ele-fluid" clearable>
                <el-option label="未调整" :value="0" />
                <el-option label="已调整" :value="1" />
                <el-option label="全部" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="日期">
              <el-date-picker
                v-model="where.rq"
                type="datetimerange"
                unlink-panels
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd HH:mm:ss"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="品号">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="批号">
              <el-input clearable v-model="where.lpxx" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" @click="reload" icon="el-icon-search" class="ele-btn-icon">查询</el-button>
              <el-button icon="el-icon-refresh-left" @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="ysdh"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        :selection.sync="selection"
        @update:selection="selectionChange"
        @update:current="currentChange"
        @done="done"
        :height="height.height1"
        highlight-current-row
        class="content5s"
        :current.sync="current"
        border
        size="mini"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button @click="openEdit" type="primary" icon="el-icon-plus" class="ele-btn-icon" v-if="hasAddPermission" size="small">添加</el-button>
          <el-button @click="doFinish(current)" type="warning" icon="el-icon-check" class="ele-btn-icon" v-if="hasFinishPermission" size="small" :disabled="!current || current.zt === '2'"
            >审核
          </el-button>
          <el-button @click="exportData" type="info" icon="el-icon-_download" class="ele-btn-icon" v-if="hasExportPermission" size="small">导出 </el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>
        <template slot="sftz" slot-scope="{ row }">
          <span v-html="getCellRender('sftz', row)"></span>
        </template>
        <template slot="action" slot-scope="{ row }">
          <el-popconfirm class="ele-action" title="确定要删除此单据吗？" @confirm="doDelete(row)" v-if="row.zt != 1">
            <el-link type="danger" slot="reference" :underline="false" v-if="hasDeletePermission" icon="el-icon-delete" :disabled="row.zt == 2">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 增加数据 -->
    <el-dialog title="增加盘点记录" :visible.sync="showEdit" width="1500px" @closed="handleClose" fullscreen :close-on-click-modal="false">
      <el-form ref="form" :model="form" label-width="100px" label-position="center" custom-class="ele-dialog-form">
        <el-card shadow="never" header="单据信息" body-style="padding: 22px 22px 0 22px;">
          <el-row :gutter="15">
            <el-col :sm="5">
              <el-form-item label="单号:">
                <el-input v-model="form.dh" placeholder="请输入" :disabled="true" clearable />
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <el-form-item label="入库日期:" prop="rq">
                <el-date-picker type="date" class="ele-fluid" v-model="form.rq" :disabled="true" value-format="yyyy-MM-dd" placeholder="请选择入库日期" />
              </el-form-item>
            </el-col>
            <el-col :sm="10">
              <el-form-item label="备注:">
                <el-input v-model="form.djbz" placeholder="请输入备注" :rows="1" :maxlength="400" type="textarea" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
        <el-card shadow="never" header="库存查询" style="margin-top: -20px" body-style="padding: 22px 22px 0 22px;" width="720px">
          <div style="padding-bottom: 15px">
            <el-form :model="kcxxwhere" label-width="77px" class="ele-form-search">
              <el-row :gutter="24">
                <!-- <el-col :sm="6">
                  <el-form-item label="物料分类:" prop="wzlb">
                    <el-select clearable class="ele-block" v-model="kcxxwhere.wzlb" placeholder="请选择物料状态">
                      <el-option v-for="item in cateList" :key="item.dm" :label="item.mc" :value="item.dm" />
                    </el-select>
                  </el-form-item>
                </el-col> -->
                <el-col :sm="6">
                  <el-form-item label="质量状态:" prop="zlzt">
                    <el-select v-model="kcxxwhere.zlzt" placeholder="请选择质量状态" class="ele-block" clearable>
                      <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <el-form-item label="品号:">
                    <el-input v-model="kcxxwhere.cpbh" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <el-form-item label="品名:">
                    <el-input v-model="kcxxwhere.cpmc" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <el-form-item label="序列号:">
                    <el-input v-model="kcxxwhere.pmh" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="24">
                <el-col :sm="6">
                  <el-form-item label="排号:">
                    <el-input v-model="kcxxwhere.pai" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <el-form-item label="托盘号:">
                    <el-input v-model="kcxxwhere.tpbh" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <el-form-item label="批号:">
                    <el-input v-model="kcxxwhere.lpxx" placeholder="请输入" clearable />
                  </el-form-item>
                </el-col>
                <el-col :sm="6">
                  <div class="ele-form-actions" style="margin-left: 31%">
                    <el-button type="primary" @click="handlLoadKcxx" icon="el-icon-search">搜索</el-button>
                    <el-button icon="el-icon-refresh-left" type="primary" @click="reset1">重置</el-button>
                  </div>
                </el-col>
              </el-row>
              <el-table
                ref="table1"
                :data="kcxxTableData"
                row-key="jlh"
                size="mini"
                highlight-current-row
                :need-page="true"
                border
                :height="height.height1"
                :selection.sync="selection1"
                @selection-change="selectChange"
              >
                <el-table-column type="selection" align="center" width="45"></el-table-column>
                <el-table-column type="index" align="center" label="序号" width="60"></el-table-column>
                <el-table-column prop="pai" label="排号"></el-table-column>
                <el-table-column prop="kwbh" label="库位号"></el-table-column>
                <el-table-column prop="tpbh" label="托盘编号"></el-table-column>
                <el-table-column prop="cpbh" label="品号"></el-table-column>
                <el-table-column prop="cpmc" label="品名"></el-table-column>
                <!-- <el-table-column prop="cpgg1" label="客户"></el-table-column> -->
                <!-- <el-table-column prop="txm" label="条码号"></el-table-column> -->
                <el-table-column prop="pmh" label="序列号"></el-table-column>
                <el-table-column prop="lpxx" label="批号"></el-table-column>
                <el-table-column prop="zlzt" label="质量状态">
                  <template slot-scope="{ row }">
                    <span v-html="getCellRender('zlzt', row)"></span>
                  </template>
                </el-table-column>
                <el-table-column prop="sl" label="原库存数"></el-table-column>
                <!-- <el-table-column prop="jldw" label="计量单位"></el-table-column>
                <el-table-column prop="bzl" label="件装量"></el-table-column> -->
                <el-table-column prop="rksj" label="入库时间"></el-table-column>
                <el-table-column prop="bz" label="备注"></el-table-column>
              </el-table>
              <el-pagination
                style="margin-top: 20px"
                :current-page="page.page"
                :page-size="page.limit"
                :total="total"
                :background="true"
                @size-change="(d) => (page.limit = d) && handlLoadKcxx()"
                @current-change="(d) => (page.page = d) && handlLoadKcxx()"
                :page-sizes="[20, 40, 80, 200]"
                layout="total,sizes, prev, pager, next, jumper"
                class="ele-pagination-circle"
              />
            </el-form>
          </div>
        </el-card>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { listDmMc, listSqlData } from '@/api/common/simpleData';
  import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
  import { listOperate, operateRemove, operateFinish, listOperatekc, addOperate } from '@/api/operate/other';
  import { utils, writeFile } from 'xlsx';

  const DEFAULT_FORM = {
    dh: undefined,
    wzlb: undefined,
    zlzt: undefined,
    cpbh: undefined,
    cpmc: undefined,
    cpgg1: undefined,
    pai: undefined,
    kwbh: undefined
    // mx: []
  };
  export default {
    name: 'ckdPane',
    components: { EleQrCodeSvg },
    props: {
      height: [String, Number, Object],
      hasAddPermission: Boolean,
      hasFinishPermission: Boolean,
      hasTransferPermission: Boolean,
      hasModifyPermission: Boolean,
      hasDeletePermission: Boolean,
      hasExportPermission: Boolean,
      columns: {
        type: Array,
        default() {
          return [
            {
              columnKey: 'selection',
              type: 'selection',
              width: 20,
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
              prop: 'dh',
              label: '单号',
              width: 150,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'rq',
              label: '日期',
              width: 300,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'yhm',
              label: '制单人',
              width: 120,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'sftz',
              label: '单据状态',
              width: 120,
              align: 'center',
              showOverflowTooltip: true,
              slot: 'sftz'
            },
            {
              prop: 'tzr',
              label: '调整人',
              width: 120,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'tzsj',
              label: '调整时间',
              width: 300,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'bz',
              label: '备注',
              align: 'center',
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
    mounted() {
      this.querycateList();
    },
    data() {
      return {
        selection1: [],
        kcxxTableData: [],
        statusList: [
          {
            status: '1',
            name: '待验品'
          },
          {
            status: '2',
            name: '合格品'
          },
          {
            status: '3',
            name: '不良品'
          }
        ],
        form: Object.assign({}, { rq: new Date(), djbz: '' }),
        kcxxwhere: {
          ...DEFAULT_FORM
        },
        //主表seleection
        selection: [],
        // 表格搜索条件
        where: {
          dh: undefined,
          sftz: undefined,
          rq: undefined,
          cpbh: undefined,
          lpxx: undefined
        },
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        cateList: [],
        loading: false,
        kcxzcurrpage: 1,
        page: { page: 1, limit: 20 },
        total: 1
      };
    },
    directives: {
      focus: {
        inserted: function (el) {
          el.querySelector('input').focus();
        }
      }
    },

    watch: {
      showEdit: {
        handler: function () {
          if (this.showEdit) {
            this.handlLoadKcxx();
          }
        }
      }
    },

    methods: {
      done(res) {
        if (res.data.length > 0) {
          this.$refs.table.setCurrentRow(res.data[0]);
          this.tableData = res.data;
        } else {
          this.$refs.table.setCurrentRow(null);
        }
      },
      /* 弹窗关闭回调 */
      onClosed() {
        this.current = {};
        this.kwxxwhere = {};
        this.$refs.kwxxtable.reload({ page: 1 });
      },
      selectionChange(selection) {
        this.$emit('selection-change', selection);
      },
      currentChange(row) {
        this.$emit('current-change', row);
      },
      /* 表格数据源 */
      datasource() {
        return listOperate({
          where: this.where,
          fields: this.createFields().toString()
        });
      },
      /* 基础物料分类查询 */
      querycateList() {
        listDmMc({ table: 'wzlb' })
          .then((list) => {
            this.cateList = list;
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({ where: this.where });
      },
      /* 重置搜索 */
      reset() {
        (this.where = {
          dh: undefined,
          sftz: undefined,
          rq: undefined
        }),
          this.$refs.table.reload({ where: this.where });
      },
      /* 重置搜索 */
      reset1() {
        this.kcxxwhere = {
          ...DEFAULT_FORM
        };
        this.handlLoadKcxx();
      },
      /* 显示增加记录编辑界面 */
      openEdit() {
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
        if (!this.selection1.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }

        this.$confirm('确定创建盘点单吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$messageLoading('请求中..');
            addOperate({
              jlh: this.selection1.map((d) => d.jlh),
              bz: this.form.djbz
            })
              .then((data) => {
                loading.close();
                this.$message.success(data.message);
                this.handleClose();
                this.reload();
                this.showEdit = false;
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
                loading.close();
              });
          })
          .catch(() => {});
      },
      /**
       * 取消和关闭对话框会调用这个方法
       */
      handleClose() {
        this.form = Object.assign({}, { rq: new Date(), djbz: '' });
        this.kcxxwhere = {
          ...DEFAULT_FORM
        };
        this.kcxxTableData = [];
      },

      getCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        if (field === 'zt') {
          value = row.zt;
        } else if (field === 'zlzt') {
          value = row.zlzt;
        } else if (field === 'sftz') {
          value = row.sftz;
        }

        if (field === 'zt') {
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
        if (field === 'zlzt') {
          if (value === '0') {
            color = 'red';
            label = '不合格';
          } else if (value === '1') {
            color = 'yellow';
            label = '待验品';
          } else if (value === '2') {
            color = 'green';
            label = '合格品';
          }
        }

        if (field === 'sftz') {
          if (value === '0') {
            color = 'white';
            label = '未调整';
          } else if (value === '1') {
            color = 'green';
            label = '已调整';
          }
        }

        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + label + '</span><br/>';
        return temp;
      },
      doFinish(row) {
        this.$confirm('确定要审核选中的盘点单吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({
              lock: true
            });
            operateFinish({
              dh: row.dh
            })
              .then((data) => {
                loading.close();
                this.$message.success(data.msg);
                this.reload();
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
                loading.close();
              });
          })
          .catch(() => {});
      },
      //删除
      doDelete(row) {
        const loading = this.$loading({ lock: true });
        operateRemove({ dh: row.dh })
          .then((res) => {
            loading.close();
            this.$message(res.message);
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      handlLoadKcxx() {
        const loading = this.$messageLoading('请求中..');
        listOperatekc({
          where: this.kcxxwhere,
          page: this.page.page,
          limit: this.page.limit,
          fields: 'pai,kwbh,tpbh,cpbh,cpmc,cpgg1,cpgg3,gydw,lpxx,zlzt,sl,jldw,bzl,rksj,bz'
        })
          .then((res) => {
            if (res.list.length > 0) {
              this.kcxxTableData = res.list;
              this.total = res.count;
              this.kcxxTableData = this.kcxxTableData.map((item) => {
                return { ...item, isSelected: false };
              });
              loading.close();
            } else {
              this.kcxxTableData = [];
              loading.close();
            }
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      selectChange(e) {
        console.log();
        this.selection1 = e;
      },
      /* 导出数据 */
      exportData() {
        let arryHead = [];
        let arryFields = [];
        let column = [
          { prop: 'dh', label: '单号' },
          { prop: 'rq', label: '日期' },
          { prop: 'tzsj', label: '调整时间' },
          { prop: 'tzr', label: '调整人' },
          { prop: 'cpbh', label: '物料编号' },
          { prop: 'cpmc', label: '物料名称' },
          { prop: 'cpgg1', label: this.$t('table.cpgg1') },
          { prop: 'ykcs', label: '原库存数' },
          { prop: 'sjsl', label: '实际数' },
          { prop: 'yk', label: '盈亏数' }
        ];
        column.filter((item) => {
          if (item.prop != null) {
            arryHead.push(item.label);
            arryFields.push(item.prop);
          }
        });
        const array = [arryHead];
        if (this.tableData.length == 0) {
          this.$message.error('无盘点记录');
          return;
        }
        let dhs = '';
        this.tableData.forEach((item, index) => {
          dhs += "'" + item.dh + "'";
          dhs += ',';
        });
        dhs += "'" + "'";
        let sql =
          'select ' +
          arryFields.toString() +
          ' from (select a.dh dh,a.rq rq,a.tzsj tzsj,a.tzr tzr,b.cpbh cpbh,' +
          'b.cpmc cpmc,b.cpgg1 cpgg1,b.ykcs ykcs,b.sjsl sjsl,b.yk yk from cppdd a join cppddmx b on a.dh=b.dh where a.dh in (' +
          dhs +
          ')) bb';
        sql += ' order by rq';
        listSqlData({ sql })
          .then((data) => {
            data.forEach((d) => {
              let one = [];
              arryFields.forEach((oneField) => {
                for (let k of Object.keys(d)) {
                  if (oneField === k) {
                    one.push(d[k]);
                  }
                }
              });
              array.push(one);
            });
            const sheetName = 'Sheet1';
            const workbook = {
              SheetNames: [sheetName],
              Sheets: {}
            };
            workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
            writeFile(workbook, '盘点信息.xlsx');
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      }
    }
  };
</script>

<style scoped></style>
<style>
  .content5s tr.current-row > td {
    background-color: #00ff7f !important;
  }

  .content6s tr:hover > td {
    background-color: #00ff7f !important;
  }
</style>

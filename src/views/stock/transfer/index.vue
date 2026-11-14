<template>
  <div class="ele-body">
    <el-card shadow="never" body-style="padding-bottom: 0;">
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="12">
          <el-col :md="4" :sm="12">
            <el-form-item label="转出库位">
              <el-input clearable v-model="where.zckw" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="转入库位">
              <el-input clearable v-model="where.zrkw" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6">
            <el-form-item label="日期">
              <el-date-picker
                v-model="where.scsj"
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
            <el-form-item label="状态:">
              <el-select v-model="where.zt" placeholder="单据状态" class="ele-fluid" clearable>
                <el-option label="就绪中" :value="0" />
                <el-option label="执行中" :value="1" />
                <el-option label="完成" :value="2" />
                <el-option label="未完成" :value="100" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :md="4" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" @click="reload" icon="el-icon-search" class="ele-btn-icon" v-permission="'transfer:order:getlist'">查询</el-button>
              <el-button icon="el-icon-refresh-left" @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>

      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :datasource="datasource"
        :columns="columns"
        :where="where"
        :current.sync="current"
        highlight-current-row
        height="calc(51vh - 261px)"
        tool-class="ele-toolbar-actions"
        @done="done"
        :pagination-style="{ textAlign: 'right' }"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button icon="el-icon-plus" type="primary" size="small" v-permission="'transfer:order:add'" @click="arrangeEdit()">添加</el-button>
          <el-button icon="el-icon-edit" type="primary" size="small" v-permission="'transfer:order:edit'" :disabled="!current || current.zt === '1'" @click="arrangeEdit2()">修改</el-button>
          <el-button icon="el-icon-check" type="primary" size="small" v-permission="'transfer:order:check'" @click="finish(current)" :disabled="!current || current.zt === '1'">审核</el-button>
          <el-button
            @click="putIns"
            type="primary"
            icon="el-icon-upload el-icon--right"
            class="ele-btn-icon"
            size="small"
            v-permission="'transfer:order:transfer'"
            :disabled="!current || current.zt === '1'"
            >转入
          </el-button>
          <el-button icon="el-icon-delete" type="danger" size="small" v-permission="'transfer:order:del'" :disabled="!current || current.zt === '2'" @click="remove(current)">删除</el-button>
        </template>
        <template slot="zt" slot-scope="{ row }">
          <el-tag v-if="row.zt === '0'" type="danger" size="small" effect="dark">就绪中</el-tag>
          <el-tag v-else-if="row.zt === '1'" type="warning" size="small" effect="dark">执行中</el-tag>
          <el-tag v-else-if="row.zt === '2'" type="success" size="small" effect="dark">完成</el-tag>
        </template>
        <template slot="toolkit">
          <crkk-select v-model="entrance" style="width: 100px; padding-right: 10px"></crkk-select>
        </template>
      </ele-pro-table>
      <el-tabs v-model="active" :value="active" class="demo-icon-tabs" style="margin-top: -10px">
        <el-tab-pane label="明细信息" name="info">
          <!-- 数据表格 -->
          <div v-if="current">
            <in-dict-data :zlbh="current.zlbh" />
          </div>
          <div v-else>
            <in-dict-data />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    <!-- 编辑弹窗 -->

    <in-structions-edit :visible.sync="showArrangeEdit" @done="reload" />

    <tray-in-edit2 :data="current" :lx="this.where.lx" :visible.sync="showEdit2" @done="reload" v-on:listenTochildEvent3="showMessageFromChild3" />
  </div>
</template>

<script>
  import InDictData from './in-dict-data';
  import InStructionsEdit from './in-structions-edit';
  import TrayInEdit2 from './tray-in-edit2';
  import crkkSelect from '@/skcomponents/crkk-select.vue';
  import { listTransfer, transferRemove, transferPut, transferFinish, transferUpdate } from '@/api/transfer/other';
  export default {
    name: 'InDictionary',
    components: {
      InDictData,
      InStructionsEdit,
      TrayInEdit2,
      crkkSelect
    },

    data() {
      return {
        active: 'info',
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 45,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'zlbh',
            label: '指令号',
            width: 100,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'zt',
            label: '状态',
            width: 100,
            align: 'center',
            showOverflowTooltip: true,
            slot: 'zt'
          },
          {
            prop: 'zckw',
            label: '转出库位',
            width: 100,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'zctp',
            label: '转出托盘',
            width: 100,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'zrkw',
            label: '转入库位',
            align: 'center',
            width: 100,
            showOverflowTooltip: true
          },
          {
            prop: 'zrtp',
            label: '转入托盘',
            align: 'center',
            width: 100,
            showOverflowTooltip: true
          },
          {
            prop: 'scsj',
            label: '生成时间',
            align: 'center',
            width: 300,
            showOverflowTooltip: true
          },
          {
            prop: 'wcsj',
            label: '完成时间',
            align: 'center',
            width: 300,
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
            align: 'center',
            width: 390,
            showOverflowTooltip: true
          }
        ],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        showEdit2: false,
        showInEdit: false,
        // 编辑回显数据
        editData: null,
        // 搜索表单是否展开
        searchExpand: false,
        showArrangeEdit: false,
        where: { zt: 100 },
        wareData: [],
        entrance: null,
        defaultFilter: ''
      };
    },
    created() {
      if (this.$getJbjs() === 2) {
        //只能看到自己创建的单据
        this.defaultFilter += ' (czr=' + "'" + this.$store.state.user.info.username + "')";
      }
    },
    methods: {
      datasource({ page, limit, where, order }) {
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.zt)) {
          if (and) {
            extra += ' and ';
          }
          if (where.zt != 100) {
            extra += '(zt = ' + where.zt + ')';
          } else {
            extra += '(zt <> 2 )';
          }
          and = true;
        }
        if (!this.$clientUtil.isNull(where.shsj)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(shsj between '" + where.shsj[0] + "' and '" + where.shsj[1] + "')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.zckw)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(zckw like '%" + where.zckw + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.zrkw)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(zrkw like '%" + where.zrkw + "%')";
          and = true;
        }
        if (this.defaultFilter.length > 0) {
          if (and) {
            extra += ' and ';
          }
          extra += this.defaultFilter;
          and = true;
        }

        return listTransfer({ ...order, page, limit, filter: extra, fields: this.createFilds().toString() });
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
      /* 表格渲染完成回调 */
      done(res) {
        if (res.data.length > 0) {
          this.wareData = res.data;
          this.$refs.table.setCurrentRow(res.data[0]);
        }
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({
          where: this.where
        });
      },
      /* 显示编辑 */
      openEdit(row) {
        this.editData = row;
        this.showEdit = true;
      },
      /* 显示编辑 */
      openInEdit(row) {
        this.editData = row;
        this.showInEdit = true;
      },
      arrangeEdit() {
        this.showArrangeEdit = true;
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      arrangeEdit2() {
        if (this.current === null) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.showEdit2 = true;
      },
      /* 删除 */
      remove(row) {
        this.$confirm('确定要删除选中的转库单吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({
              lock: true
            });
            transferRemove({
              zlbh: row.zlbh
            })
              .then((data) => {
                // this.msgSuccess(data.msg);
                loading.close();
                this.$message.success(data.message);
                this.reload();
              })
              .catch((e) => {
                loading.close();
                this.authLoading = false;
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      },
      putIns() {
        this.current.entrance = this.entrance;
        transferPut(this.current)
          .then((data) => {
            this.loading = false;
            this.$message.success(data.message);
            this.reload();
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      finish(row) {
        this.$confirm('确定要审核选中的盘点单吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({
              lock: true
            });
            transferFinish({
              zlbh: row.zlbh
            })
              .then((data) => {
                loading.close();
                this.$message.success(data.msg);
                this.reload();
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
                loading.close();
              });
          })
          .catch(() => {});
      },
      showMessageFromChild3(data) {
        //这里传递过来的记录号，在后台查询所有的信息。返回。
        transferUpdate({
          zrkw: data.kwbh,
          zlbh: this.current.zlbh
        })
          .then((data) => {
            this.$message.success(data.message);
            this.reload();
          })
          .catch((e) => {
            this.authLoading = false;
            this.$message.error(e.message);
          });
      }
      // /* 下拉菜单点击事件 */
      // dropClick(command, row) {
      //   if (command === 'remove') {
      //     this.remove(row);

      //   } else if (command === 'finish') {
      //     this.finish(row);
      //   }
      // }
    }
  };
</script>

<style>
  .dict-table ::v-deep .el-table__row {
    cursor: pointer;
  }

  .dict-table ::v-deep .el-table__row > td:last-child:after {
    content: '\e6e0';
    font-family: element-icons !important;
    font-style: normal;
    font-variant: normal;
    text-transform: none;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    line-height: 1;
    position: absolute;
    right: 10px;
    top: 50%;
    margin-top: -7px;
  }

  .dict-table ::v-deep .el-table__row > td:last-child .cell {
    padding-right: 20px;
  }

  #min66 tr.current-row > td {
    background-color: rgb(248, 202, 113) !important;
  }
</style>

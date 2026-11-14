<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      row-key="mxbh"
      :datasource="datasource"
      :columns="columns"
      :where="where"
      :selection.sync="selection"
      :current.sync="current"
      :parse-data="parseData"
      highlight-current-row
      :pagination-style="{ textAlign: 'right' }"
      tool-class="ele-toolbar-form"
    >
      <!-- 表头工具栏 -->
      <template slot="toolbar">
        <!-- <el-form :model="where" label-width="77px"  class="ele-form-search"  @keyup.enter.native="reload"
                  @submit.native.prevent>
                  <el-row :gutter="12">
                    <el-col :md="6" :sm="12">
                      <el-form-item label="物料编号">
                        <el-input v-model="where.cpbh" placeholder="请输入物料编号" clearable  />
                      </el-form-item>
                    </el-col>
                    <el-col :md="6" :sm="12">
                      <el-form-item  label="批次号">
                        <el-input v-model="where.lpxx" placeholder="请输入批次号" clearable  />
                      </el-form-item>
                    </el-col>
                    <el-col :md="6" :sm="12">
                      <el-form-item class="ele-form-actions">
                        <el-button type="primary" @click="reload" icon="el-icon-search" class="ele-btn-icon" size="small">查询
                        </el-button>
                      </el-form-item>
                    </el-col>
                  </el-row>
        </el-form>-->
        <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
          <el-row :gutter="12">
            <el-col :md="6" :sm="12">
              <el-form-item label="物料编号">
                <el-input v-model="where.cpbh" placeholder="请输入物料编号" clearable />
              </el-form-item>
            </el-col>
            <el-col :md="6" :sm="12">
              <el-form-item label="批次号">
                <el-input v-model="where.lpxx" placeholder="请输入批次号" clearable />
              </el-form-item>
            </el-col>
            <el-col :md="6" :sm="12">
              <div class="ele-form-actions">
                <el-button type="primary" @click="reload" icon="el-icon-search" class="ele-btn-icon">查询</el-button>
              </div>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="zlzt" slot-scope="{ row }">
        <el-tag v-if="row.zlzt === '0'" type="danger" size="small" effect="dark">不良品</el-tag>
        <el-tag v-else-if="row.zlzt === '1'" type="warning" size="small" effect="dark">待验品</el-tag>
        <el-tag v-else-if="row.zlzt === '2'" type="success" size="small" effect="dark">合格品</el-tag>
        <el-tag v-else type="info" size="small" effect="dark">其他</el-tag>
      </template>
      <template slot="qczt" slot-scope="{ row }">
        <el-tag v-if="row.qczt === '0'" type size="small" effect="dark">就绪中</el-tag>
        <el-tag v-else-if="row.qczt === '1'" type="warning" size="small" effect="dark">执行中</el-tag>
        <el-tag v-else-if="row.qczt === '2'" type="success" size="small" effect="dark">完成</el-tag>
        <el-tag v-else type="info" size="small" effect="dark">其他</el-tag>
      </template>
      <template slot="hkzt" slot-scope="{ row }">
        <el-tag v-if="row.hkzt === '0'" type size="small" effect="dark">就绪中</el-tag>
        <el-tag v-else-if="row.hkzt === '1'" type="warning" size="small" effect="dark">执行中</el-tag>
        <el-tag v-else-if="row.hkzt === '2'" type="success" size="small" effect="dark">完成</el-tag>
        <el-tag v-else type="info" size="small" effect="dark">其他</el-tag>
      </template>
      <!-- 操作列 -->
      <!-- <template slot="action" slot-scope="{row}">
        <el-button size="mini" @click="openEdit(row)" icon="el-icon-edit" type="primary" :disabled="row.wapsl===0"
          :underline="false">记录盘点结果
        </el-button>
      </template>-->
    </ele-pro-table>
    <!-- 编辑弹窗 -->

    <in-structions-edit :visible.sync="showArrangeEdit" :data="current" @done="reload" />
  </div>
</template>

<script>
  import InStructionsEdit from './in-structions-edit';
  import { listTransferdata, transferPut } from '@/api/transfer/other';
  export default {
    name: 'InDictData',
    components: { InStructionsEdit },
    props: {
      // 仓库id
      zlbh: String
    },
    data() {
      return {
        // 表格列配置
        columns: [
          // {
          //   prop: 'zlbh',
          //   label: '指令号',
          //   align: 'center',
          //   showOverflowTooltip: true,
          //   minWidth: 60
          // },
          {
            columnKey: 'selection',
            type: 'selection',
            width: 45,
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
            prop: 'cpbh',
            label: '物料编号',
            align: 'center',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 180
          },
          {
            prop: 'cpgg1',
            label: '物料规格',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 180
          },
          {
            prop: 'lpxx',
            label: '批次号',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'zlzt',
            label: '质量状态',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'zlzt'
          },
          {
            prop: 'ykcs',
            label: '原库存数',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'sl',
            label: '转移数量',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'rksj',
            label: '入库时间',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120
          }
        ],
        // 表格搜索条件
        where: {
          zlbh: this.zlbh
        },
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        // 是否显示编辑弹窗
        showArrangeEdit: false,

        showStock: false,

        selection: [],

        allData: []
      };
    },
    methods: {
      datasource({ page, limit, where, order }) {
        return listTransferdata({ ...where, ...order, page, limit });
      },
      parseData(res) {
        this.allData = res.data;
        return res;
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({ page: 1, where: this.where });
      },
      /* 显示编辑 */
      openEdit(row) {
        this.current = row;
        this.showEdit = true;
      },
      // arrangeEdit(row) {
      //   this.current = row;
      //   this.showArrangeEdit = true;
      // },
      putIns() {
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.$confirm('确定要下发指令给WCS吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });

            transferPut({
              jlh: JSON.stringify(this.selection.map((d) => d.jlh))
            })
              .then((data) => {
                loading.close();
                this.$message({ type: 'success', message: data.msg });
                this.reload();
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      }
    },
    watch: {
      // 监听仓库id变化
      zlbh() {
        this.where.zlbh = this.zlbh;
        this.reload();
      }
    }
  };
</script>

<style>
  #min66 tr.current-row > td {
    background-color: rgb(248, 202, 113) !important;
  }
</style>

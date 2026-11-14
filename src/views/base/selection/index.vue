<template>
  <div class="ele-body">
    <el-card shadow="never" body-style="padding-bottom: 0;">
      <el-row :gutter="15">
        <el-col :lg="9" style="margin-bottom: 15px">
          <!-- 数据表格 -->
          <ele-pro-table
            ref="table"
            :datasource="listDataSource"
            :columns="columns"
            height="calc(100vh - 261px)"
            :toolkit="[]"
            :need-page="false"
            :current.sync="current"
            highlight-current-row
            class="dict-table"
            tool-class="ele-toolbar-actions"
            @done="done"
          >
            <!-- 表头工具栏 -->
            <template slot="toolbar">
              <el-button @click="openEdit(null)" type="primary" icon="el-icon-plus" class="ele-btn-icon" v-permission="'base:selection:add'" size="small">添加</el-button>
              <el-button @click="remove(current)" type="danger" icon="el-icon-delete" class="ele-btn-icon" v-permission="'base:selection:del'" size="small">删除</el-button>
            </template>
          </ele-pro-table>
        </el-col>
        <el-col :lg="15" style="margin-bottom: 15px">
          <!-- 数据字典项列表 :disabled="this.wareData.length!=0"-->
          <selection-data v-if="current" :dict-id="current.sbm" />
        </el-col>
      </el-row>
    </el-card>
    <!-- 编辑弹窗 -->
    <selection-edit :visible.sync="showEdit" :data="editData" @done="reload" />
  </div>
</template>

<script>
  import SelectionData from './selection-data';
  import SelectionEdit from './selection-edit';
  import { removeSelection, listSelection } from '@/api/base/selection';
  export default {
    name: 'Selection',
    components: { SelectionData, SelectionEdit },
    data() {
      return {
        // 表格数据接口
        url: '/selection/getlist',
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 60,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'sbm',
            label: '数据类型',
            align: 'center',
            showOverflowTooltip: true
          }
        ],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        // 编辑回显数据
        editData: null,
        wareData: []
      };
    },
    methods: {
      listDataSource({ page, limit, where, order }) {
        return listSelection({ ...where, ...order, page, limit });
      },
      /* 表格渲染完成回调 */
      done(res) {
        if (res.length > 0) {
          this.wareData = res;
          this.$refs.table.setCurrentRow(res[0]);
        }
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload();
      },
      /* 显示编辑 */
      openEdit(row) {
        this.editData = row;
        this.showEdit = true;
      },

      /* 删除 */
      remove(row) {
        this.$confirm('确定要删除选中的全部选择项吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });
            removeSelection({ sbm: row.sbm })
              .then((res) => {
                loading.close();
                this.$message.success(res);
                this.reload();
              })
              .catch((e) => {
                loading.close();
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      }
    }
  };
</script>

<style scoped>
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
</style>

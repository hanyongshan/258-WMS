<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      :datasource="listDataSource"
      :columns="columns"
      :where="where"
      :need-page="false"
      :current.sync="current"
      height="calc(100vh - 261px)"
      tool-class="ele-toolbar-form">
      <template slot="toolbar">
        <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'base:selection:addmx'"
            @click="openEdit(null)">添加
          </el-button>
      </template>
      <template slot="action" slot-scope="{row}">
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            v-permission="'base:selection:editmx'"
            @click="openEdit(row)">修改
          </el-link>

          <el-popconfirm
            class="ele-action"
            title="确定要删除此选择项吗？"
            @confirm="remove(row)">
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              v-permission="'base:selection:delmx'"
              icon="el-icon-delete">删除
            </el-link>
          </el-popconfirm>
        </template>
      
    </ele-pro-table>
    <selection-data-edit
      :data="current"
      :visible.sync="showEdit"
      :dict-id="dictId"
      @done="reload"/>

  </div>
</template>

<script>
import SelectionDataEdit from './selection-data-edit';
import { listSelectionData, removeSelectionData } from '@/api/base/selection';
export default {
  name: 'SelectionData',
  components: {SelectionDataEdit},
  props: {
    // 仓库id
    dictId: String
  },
  data() {
    return {
      // 表格数据接口
      url: '/selectiondata/getlist',
      // 表格列配置
      columns: [
        {
          prop: 'xx',
          label: '可选择项',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'sfyx',
          label: '物料状态',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 100,
           formatter: (row, column, cellValue) => {
            return ['禁用', '启用'][cellValue];
          }  
        },
        {
          columnKey: 'action',
          label: '操作',
          width: 280,
          align: 'center',
          resizable: false,
          slot: 'action'
        }
      ],
      // 表格搜索条件
      where: {
        dictId: this.dictId
      },
      // 当前编辑数据
      current: null,
      showEdit: false
     
    };
  },
  methods: {
     listDataSource({ page, limit, where, order }) {
      return listSelectionData({ ...where, ...order, page, limit });
    },
    /* 刷新表格 */
    reload() {
      this.$refs.table.reload({ where: this.where});
    },
    /* 显示编辑 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    },
    
    /* 删除 */
    remove(row) {
      const loading = this.$loading({lock: true});
      removeSelectionData({xx:row.xx,sbm: this.dictId}).then(res => {
        loading.close();
          this.$message({type: 'success', message: res});
          this.reload();
      }).catch(e => {
        loading.close();
        this.$message.error(e.message);
      });
    }
  },
  watch: {
    // 监听仓库id变化
    dictId() {
      this.where.dictId = this.dictId;
      this.reload();
    }
  }
  
}
</script>

<style scoped>
</style>

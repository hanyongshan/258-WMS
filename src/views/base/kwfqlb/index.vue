<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        row-key="dm"
        :columns="columns"
        :datasource="datasource"
        default-expand-all
        :need-page="false"
        :parse-data="parseData"
        @done="onDone"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'base:wzlb:add'"
            @click="openEdit()"
          >添加</el-button>
          <el-button class="ele-btn-icon" size="small" @click="expandAll">展开全部</el-button>
          <el-button class="ele-btn-icon" size="small" @click="foldAll">折叠全部</el-button>
        </template>
        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-plus"
            @click="openEdit(null, row.dm)"
            v-permission="'base:kwfqlb:add'"
          >添加</el-link>
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            @click="openEdit(row)"
            v-permission="'base:kwfqlb:edit'"
          >修改</el-link>
          <el-popconfirm class="ele-action" title="确定要删除吗？" @confirm="remove(row)">
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              icon="el-icon-delete"
              v-permission="'base:kwfqlb:delete'"
            >删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <wzlb-edit
      :data="current"
      :parent-id="parentId"
      :menu-list="menuList"
      :visible.sync="showEdit"
      @done="reload"
    />
  </div>
</template>

<script>
import WzlbEdit from './components/wzlb-edit';
import { maintainOtherTable } from '@/api/base/othetable';
import { listSqlData } from '@/api/common/simpleData'
export default {
  name: 'Wzlb',
  components: { WzlbEdit },
  data() {
    return {
      // 表格列配置
      columns: [
        {
          columnKey: 'index',
          type: 'index',
          width: 45,
          align: 'center',
          showOverflowTooltip: true,
          fixed: 'left'
        },
        {
          prop: 'dm',
          label: '代码',
          showOverflowTooltip: true,
          minWidth: 110,
        },
        {
          prop: 'mc',
          label: '名称',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          columnKey: 'action',
          label: '操作',
          width: 190,
          align: 'center',
          resizable: false,
          slot: 'action'
        }
      ],
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
      // 全部菜单数据
      menuList: [],
      // 上级菜单id
      parentId: null
    };
  },
  methods: {
    /* 表格数据源 */
    datasource() {
      let sql = 'select dm,mc,gsdl from wzlb'
      return listSqlData({ sql })
    },
    /* 数据转为树形结构 */
    parseData(data) {
      return this.$util.toTreeData({
        data: data,
        idField: 'dm',
        parentIdField: 'gsdl'
      });
    },
    /* 表格渲染完成回调 */
    onDone({ data }) {
      // if (!this.menuList.length) 
      // {
      //   this.menuList = data;
      // }
      this.menuList = data;
    },
    /* 刷新表格 */
    reload(where) {
      this.$refs.table.reload({ where: where });
    },
    /* 显示编辑 */
    openEdit(row, parentId) {
      this.current = row;
      this.parentId = parentId;
      this.showEdit = true;
    },
    /* 删除 */
    remove(row) {
      if (row.children?.length) {
        this.$message.error('请先删除子节点');
        return;
      }
      const loading = this.$loading({ lock: true });
      maintainOtherTable({ 'table': 'wzlb', 'key': 'dm', 'opr': '3', 'dm': row.dm })
        .then((msg) => {
          loading.close();
          this.$message.success(msg);
          this.reload();
        })
        .catch((e) => {
          loading.close();
          this.$message.error(e.message);
        });
    },
    /* 展开全部 */
    expandAll() {
      this.$refs.table.toggleRowExpansionAll(true);
    },
    /* 折叠全部 */
    foldAll() {
      this.$refs.table.toggleRowExpansionAll(false);
    },
  }
};
</script>

<style scoped></style>

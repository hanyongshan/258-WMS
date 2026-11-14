<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      :columns="columns"
      :datasource="datasource"
      :selection.sync="selection"
      height="calc(100vh - 265px)"
      full-height="calc(100vh - 116px)"
      tool-class="ele-toolbar-form"
      cache-key="systemDictDataTable"
      :need-page="false"
    >
      <!-- 表头工具栏 -->
      <template v-slot:toolbar>
        <div>
          <el-button size="small" type="primary" icon="el-icon-plus" class="ele-btn-icon" @click="openEdit()" :disabled="dm == null"> 添加 </el-button>
        </div>
      </template>
      <!-- 操作列 -->
      <template v-slot:action="{ row }">
        <el-link type="primary" :underline="false" icon="el-icon-edit" @click="openEdit(row)"> 修改 </el-link>
        <el-popconfirm class="ele-action" title="确定要删除此明细项吗？" @confirm="remove(row)">
          <template v-slot:reference>
            <el-link type="danger" :underline="false" icon="el-icon-delete"> 删除 </el-link>
          </template>
        </el-popconfirm>
      </template>
    </ele-pro-table>
    <!-- 编辑弹窗 -->
    <dict-data-edit :visible.sync="showEdit" :data="current" :dm="dm" @done="reload" />
  </div>
</template>

<script>
  import DictDataEdit from './dict-data-edit.vue';

  import { maintainOtherTable } from '@/api/base/othetable/index';
  import { listSqlData } from '@/api/common/simpleData';

  export default {
    components: { DictDataEdit },
    props: {
      // 字典id
      dm: String
    },
    data() {
      return {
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
            prop: 'dm',
            label: '配套代码',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 40
          },
          {
            prop: 'cpbh',
            label: '料号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpmc',
            label: '品名',
            sortable: 'custom',
            showOverflowTooltip: true,
            width: 110
          },
          // {
          //   prop: 'cpgg1',
          //   label: this.$t('table.cpgg1'),
          //   sortable: 'custom',
          //   showOverflowTooltip: true,
          //   minWidth: 100
          // },
          {
            prop: 'sl',
            label: '重量(KG)',
            sortable: 'custom',
            showOverflowTooltip: true,
            width: 90
          },
          {
            prop: 'createTime',
            label: '创建时间',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110,
            formatter: (_row, _column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 130,
            align: 'center',
            resizable: false,
            slot: 'action',
            showOverflowTooltip: true
          }
        ],
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        //明细表
        detlTable: 'ptxx_detl'
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit, where, order }) {
        return listSqlData({
          sql: "select dm,cpbh,cpmc,cpgg1,sl,createTime from ptxx_detl where dm='" + this.dm + "'"
        });
      },
      /* 刷新表格 */
      reload(where) {
        this.$refs.table.reload({ page: 1, where: where });
      },
      /* 显示编辑 */
      openEdit(row) {
        this.current = row;
        this.showEdit = true;
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        maintainOtherTable({ dm: row.dm, key: 'dm,cpbh', table: this.detlTable, opr: '3', cpbh: row.cpbh })
          .then((msg) => {
            loading.close();
            this.$message.success(msg);
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      }
    },
    watch: {
      // 监听字典id变化
      dm() {
        this.reload();
      }
    }
  };
</script>

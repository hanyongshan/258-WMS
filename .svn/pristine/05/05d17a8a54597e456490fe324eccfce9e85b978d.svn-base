<template>
  <div class="ele-body">
    <el-card shadow="never">
       <el-form
        :model="where"
        label-width="90px"
        class="ele-form-search"
        @keyup.enter.native="reload"
        @submit.native.prevent
      >
        <el-row :gutter="18">
          <el-col :md="6" :sm="12">
            <el-form-item label="配置项ID:">
              <el-input clearable v-model="where.ID_pzx" placeholder="请输入" />
            </el-form-item>
          </el-col>
         <el-col :md="6" :sm="12">
            <el-form-item label="配置项名称:">
              <el-input clearable v-model="where.pzsm" placeholder="请输入" />
            </el-form-item>
          </el-col>

          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button
                type="primary"
                icon="el-icon-search"
                class="ele-btn-icon"
                @click="reload"
                v-permission="'cppdy:tptm:select'"
                >查询</el-button
              >
              <el-button v-permission="'cppdy:tptm:reset'" @click="reset"
                >重置</el-button
              >
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :datasource="datasourceMehod"
        :columns="columns"
        :where="where"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
        cache-key="systemconfigTable"
      >
        <!-- 操作列 -->
        <template slot="action" slot-scope="{row}">
          <el-link
            type="primary"
            v-permission="'system:config:edit'"
            :underline="false"
            icon="el-icon-edit"
            @click="openEdit(row)"
          >修改</el-link>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <config-edit :data="current" :visible.sync="showEdit" @done="reload" />
  </div>
</template>

<script>
import ConfigEdit from './config-edit';
import { listData } from '@/api/base/othetable';
export default {
  name: 'Configure',
  components: { ConfigEdit },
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
          prop: 'ID_pzx',
          label: '配置项ID',
          showOverflowTooltip: true,
          minWidth: 150
        },

        {
          prop: 'pzsm',
          label: '配置项名称',
          showOverflowTooltip: true,
          minWidth: 150
        },

        {
          prop: 'dqz',
          label: '当前值',
          showOverflowTooltip: true,
          minWidth: 150
        },
        {
          prop: 'mrz',
          label: '默认值',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'qzfw',
          label: '取值范围',
          showOverflowTooltip: true,
          minWidth: 150
        },
        {
          prop: 'bz',
          label: '备注',
          showOverflowTooltip: true,
          minWidth: 180
        },
        {
          prop: 'xgsj',
          label: '修改时间',
          showOverflowTooltip: true,
          minWidth: 110,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue);
          }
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
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
       where: {},
    };
  },
  methods: {
    datasourceMehod({ page, limit, where }) {
      return listData({ ...where, fildes: this.createFilds().toString() + ',ID_pzx', page, limit, 'table': 'sys_config', 'key': 'sys_config.ID_pzx' });
    },
    createFilds() {
      let arry = []
      this.columns.filter(item => {
        if (item.prop != null) {
          arry.push(item.prop)
        }

      })
      return arry
    },
    query() {
      this.$refs.table.reload();
    },
    /* 重置搜索 */
    reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
    /* 刷新表格 */
    reload() {
      this.query();
    },
    /* 显示编辑 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    }
  }
}
</script>

<style scoped>
</style>

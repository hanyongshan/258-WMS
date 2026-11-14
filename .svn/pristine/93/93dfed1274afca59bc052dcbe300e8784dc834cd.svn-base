<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      :columns="columns"
      :datasource="datasource"
      height="calc(100vh - 261px)"
      tool-class="ele-toolbar-form"
    >
      <!-- 表头工具栏 -->
      <template slot="toolbar">
        <org-user-search @search="reload">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            @click="openEdit()"
            v-permission="'base:user:add'"
          >添加</el-button>
        </org-user-search>
      </template>
      <!-- 角色列 -->
      <template slot="roles" slot-scope="{ row }">
        <el-tag
          v-for="item in row.roles"
          :key="item.roleId"
          type="primary"
          size="mini"
          :disable-transitions="true"
        >{{ item.roleName }}</el-tag>
      </template>
      <!-- 状态列 -->
      <template slot="status" slot-scope="{ row }">
        <el-switch
          :active-value="'1'"
          :inactive-value="'0'"
          v-model="row.sfyx"
          @change="editStatus(row)"
          v-permission="'base:user:edit'"
        />
      </template>
      <!-- 操作列 -->
      <template slot="action" slot-scope="{ row }">
        <el-link
          type="primary"
          :underline="false"
          icon="el-icon-edit"
          @click="openEdit(row)"
          v-permission="'base:user:edit'"
        >修改</el-link>
        <el-popconfirm class="ele-action" title="确定要删除此用户吗？" @confirm="remove(row)">
          <el-link
            type="danger"
            slot="reference"
            :underline="false"
            icon="el-icon-delete"
            v-permission="'base:user:delete'"
          >删除</el-link>
        </el-popconfirm>
      </template>
    </ele-pro-table>
    <!-- 编辑弹窗 -->
    <org-user-edit
      :data="current"
      :visible.sync="showEdit"
      :organization-list="organizationList"
      :organization-id="organizationId"
      @done="reload"
    />
  </div>
</template>

<script>
import OrgUserSearch from './org-user-search';
import OrgUserEdit from './org-user-edit';
import { listData, maintainOtherTable } from '@/api/base/othetable';
export default {
  name: 'OrgUserList',
  components: { OrgUserSearch, OrgUserEdit },
  props: {
    // 机构id
    organizationId: String,
    // 全部机构
    organizationList: Array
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
          showOverflowTooltip: true,
          fixed: 'left'
        },
        {
          prop: 'rygh',
          label: '工号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'ryxm',
          label: '姓名',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'gender',
          label: '性别',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 80,
          formatter: (row, column, cellValue) => {
            return ['未知', '男', '女'][cellValue];
          }
        },
        {
          prop: 'phone',
          label: '手机号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'createTime',
          label: '创建时间',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue);
          }
        },
        {
          prop: 'sfyx',
          label: '状态',
          align: 'center',
          sortable: 'custom',
          width: 80,
          resizable: false,
          slot: 'status'
        },
        {
          prop: 'bz',
          label: '备注',
          align: 'center',
          width: 80,
        },
        {
          columnKey: 'action',
          label: '操作',
          width: 130,
          align: 'center',
          resizable: false,
          slot: 'action',
          fixed: 'right'
        }
      ],
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false
    };
  },
  methods: {
    /* 表格数据源 */
    datasource({ page, limit, where }) {
      return listData({
        ...where, fildes: this.createFilds().toString(),
        page,
        limit,
        organizationId: this.organizationId,
        'table': 'ryxx', 'key': 'rygh'
      });
      // return pageUsers({
      //   ...where,
      //   ...order,
      //   page,
      //   limit,
      //   organizationId: this.organizationId
      // });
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
      maintainOtherTable({ rygh: row.rygh, 'table': 'ryxx', 'key': 'rygh', 'opr': '3' })
        // removeUser(row.userId)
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
    /* 更改状态 */
    editStatus(row) {
      const loading = this.$loading({ lock: true });
      maintainOtherTable({ rygh: row.rygh, sfyx: row.sfyx, 'table': 'ryxx', 'key': 'rygh', 'opr': '2' })
        // updateUserStatus(row.userId, row.status)
        .then((msg) => {
          loading.close();
          this.$message.success(msg);
        })
        .catch((e) => {
          loading.close();
          row.status = !row.status ? '1' : '0';
          this.$message.error(e.message);
        });
    }
  },
  watch: {
    // 监听机构id变化
    organizationId() {
      this.reload();
    }
  }
};
</script>

<style scoped></style>

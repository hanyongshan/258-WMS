<template>
  <div class="ele-body">
    <el-card shadow="never">
      <el-form ref="queryForm" :model="queryParams" :inline="true">
        <el-form-item>
          <el-input
            v-model="queryParams.cpmc"
            placeholder="物料名称"
            clearable
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item>
           <wzlb-select v-model="queryParams.wzlb"></wzlb-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleQuery">搜索</el-button>
          <el-button icon="el-icon-refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <ele-pro-table ref="table" :datasource="datasource" :columns="tableHeader">
      <template slot="toolbar">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            @click="openEdit()"
          >
            新建
          </el-button>
           <el-button
            size="small"
            icon="el-icon-upload2"
            class="ele-btn-icon"
            @click="openImport"
          >
            导入
          </el-button>
           <el-button
            size="small"
            type="primary"
            icon="el-icon-download"
            class="ele-btn-icon"
            @click="exportData"
          >
            导出
          </el-button>
        </template>
        <!-- 操作类型列 -->
        <template slot="sfyx" slot-scope="{ row }">
          <el-tag size="mini" :disable-transitions="true" :type="['danger', 'primary'][row.sfyx]">
            {{
              ['否', '是'][row.sfyx]
            }}
          </el-tag>
        </template>
        <template slot="pict" slot-scope="{ row }">
          <el-popover
            placement="right"
            title
            trigger="hover"
            @show="showPopver(row)"
            @hide="hidePopver(row)"
          >
            <img :src="row.pict" />
            <img
              slot="reference"
              :src="row.pict"
              :alt="row.pict"
              style="max-height: 50px;max-width: 60px"
            />
          </el-popover>
        </template>
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" @click="openEdit(row)">修改</el-link>
          <el-popconfirm class="ele-action" title="确定要删除吗？" @confirm="handleDelete(row)">
            <el-link type="danger" slot="reference" :underline="false" icon="el-icon-delete">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <cpxx-edit :visible.sync="showEdit" :data="current" @done="handleQuery" />
     <!-- 导入弹窗 -->
    <cpxx-import :visible.sync="showImport" @done="handleQuery" />
  </div>
</template>

<script>
import CpxxEdit from './components/cpxx-edit';
import WzlbSelect from '@/skcomponents/wzlb-select';
import { utils, writeFile } from 'xlsx';
import CpxxImport from './components/cpxx-import';
import { list, del } from '@/api/base/cpxx';
export default {
  name: 'cpxx',
  data() {
    return {
      // 选中数组
      ids: [],
      queryParams: {
        queryMode: 'page',
        cpmc: undefined,
        wzlb : undefined,
      },

      tableHeader: [
        {
          columnKey: 'index',
          type: 'index',
          width: 45,
          align: 'center',
          showOverflowTooltip: true,
          fixed: 'left'
        },
        {
          prop: 'wzlb',
          label: '类别',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpbh',
          label: '物料编号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpmc',
          label: '物料描述',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cpgg1',
          label: '物料规格',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'jldw',
          label: '计量单位',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'cfkwFqsx',
          label: '分区类别',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'sfyx',
          label: '是否启用',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110,
          slot: 'sfyx'
        },
        {
          prop: 'creation_date',
          label: '创建时间',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'last_update_date',
          label: '更新时间',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'bz',
          label: '备注',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        {
          prop: 'pict',
          label: '图片',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110,
          slot: 'pict'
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
      rules: {
        wzlb: [
          { required: true, message: '请选择物料分类', trigger: 'blur' }
        ],
        cpbh: [
          { required: true, message: '请输入物料编号', trigger: 'blur' }
        ],
        cpmc: [
          { required: true, message: '请输入物料描述', trigger: 'blur' }
        ],
        pict: [
          { required: true, message: '请上传物料图片', trigger: 'blur' }
        ]
      },
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
       // 是否显示导入弹窗
      showImport: false
    }
  },
  methods: {
    /* 表格数据源 */
    datasource({ page, limit, where }) {
      return list({ ...where, fildes: this.createFilds().toString(), page, limit });
    },
    // handleDelete(row) {
    //   const ids = row.cpbh || this.ids.join(',')
    //   this.$confirm('是否确认删除选中的数据项?', '警告', {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   }).then(function () {
    //     return del(ids)
    //   }).then(() => {
    //     this.$message.success('删除成功')
    //     this.handleQuery()
    //   }).catch(() =>
    //     this.$message.info('已取消删除')
    //   )
    // },
    handleDelete(row) {
      const loading = this.$loading({ lock: true });
      del(row.cpbh)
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
    createFilds() {
      let arry = []
      this.tableHeader.filter(item => {
        if (item.prop != null) {
          arry.push(item.prop)
        }

      })
      return arry
    },
    /* 刷新表格 */
    handleQuery() {
      this.$refs.table.reload({ page: 1, where: this.queryParams });
    },
    handleReset() { },
    // 监听弹框显示时的方法
    showPopver() {
      // 处理
      // row.pict = '004.jpg'
    },
    // 监听弹框隐藏时的方法
    hidePopver() {
      // 处理
      // row.pict = 'favicon.ico'
    },
    /* 打开编辑弹窗 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    },
     /* 打开导入弹窗 */
      openImport() {
        this.showImport = true;
      },
       /* 导出数据 */
      exportData() {
        const array = [
          [
            '账号',
            '用户名',
            'IP地址',
            '设备型号',
            '操作系统',
            '浏览器',
            '操作类型',
            '备注',
            '登录时间'
          ]
        ];
        const loading = this.$loading({ lock: true });
        list()
          .then((data) => {
            loading.close();
            data.forEach((d) => {
              array.push([
                d.username,
                d.nickname,
                d.ip,
                d.device,
                d.os,
                d.browser,
                ['登录成功', '登录失败', '退出登录', '刷新TOKEN'][d.loginType],
                d.comments,
                this.$util.toDateString(d.createTime)
              ]);
            });
            this.$util.exportSheet(XLSX, array, '登录日志');
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
  },
  components: { CpxxEdit,CpxxImport,WzlbSelect }
}
</script>

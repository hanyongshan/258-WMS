<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form
        :model="where"
        label-width="77px"
        class="ele-form-search"
        @keyup.enter.native="reload"
        @submit.native.prevent
      >
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="代码:">
              <el-input clearable v-model="where.dm" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="名称:">
              <el-input clearable v-model="where.mc" placeholder="请输入" />
            </el-form-item>
          </el-col>

          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button
                type="primary"
                icon="el-icon-search"
                class="ele-btn-icon"
                @click="reload"
                @done="done"
              >查询</el-button>
              <el-button @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="dm"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        highlight-current-row
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button
            @click="openEdit(null)"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'base:khxx:add'"
            size="small"
          >添加</el-button>
                <el-button
              size="small"
              icon="el-icon-_download"
              class="ele-btn-icon"
              type="warning"
              @click="sync"
              v-permission="'base:khxx:download'"
            >下载档案</el-button>
        </template>

        <!-- 操作列 -->
        <template slot="action" slot-scope="{row}">
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            v-permission="'base:khxx:edit'"
            @click="openEdit(row)"
          >修改</el-link>

          <el-popconfirm class="ele-action" title="确定要删除此条记录吗？" @confirm="remove(row)">
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              v-permission="'base:khxx:delete'"
              icon="el-icon-delete"
            >删除</el-link>
          </el-popconfirm>
        </template>
        <!-- <template slot="bgzx" slot-scope="{ row }">
          <el-tag v-for="item in row.bgzx.split(',')" :key="item" size="mini" type="primary" :disable-transitions="true"
            v-if="row.bgzx != ''">
            {{ getbgzxName(item) }}
          </el-tag>
        </template> -->
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <khxx-edit :data="current" :visible.sync="showEdit" @done="reload" :ckkdata="ckkdata"  :bgzxdata="bgzxdata"/>
  </div>
</template>

<script>
import KhxxEdit from './khxx-edit';
import { listData, maintainOtherTable,syncKhxx } from '@/api/base/othetable';
import { getSysConfig,listDmMc } from '@/api/common/simpleData';
export default {
  name: 'khxx',
  components: { KhxxEdit },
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
          label: '代码',
          showOverflowTooltip: true,
          minWidth: 80
        },
        {
          prop: 'mc',
          label: '名称',
          minWidth: 320,
          showOverflowTooltip: true
        },
        // {
        //   prop: '限定分拣口',
        //   label: '限定分拣口',
        //   showOverflowTooltip: true,
        //   minWidth: 230
        // },
        // {
        //   prop: '限定出库口',
        //   label: '限定出口',
        //   showOverflowTooltip: true,
        //   minWidth: 230
        // },
        // {
        //   prop: 'bgzx',
        //   label: '限定管理中心',
        //   showOverflowTooltip: true,
        //   minWidth: 180
        // },
        // {
        //   prop: 'lxr',
        //   label: '联系人',
        //   showOverflowTooltip: true,
        //   minWidth: 80
        // },

        // {
        //   prop: 'lxdh',
        //   label: '联系电话',
        //   showOverflowTooltip: true,
        //   minWidth: 110
        // },
        // {
        //   prop: 'txdz',
        //   label: '通讯地址',
        //   showOverflowTooltip: true,
        //   minWidth: 300
        // },
        {
          prop: 'bz',
          label: '备注',
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          prop: 'sfyx',
          label: '是否启用',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 90,
          formatter: (row, column, cellValue) => {
            return ['禁用', '启用'][cellValue];
          }
        },
        {
          prop: 'creation_date',
          label: '创建时间',
          showOverflowTooltip: true,
          minWidth: 150,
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
      // 表格搜索条件
      where: { dm: this.dm, mc: this.mc },
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
      datasource: [],
      bgzxdata: [],
      ckkdata:[]
    };
  },
  created() {
    getSysConfig({ 'pzx': 'srkz.kxckk' }).then(response => {
      let back = response[0][0].toString()
      let temp = back.split(",")
      this.ckkdata = []
      temp.forEach(element => {
        this.ckkdata.push({ 'id': element, 'value': element })
      });
    });
    listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'gzzx' }).then(response => {
      this.bgzxdata = response

    });
  },
  methods: {
    /* 表格数据源 */
    datasourceMehod({ page, limit, where }) {
      return listData({ ...where, fildes: this.createFilds().toString(), page, limit, 'table': 'khxx', 'key': 'dm' });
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
    done(res) {
      this.datasource = res.data

    },
    query() {
      this.$refs.table.reload({ where: this.where });
    },

    /* 刷新表格 */
    reload() {
      this.query();
    },
    /* 重置搜索 */
    reset() {
      this.where = {};
      this.$nextTick(() => {
        this.reload();
      });
    },
    /* 显示编辑 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    },
      sync() {
      const loading = this.$loading({ lock: true });
      syncKhxx().then(res => {
        loading.close();
        this.$message({ type: 'success', message: res });
        this.reload();
      }).catch(e => {
        loading.close();
        this.$message.error(e.message);
      });
    },

    /* 删除 */
    remove(row) {
      const loading = this.$loading({ lock: true });
      maintainOtherTable({ dm: row.dm, 'table': 'khxx', 'key': 'dm', 'opr': '3' }).then(res => {
        loading.close();
        this.$message({ type: 'success', message: res });
        this.reload();
      }).catch(e => {
        loading.close();
        this.$message.error(e.message);
      });
    },
    getbgzxName(id) {
      let temp = this.bgzxdata.find((item, i) => {
        return item.dm === id
      });
      if (temp != null) {
        return temp.mc
      }
      else {
        return null
      }
    },
  }
}
</script>

<style scoped>
</style>

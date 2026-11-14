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
        <el-row :gutter="5">
          <el-col :md="6">
            <el-form-item label="生成时间:">
              <el-date-picker
                v-model="where.scsj"
                value-format="yyyy-MM-dd HH:mm:ss"
                type="datetimerange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="状态:">
              <el-select v-model="where.zt" placeholder="指令状态" class="ele-fluid" clearable>
                <el-option label="就绪" :value="0" />
                <el-option label="执行中" :value="1" />
                <el-option label="完成" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="库位号:">
              <el-input clearable v-model="where.kwbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="托盘号:">
              <el-input clearable v-model="where.tpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6">
            <div class="ele-form-actions">
              <el-button
                type="primary"
                icon="el-icon-search"
                class="ele-btn-icon"
                v-permission="'tray:in:getlist'"
                @click="reload"
              >查询</el-button>
              <el-button v-permission="'tray:in:reset'" @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="zlbh"
        :columns="columns"
        :datasource="datasource"
        :selection.sync="selection"
      >
        <!-- 表头工具栏  v-if="$hasPermission('tray:in:add')" -->
        <template slot="toolbar">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'tray:in:add'"
            @click="openEdit(null)"
          >添加</el-button>
          <el-button
            size="small"
            type="warning"
            icon="el-icon-delete"
            class="ele-btn-icon"
            v-permission="'tray:in:del'"
            @click="removeInstruction()"
          >删除</el-button>
          <el-button
            size="small"
            type="warning"
            icon="el-icon-check"
            class="ele-btn-icon"
            v-permission="'tray:in:del'"
            @click="finishInstruction()"
          >审核</el-button>
          <el-button
            @click="executeSelectedInst('IN')"
            type="primary"
            icon="el-icon-_share"
            class="ele-btn-icon"
            size="small"
          >送入托盘</el-button>
          <span  style="position: relative;left: 805px;top: 2px;">请选择出入库口</span>
        </template>
        
         <!-- <template slot="toolkit">
           <crkk-select v-model="entrance" style="width: 210px;margin-right:10px"></crkk-select>
          </template> -->
        <template slot="zt" slot-scope="{ row }">
          <el-tag v-if="row.zt === '0'" type="primary" size="mini">就绪</el-tag>
          <el-tag v-else-if="row.zt === '1'" type="warning" size="mini">执行中</el-tag>
          <el-tag v-else-if="row.zt === '2'" type="success" size="mini">完成</el-tag>
          <el-tag v-else-if="row.zt === '3'" type="danger" size="mini">满入</el-tag>
          <el-tag v-else-if="row.zt === '4'" type="danger" size="mini">空出</el-tag>
          <el-tag v-else-if="row.zt === '5'" type="Info" size="mini">作废</el-tag>
          <el-tag v-else-if="row.zt === '7'" type="Info" size="mini">下架完成</el-tag>
          <el-tag v-else type="info" size="mini">其他故障</el-tag>
        </template>

        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            :disabled="row.zt === '2' || row.zt === '1'"
            v-permission="'tray:in:edit'"
            @click="openEdit(row)"
          >修改</el-link>
          <el-popconfirm class="ele-action" title="确定要手动完成吗？" @confirm="finishOne(row)">
            <el-link
              type="warning"
              slot="reference"
              :underline="false"
              icon="el-icon-circle-check"
              :disabled="row.zt === '2'"
              v-permission="'tray:in:finish'"
            >手动完成</el-link>
          </el-popconfirm>

          <el-popconfirm class="ele-action" title="确定要删除吗？" @confirm="removeOne(row)">
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              icon="el-icon-delete"
              :disabled="row.zt === '2'"
              v-permission="'tray:in:del'"
            >删除</el-link>
          </el-popconfirm>
        </template>
        <template slot="toolkit">
           <crkk-select v-model="entrance" style="width: 210px;margin-right:10px"></crkk-select>
        </template>
      </ele-pro-table>
      <!-- <div class="ele-bottom-tool">
        <div class="ele-bottom-tool-actions">
          <el-button type="primary" size="mini">
            <crkk-select v-model="crkk" :style="{ width: '120px', height: '35px' }"></crkk-select>
          </el-button>
        </div>
      </div> -->
    </el-card>
    <!-- 编辑弹窗 -->
    <tray-in-edit :data="current" :lx="this.where.lx" :visible.sync="showEdit" @done="reload" />
  </div>
</template>

<script>
import TrayInEdit from './tray-in-edit';
import { listSqlDataWithPage } from '@/api/common/simpleData';
import {
  removektpcrk,
  finishktpcrk,
  executeInst
} from '@/api/ktpcrkgl';
import crkkSelect from '@/skcomponents/crkk-select.vue';

export default {
  name: 'TrayIn',
  components: { TrayInEdit, crkkSelect },
  data() {
    return {
      // 表格列配置
      columns: [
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
          prop: 'zlbh',
          label: '指令号',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 60
        },
        {
          prop: 'zt',
          label: '状态',
          align: 'center',
          showOverflowTooltip: true,
          minWidth: 60,
          slot: 'zt'
        },
        {
          prop: 'ckdm',
          label: '仓库代码',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'kwbh',
          label: '库位号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'tpbh',
          label: '托盘号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'sl',
          label: '数量',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'tpcrk',
          label: '库口',
          sortable: 'custom',
          showOverflowTooltip: true
        },
        {
          prop: 'scsj',
          label: '生成时间',
          showOverflowTooltip: true,
          minWidth: 110,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue);
          }
        },
        {
          prop: 'wcsj',
          label: '完成时间',
          showOverflowTooltip: true,
          minWidth: 110,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue);
          }
        },
        {
          columnKey: 'action',
          label: '操作',
          width: 220,
          align: 'center',
          resizable: false,
          slot: 'action'
        }
      ],
      // 表格搜索条件
      where: { lx: 1 },
      // 表格选中数据
      selection: [],
      // 当前编辑数据
      current: null,

      crkk: '',
      // 是否显示编辑弹窗
      showEdit: false,
      // tableData:[],
      page: {
        page: 1,
        limit: 10
      },
      defaultFilter:'',
      entrance : null
    };
  },
  created() {
    if (this.$getJbjs() === 2) //只能看到自己创建的单据yhm
    {
      this.defaultFilter += ' (czr=' + '\'' + this.$store.state.user.info.username + '\')'
    }
  },
  mounted() { },
  methods: {
    /* 表格数据源 */
    datasource({ page, limit, where }) {
      let sql = 'select ' + this.createFilds().toString() + ",lx,COUNT(*) OVER(PARTITION BY '') AS total" + ' from qtzl '
      var and = false
      var extra = ''
      if (!this.$clientUtil.isNull(where.scsj)) {
        if (and) {
          extra += ' and '
        }
        extra += "(scsj between '" + where.scsj[0] + "' and '"
          + where.scsj[1] + "')"
        and = true
      }
      if (!this.$clientUtil.isNull(where.kwbh)) {
        if (and) {
          extra += ' and '
        }
        extra += "(kwbh like '%" + where.kwbh + "%')"
        and = true
      }
      if (!this.$clientUtil.isNull(where.tpbh)) {
        if (and) {
          extra += ' and '
        }
        extra += "(tpbh like '%" + where.tpbh + "%')"
        and = true
      }
      if (!this.$clientUtil.isNull(where.lx)) {
        if (and) {
          extra += ' and '
        }
        extra += "(lx = " + where.lx + ")"
        and = true
      }
      if (!this.$clientUtil.isNull(where.zt)) {
        if (and) {
          extra += ' and '
        }
        extra += "(zt = " + where.zt + ")"
        and = true
      }
      else {
        if (and) {
          extra += ' and '
        }
        extra += "(zt <> 2 " + ")"
        and = true
      }
      if(this.defaultFilter.length > 0)
      {
        if (and) {
          extra += ' and '
        }
        extra += this.defaultFilter
        and = true
      }
      if (extra.length > 0) {
        sql += ' where ' + extra
      }
      sql += ' order by zlbh DESC'
      sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY'
      // console.log(sql)
      return listSqlDataWithPage({ sql });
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
    reload() {
      this.$refs.table.reload({ where: this.where });
    },
    /* 重置搜索 */
    reset() {
      this.where = { lx: 1 };
      this.$nextTick(() => {
        this.reload();
      });
    },
    executeSelectedInst() {
      if (this.selection.length !== 1) {
        this.$message.error('请选择一条数据');
        return;
      }
      executeInst({ data: this.selection, crkk: this.entrance, type: '6' })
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
    /* 显示编辑 */
    openEdit(row) {
      // console.log(row);
      this.current = row;
      this.showEdit = true;
    },
    /* 删除 */
    removeInstruction() {
      if (!this.selection.length) {
        this.$message.error('请至少选择一条数据');
        return;
      }
      this.$confirm('确定要删除选中的空托盘记录吗?', '提示', {
        type: 'warning'
      })
        .then(() => {
          this.loading = true;
          console.log('删除');
          removektpcrk({ data: this.selection.map((d) => d.zlbh), type: '3' })
            .then((message) => {
              this.loading = false;
              this.$message.success(message);
              this.reload();
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
            });
        })
        .catch(() => { });
    },
    /* 删除 */
    finishInstruction() {
      if (!this.selection.length) {
        this.$message.error('请至少选择一条数据');
        return;
      }
      this.$confirm('确定要审核选中的空托盘指令吗?', '提示', {
        type: 'warning'
      })
        .then(() => {
          this.loading = true;
          finishktpcrk({ data: this.selection.map((d) => d.zlbh), type: '5' })
            .then((message) => {
              this.loading = false;
              this.$message.success(message);
              this.reload();
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
            });
        })
        .catch(() => { });
    },
    removeOne(row) {
      removektpcrk({ data: [row.zlbh], type: 3 })
        .then((message) => {
          this.$message.success(message);
          this.reload();
        })
        .catch((e) => {
          this.$message.error(e.message);
        });
    },
    finishOne(row) {
      finishktpcrk({ data: [row.zlbh], type: 5 })
        .then((message) => {
          this.$message.success(message);
          this.reload();
        })
        .catch((e) => {
          this.$message.error(e.message);
        });
    }
  }
};
</script>

<style scoped></style>

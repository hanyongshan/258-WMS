<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="sbid"
        :datasource="datasource"
        :columns="columns"
        default-expand-all
        :need-page="true"
        :pageSizes="[30, 40, 50, 100]"
        :pageSize="40"
        cache-key="deviceasrsTable"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button size="small" type="primary" icon="el-icon-plus" class="ele-btn-icon" v-permission="'base:sbdy:add'" @click="openEdit(null)">添加</el-button>
        </template>

        <!-- slot（插槽） slot-scope(作用域插槽)-->
        <template slot="sbzt" slot-scope="{ row }">
          <el-tag v-if="row.sbzt === '0'" type="danger" size="mini">设备故障</el-tag>
          <el-tag v-else-if="row.sbzt === '2'" type="success" size="mini">设备正常</el-tag>
          <el-tag v-else-if="row.sbzt === 1" type="success" size="mini">禁止入库</el-tag>
          <el-tag v-else-if="row.sbzt === 4" type="success" size="mini">禁止出库</el-tag>
          <el-tag v-else type="info" size="mini">其他故障</el-tag>
        </template>

        <template slot="PalletSupplyPoint" slot-scope="{ row }">
          <el-tag v-if="row.PalletSupplyPoint === '0'" type="danger" size="mini">否</el-tag>
          <el-tag v-else-if="row.PalletSupplyPoint === '1'" type="success" size="mini">是</el-tag>
        </template>

        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" v-permission="'base:sbdy:edit'" @click="openEdit(row)">修改</el-link>
          <el-popconfirm class="ele-action" title="确定要删除吗？" @confirm="remove(row)">
            <el-link type="danger" slot="reference" :underline="false" v-permission="'base:sbdy:delete'" icon="el-icon-delete">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <asrs-edit :data="current" :visible.sync="showEdit" @done="reload" />
  </div>
</template>

<script>
  import AsrsEdit from './asrs-edit';
  import { listData, maintainOtherTable } from '@/api/base/othetable';
  export default {
    name: 'ASRSDevice',
    components: { AsrsEdit },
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
            prop: 'sbid',
            label: '设备编号',
            showOverflowTooltip: true,
            minWidth: 80
          },

          {
            prop: 'sbmc',
            label: '设备名称',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'EquipType',
            label: '设备类型',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'sbzt',
            label: '设备状态',
            align: 'center',
            showOverflowTooltip: true,
            width: 80,
            slot: 'sbzt'
          },
          {
            prop: 'sbcs1',
            label: '起始排',
            minWidth: 80
          },
          {
            prop: 'sbcs2',
            label: '截止排',
            minWidth: 80
          },
          {
            prop: 'sbcs3',
            label: 'agv工位号',
            minWidth: 80
          },
          {
            prop: 'PalletSupplyPoint',
            label: '空盘补给位',
            minWidth: 80,
            slot: 'PalletSupplyPoint'
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            minWidth: 80
          },
          {
            prop: 'ddj_hdh',
            label: '巷道号',
            minWidth: 80
          },
          {
            columnKey: 'action',
            label: '操作',
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        // 表格搜索条件
        where: {},
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit, where }) {
        // return listStacker({ ...where, ...order, page, limit });
        return listData({ ...where, fildes: this.createFilds().toString(), page, limit, table: 'wxzd_sbztxx', key: 'sbid' });
      },
      createFilds() {
        let arry = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arry.push(item.prop);
          }
        });
        return arry;
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload();
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      openEdit(row) {
        this.current = row;
        this.showEdit = true;
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        maintainOtherTable({ sbid: row.sbid, table: 'wxzd_sbztxx', key: 'sbid', opr: '3' })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      /* 批量删除 */
      removeBatch() {
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.$confirm('确定要删除选中的设备吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });
            maintainOtherTable({
              sbid: JSON.stringify(this.selection.map((d) => d.sbid)),
              table: 'wxzd_sbztxx',
              key: 'sbid',
              opr: '3'
            })
              // removeStacker( {
              //   //data: this.selection.map(d => d.userId)
              //   sbid: JSON.stringify(this.selection.map(d => d.sbid))
              // }).
              .then((res) => {
                loading.close();
                this.$message({ type: 'success', message: res.msg });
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

<style scoped></style>

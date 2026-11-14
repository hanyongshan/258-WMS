<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table ref="table" :datasource="datasourceMehod" :columns="columns" :need-page="false" highlight-current-row>
        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-popconfirm class="ele-action" title="确定要删除此记录吗？" @confirm="remove(row)">
            <el-link type="danger" slot="reference" :underline="false" icon="el-icon-delete">删除</el-link>
            <!-- v-permission="'syslog:erroritem:delete'" -->
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
  </div>
</template>

<script>
  import { getErrorItems, deleteErrorItem } from '@/api/log/erroritems';
  export default {
    name: 'erroritems',
    components: {},
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 80,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'ckdh',
            label: '单号',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cklx',
            label: '单据类型',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'djbh',
            label: '单据编号',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'shdw',
            label: '收货单位',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'shsj',
            label: '审核时间',
            showOverflowTooltip: true,
            minWidth: 150,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'cscs',
            label: '操作次数',
            showOverflowTooltip: true,
            minWidth: 100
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
        datasource: []
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod() {
        return getErrorItems();
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        console.log(row);
        deleteErrorItem({ ckdh: row.ckdh, cklx: row.cklx, cscs: row.cscs })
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
      reload() {
        this.$refs.table.reload();
      }
    }
  };
</script>

<style scoped></style>

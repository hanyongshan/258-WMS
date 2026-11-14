<template>
  <div class="ele-body">
    <el-card shadow="never">
      <ele-split-layout width="250px" allow-collapse :right-style="{ overflow: 'hidden' }">
        <!-- 表格 -->
        <ele-pro-table
          ref="table"
          :columns="columns"
          :datasource="datasource"
          height="calc(100vh - 265px)"
          :need-page="true"
          :toolkit="[]"
          :current.sync="current"
          highlight-current-row
          class="dict-table"
          size="mini"
          tool-class="ele-toolbar-actions"
          @done="done"
        >
          <!-- 表头工具栏 -->
          <template v-slot:toolbar>
            <div style="margin: 5px 0">
              <el-button @click="doFinish" type="warning" icon="el-icon-check" class="ele-btn-icon" :disabled="!current" v-if="$hasPermission('stock:ckfj:finish')" size="small" :loading="loading"
                >审核</el-button
              >
            </div>
          </template>
        </ele-pro-table>
        <template v-slot:content>
          <div v-if="current">
            <dict-data :dict-id="current.djbh" @search2="search" />
          </div>
          <div v-else>
            <dict-data @search2="search" />
          </div>
        </template>
      </ele-split-layout>
    </el-card>
  </div>
</template>

<script>
  import DictData from './components/fjtp-data.vue';
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  import { finishFjjl } from '@/api/cpckgl/cpckgl';
  export default {
    name: 'SystemDictionary',
    components: { DictData },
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
            prop: 'tywlgs',
            label: '托盘号',
            align: 'center',
            showOverflowTooltip: true
          }
        ],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        // 编辑回显数据
        editData: null,

        loading: false
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit, where }) {
        let sql = 'select kprq,tywlgs,scsj,zt,djbh' + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from mar_fh_mast ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.kprq)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kprq between '" + where.kprq[0] + "' and '" + where.kprq[1] + "')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.zt)) {
          if (and) {
            extra += ' and ';
          }
          if (where.zt === 2) {
            extra += '(zt >= 0' + ')';
          } else {
            extra += '(zt = ' + where.zt + ')';
          }
          and = true;
        } else {
          if (and) {
            extra += ' and ';
          }
          extra += '(zt = 0' + ')';
          and = true;
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' order by scsj';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
        return listSqlDataWithPage({ sql });
      },
      /* 表格渲染完成回调 */
      done(res) {
        if (res.data?.length) {
          this.$refs.table.setCurrentRow(res.data[0]);
        }
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload();
      },
      search(where) {
        this.$refs.table.reload({ page: 1, where: where });
      },
      doFinish() {
        if (!this.current) {
          this.$message.warning('请选择单据');
          return;
        }
        this.loading = true;
        finishFjjl({ djbh: this.current.djbh })
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.reload();
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      }
    }
  };
</script>

<style lang="scss" scoped>
  .dict-table {
    :deep(.el-table__row) {
      cursor: pointer;
    }
    :deep(.el-table__row > td:last-child:after) {
      content: '\e6e0';
      font-family: element-icons !important;
      font-style: normal;
      font-variant: normal;
      text-transform: none;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      line-height: 1;
      position: absolute;
      right: 10px;
      top: 50%;
      margin-top: -7px;
    }

    :deep(.el-table__row > td:last-child .cell) {
      padding-right: 20px;
    }
  }
</style>

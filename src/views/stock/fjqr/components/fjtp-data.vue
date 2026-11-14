<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      :columns="columns"
      :datasource="datasource"
      height="calc(100vh - 265px)"
      size="mini"
      full-height="calc(100vh - 116px)"
      tool-class="ele-toolbar-form"
      cache-key="stockfjqrTable"
      :need-page="true"
    >
      <!-- 表头工具栏 -->
      <template v-slot:toolbar>
        <fjtp-data-search @search="search"> </fjtp-data-search>
      </template>
    </ele-pro-table>
  </div>
</template>

<script>
  import FjtpDataSearch from './fjtp-data-search.vue';
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  export default {
    components: { FjtpDataSearch },
    props: {
      // 字典id
      dictId: String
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
            prop: 'djbh',
            label: '单据编号',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '物料编号',
            sortable: true,
            showOverflowTooltip: true
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            showOverflowTooltip: true
          },
          {
            prop: 'cpgg1',
            label: '物料规格',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'sl',
            label: '数量',
            sortable: true,
            showOverflowTooltip: true
          },
          {
            prop: 'scdw',
            label: '去向',
            sortable: true,
            showOverflowTooltip: true
          },
          {
            prop: 'gysjc',
            label: '分拣人员',
            sortable: true,
            showOverflowTooltip: true,
            width: 100
          },
          {
            prop: 'fjsj',
            label: '分拣时间',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 110,
            formatter: (_row, _column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          }
        ]
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit, where, order }) {
        if (this.$clientUtil.isNull(this.dictId)) {
          return [];
        }
        let sql = 'select djbh,dj_sn,cpbh,cpmc,cpgg1,cpgg2,cpgg3,lpxx,sl,gysjc,fjsj,scdw' + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from mar_fh_detl ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(this.dictId)) {
          if (and) {
            extra += ' and ';
          }
          extra += "( djbh ='" + this.dictId + "')";
          and = true;
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' order by fjsj';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
        return listSqlDataWithPage({ sql });
      },
      /* 刷新表格 */
      reload(where) {
        this.$refs.table.reload({ page: 1, where: where });
      },
      search(where) {
        this.$emit('search2', where);
      }
    },
    watch: {
      // 监听字典id变化
      dictId() {
        // if(this.dictId)
        {
          this.reload();
        }
      }
    }
  };
</script>

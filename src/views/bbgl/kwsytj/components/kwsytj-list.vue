<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      :columns="columns"
      :datasource="datasource"
      height="calc(100vh - 261px)"
      tool-class="ele-toolbar-form"
      @done="done"
      :need-page="true"
      :pageSizes="[40, 70, 100]"
      :pageSize="40"
    ></ele-pro-table>
  </div>
</template>

<script>
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  const defaultcolumns = [
    {
      columnKey: 'index',
      type: 'index',
      width: 45,
      align: 'center',
      showOverflowTooltip: true,
      fixed: 'left'
    },
    {
      prop: 'a',
      label: '库位总数',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'b',
      label: '空位数',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'c',
      label: '空盘数',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'd',
      label: '实盘数',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'e',
      label: '库存量',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'f',
      label: '非空位数',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'ca',
      label: '空盘占比',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'da',
      label: '实盘占比',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'ba',
      label: '空位占比',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    },
    {
      prop: 'fa',
      label: '非空位占比',
      sortable: 'custom',
      showOverflowTooltip: true,
      minWidth: 110
    }
  ];
  export default {
    name: 'KWSYTJList',
    components: {},
    props: {
      groupableFields: Array
    },
    data() {
      return {
        // 表格列配置
        columns: [...defaultcolumns],

        tableData: [],

        hdh: {
          prop: 'hdh',
          label: '巷道号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        pai: {
          prop: 'pai',
          label: '排',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        lie: {
          prop: 'lie',
          label: '列',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        ceng: {
          prop: 'ceng',
          label: '层',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        kwbh: {
          prop: 'kwbh',
          label: '货位号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        xnkw: {
          prop: 'xnkw',
          label: '库位类型',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        }
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit }) {
        let other = '';
        let orderby = '';
        let groupby = '';

        if (this.groupableFields != null && this.groupableFields.length > 0) {
          this.groupableFields.some((item, index) => {
            if (index === this.groupableFields.length - 1) {
              orderby += item.dm;
              groupby += item.dm;
            } else {
              orderby += item.dm;
              orderby += ',';
              groupby += item.dm;
              groupby += ',';
            }
            other += item.dm;
            other += ',';
          });
        }
        let sql =
          'SELECT ' +
          other +
          "COUNT(DISTINCT k.kwbh) a,SUM(CASE WHEN 托盘个数=0 AND zsl=0 THEN 1 ELSE 0 END) b,SUM(CASE WHEN zsl>0 AND sfwzzl='T' THEN zsl ELSE 0 END) c,SUM(CASE WHEN zsl>0 AND sfwzzl='M' THEN 1 ELSE 0 END) d,SUM(CASE WHEN zsl>0 AND sfwzzl='M' THEN zsl ELSE 0 END) e,SUM(CASE WHEN 托盘个数>0 OR zsl>0 THEN 1 ELSE 0 END) f,CAST(SUM(CASE WHEN zsl>0 AND sfwzzl='T' THEN 1.0 ELSE 0 END)/COUNT(1)*100 AS NUMERIC(10,1)) ca," +
          "CAST(SUM(CASE WHEN zsl>0 AND sfwzzl='M' THEN 1.0 ELSE 0 END)/COUNT(1)*100 AS NUMERIC(10,1)) da,CAST(SUM(CASE WHEN 托盘个数=0 AND zsl=0 THEN 1.0 ELSE 0 END)/COUNT(1)*100 AS NUMERIC(10,1)) ba,CAST(SUM(CASE WHEN 托盘个数>0 OR zsl>0 THEN 1.0 ELSE 0 END)/COUNT(1)*100 AS NUMERIC(10,1)) fa " +
          ",COUNT(*) OVER(PARTITION BY '') AS total" +
          ' FROM kwjbxx k WHERE xnkw=0';
        if (groupby.length > 0 && orderby.length > 0) {
          sql += ' GROUP BY ' + groupby;
          sql += ' ORDER BY ' + orderby;
        } else {
          sql += ' ORDER BY 1';
        }
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        return listSqlDataWithPage({ sql });
      },
      done(res) {
        this.tableData = res.data;
        this.columns = [...defaultcolumns];
        if (this.groupableFields != null && this.groupableFields.length > 0) {
          this.groupableFields.some((item) => {
            if (item.dm === 'hdh') {
              this.columns.splice(1, 0, this.hdh);
            } else if (item.dm === 'pai') {
              this.columns.splice(1, 0, this.pai);
            } else if (item.dm === 'lie') {
              this.columns.splice(1, 0, this.lie);
            } else if (item.dm === 'ceng') {
              this.columns.splice(1, 0, this.ceng);
            } else if (item.dm === 'xnkw') {
              this.columns.splice(1, 0, this.xnkw);
            } else if (item.dm === 'kwbh') {
              this.columns.splice(1, 0, this.kwbh);
            }
          });
        }
        this.$refs.table.doLayout();
      },

      /* 刷新表格 */
      reload(where) {
        this.$refs.table.reload({ page: 1, where: where });
      }
    },
    watch: {
      // 监听机构id变化
      groupableFields() {
        this.reload();
      }
    }
  };
</script>

<style scoped></style>

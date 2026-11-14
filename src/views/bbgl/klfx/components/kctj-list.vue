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
      :pageSizes="[100, 200, 300]"
      :pageSize="40"
    >
      <template slot="toolbar">
        <el-form ref="where" :model="where" size="small" class="ele-form-search">
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item prop="cpbh">
                <el-input v-model="where.cpbh" placeholder="物料编号" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="cpmc">
                <el-input v-model="where.cpmc" placeholder="物料描述" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="lpxx">
                <el-input v-model="where.lpxx" placeholder="批号" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item>
                <el-button size="small" type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
                <el-button size="small" type="primary" icon="el-icon-download" class="ele-btn-icon" @click="exportBas">导出</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </ele-pro-table>
  </div>
</template>

<script>
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  import { utils, writeFile } from 'xlsx';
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
      prop: 'kczs',
      label: '库存总数',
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

        where: {},
        cpbh: {
          prop: 'cpbh',
          label: '物料编号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        cpmc: {
          prop: 'cpmc',
          label: '物料名称',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        cpgg1: {
          prop: 'cpgg1',
          label: this.$t('table.cpgg1'),
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        lpxx: {
          prop: 'lpxx',
          label: '批号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        zlzt: {
          prop: 'zlzt',
          label: '状态',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
        tpbh: {
          prop: 'tpbh',
          label: '托盘号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 110
        },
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
        }
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit }) {
        let other = '';
        let orderby = '';
        let groupby = '';
        let wherestring = '';
        var and = false;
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
        if (!this.$clientUtil.isNull(this.where.cpbh)) {
          if (and) {
            wherestring += ' and ';
          }
          wherestring += "(cpbh like '%" + this.where.cpbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(this.where.cpmc)) {
          if (and) {
            wherestring += ' and ';
          }
          wherestring += "(cpmc like '%" + this.where.cpmc + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(this.where.lpxx)) {
          if (and) {
            wherestring += ' and ';
          }
          wherestring += "(lpxx like '%" + this.where.lpxx + "%')";
          and = true;
        }
        let sql = 'SELECT ' + other + 'SUM(kczs) kczs' + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from v_report_kctj ';
        if (wherestring.length > 0) {
          sql += ' where ' + wherestring;
        }
        if (groupby.length > 0 && orderby.length > 0) {
          sql += ' GROUP BY ' + groupby;
          sql += ' ORDER BY ' + orderby;
        } else {
          sql += ' ORDER BY 1';
        }
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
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
            } else if (item.dm === 'kwbh') {
              this.columns.splice(1, 0, this.kwbh);
            } else if (item.dm === 'cpbh') {
              this.columns.splice(1, 0, this.cpbh);
            } else if (item.dm === 'cpmc') {
              this.columns.splice(1, 0, this.cpmc);
            } else if (item.dm === 'cpgg1') {
              this.columns.splice(1, 0, this.cpgg1);
            } else if (item.dm === 'lpxx') {
              this.columns.splice(1, 0, this.lpxx);
            } else if (item.dm === 'zlzt') {
              this.columns.splice(1, 0, this.zlzt);
            } else if (item.dm === 'tpbh') {
              this.columns.splice(1, 0, this.tpbh);
            }
          });
        }
        this.$refs.table.doLayout();
      },

      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({ page: 1, where: this.where });
      },
      /* 导出excel */
      exportBas() {
        let arryHead = [];
        let arryFields = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arryHead.push(item.label);
            arryFields.push(item.prop);
          }
        });
        const array = [arryHead];
        this.tableData.forEach((d) => {
          let one = [];
          arryFields.forEach((oneField) => {
            for (let k of Object.keys(d)) {
              if (oneField === k) {
                if (oneField === 'shsj') {
                  one.push(this.$util.toDateString(d[k]));
                } else {
                  one.push(d[k]);
                }
              }
            }
          });
          array.push(one);
        });
        // this.$util.exportSheet(XLSX, array, '当前库存明细');
        const sheetName = 'Sheet1';
        const workbook = {
          SheetNames: [sheetName],
          Sheets: {}
        };
        workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
        writeFile(workbook, '库存汇总信息.xlsx');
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

<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form ref="whereForm" :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="单号:">
              <el-input clearable v-model="where.dh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="单据类型:">
              <djlx-select v-model="where.djlx"></djlx-select>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="品号:">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="品名:">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="托盘号:">
              <el-input clearable v-model="where.tpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="库位号:">
              <el-input clearable v-model="where.kwbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="批号:">
              <el-input clearable v-model="where.lpxx" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="序列号:">
              <el-input clearable v-model="where.pmh" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="日期:">
              <el-date-picker
                v-model="where.rq"
                suffix-icon="el-icon-date"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd"
                :clearable="true"
                style="width: 100%"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :md="12">
            <el-form-item label="完成时间:">
              <el-date-picker
                v-model="where.wcsj"
                suffix-icon="el-icon-date"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="yyyy-MM-dd HH:mm:ss"
                :clearable="true"
                style="width: 100%"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
              <el-button @click="reset">重置</el-button>
              <!-- <el-button @click="openHideModalDialog">更多查询条件</el-button> -->
              <el-button icon="el-icon-download" type="success" class="ele-btn-icon" @click="exportBas">导出</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        :datasource="datasource"
        :columns="columns"
        :summary-method="getSummaries"
        show-summary
        :need-page="true"
        :selection.sync="selection"
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
        @done="done"
        size="mini"
        cache-key="bbgljoblistTable"
      >
        <template slot="djzt" slot-scope="{ row }">
          <span v-html="getCellRender('djzt', row)"></span>
        </template>
        <template slot="lx" slot-scope="{ row }">
          <span v-html="getCellRender('lx', row)"></span>
        </template>
        <template slot="zlzt" slot-scope="{ row }">
          <span v-html="getZlztCellRender('zlzt', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <zlqd-search :visible.sync="showArrangeEdit" @search="search" />
  </div>
</template>

<script>
  import ZlqdSearch from './zlqd-search';
  import { listDmMc, listSqlDataWithPage } from '@/api/common/simpleData';
  import { utils, writeFile } from 'xlsx';
  import DjlxSelect from '@/skcomponents/djlx-select.vue';
  export default {
    name: 'CPZYZLQD',
    components: { ZlqdSearch, DjlxSelect },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 55,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '品号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpgg1',
            label: '规格',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'lpxx',
            label: '批次',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'pmh',
            label: '序列号',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'kwbh',
            label: '库位号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            showOverflowTooltip: true,
            minWidth: 80
          },
          // {
          //   prop: 'zlzt',
          //   label: '指令状态',
          //   showOverflowTooltip: true,
          //   minWidth: 90,
          //   slot: 'zlzt'
          // },
          {
            prop: 'srsl',
            label: '收入数',
            showOverflowTooltip: true,
            minWidth: 60
          },
          {
            prop: 'fcsl',
            label: '发出数',
            showOverflowTooltip: true,
            minWidth: 60
          },
          {
            prop: 'dh',
            label: '单号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'djzt',
            label: '单据状态',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'djzt'
          },

          {
            prop: 'lx',
            label: '类型',
            showOverflowTooltip: true,
            minWidth: 120,
            slot: 'lx'
          },
          {
            prop: 'rq',
            label: '日期',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
            // formatter: (row, column, cellValue) => {
            //   return this.$util.toDateString(cellValue);
            // }
          },
          {
            prop: 'kcbz',
            label: '库存备注',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'wcsj',
            label: '完成时间',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'zlbh',
            label: '指令号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'rksj',
            label: '入库时间',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 150,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          }
        ],
        // 表格搜索条件
        where: { rq: undefined, zt: 2 },
        // 表格选中数据
        selection: [],
        showArrangeEdit: false,
        // list: [],
        // value1: [],
        djztData: [
          { dm: '0', mc: '未审核' },
          { dm: '1', mc: '已审核' }
        ],
        djlxData: [],
        tableData: [],
        currpage: 1
      };
    },
    watch: {
      where: {
        handler: function () {
          this.currpage = 1;
        }
      }
    },
    mounted() {
      this.getDjlx(); //mounted钩子函数一般是用来向后端发起请求拿到数据以后做一些业务处理
    },
    created() { //一般creadted钩子函数主要是用来初始化数据。
      this.initrq();
    },
    methods: {
      datasource({ page, limit, where }) {
        let sql =
          'select ' +
          'cpbh,cpmc,cpgg1,cpgg2,cpgg3,lpxx,MAX(txm) txm,kwbh,tpbh,zlbh,zlzt,SUM(srsl)srsl,SUM(fcsl)fcsl,dh,djzt,lx,MIN(rq)rq,MAX(kcbz)kcbz,MAX(wcsj)wcsj,MIN(kc_rksj)rksj' +
          ",COUNT(*) OVER(PARTITION BY '') AS total" +
          ' from v_report_crkzyzl ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.wcsj)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(wcsj between '" + where.wcsj[0] + "' and '" + where.wcsj[1] + "')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.rq)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(rq between '" + where.rq[0] + "' and '" + where.rq[1] + "')";
          and = true;
        }
        if (where.djlx != undefined && where.djlx.length > 0) {
          if (and) {
            extra += ' and ';
          }
          extra += '(lx IN (';
          where.djlx.some((item, index) => {
            if (index === where.djlx.length - 1) {
              extra += "'" + item + "'";
            } else {
              extra += "'" + item + "',";
            }
          });
          extra += '))';
          and = true;
        } else {
          if (and) {
            extra += ' and ';
          }
          extra += "lx NOT IN ('29','30','13')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.dh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(dh like '%" + where.dh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.cpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpbh like '%" + where.cpbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.cpmc)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpmc like '%" + where.cpmc + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.cpgg1)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpgg1 like '%" + where.cpgg1 + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.cpgg2)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpgg2 like '%" + where.cpgg2 + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(lpxx like '%" + where.lpxx + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.tpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(tpbh like '%" + where.tpbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.pmh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(pmh like '%" + where.pmh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.kwbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kwbh like '%" + where.kwbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.zt)) {
          if (and) {
            extra += ' and ';
          }
          if (where.zt === 2) {
            extra += '(djzt >= 0' + ')';
          } else {
            extra += '(djzt = ' + where.zt + ')';
          }
          and = true;
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' GROUP BY cpbh,zlbh,kwbh,tpbh,zlzt,dh,djzt,lx,cpmc,cpgg1,cpgg2,cpgg3,lpxx';
        sql += ' order by zlbh';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
        return listSqlDataWithPage({ sql });
      },
      done(res) {
        this.tableData = res.data;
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
      getDjlx() {
        listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'CRKDLX' })
          .then((list) => {
            this.djlxData = list;
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },
      query() {
        this.$refs.table.reload({ page: this.currpage, where: this.where });
      },
      search(where, page) {
        this.where = where;
        this.currpage = page;
        this.query();
      },
      /* 刷新表格 */
      reload() {
        this.query();
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.initrq();
      },
      openHideModalDialog() {
        // this.moveOut = true
        this.showArrangeEdit = true;
      },
      getCellRender(field, row) {
        let temp = '';
        let color = '';
        if (field === 'djzt') {
          temp = row.zt;
          this.djztData.some((item) => {
            if (item.dm === row.djzt) {
              if (row.zt === '0') {
                color = '#00BFFF';
              } else {
                color = '#FF69B4';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        } else if (field === 'lx') {
          this.djlxData.some((item) => {
            temp = row.lx;
            if (item.dm === row.lx) {
              color = '#2E8B57';
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        }
        return temp;
      },
      getSummaries(param) {
        const { columns, data } = param;
        const sums = [];
        columns.forEach((column, index) => {
          if (index === 0) {
            sums[index] = '合计';
            return;
          }
          if (column.property === undefined || column.property.indexOf('sl') === -1) {
            return;
          }
          const values = data.map((item) => Number(item[column.property]));
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            sums[index] += ' ';
          } else {
            sums[index] = ' ';
          }
        });
        return sums;
      },
      initrq() {
        this.where.rq = [this.$util.toDateString(new Date(), 'yyyy-MM-dd'), this.$util.toDateString(new Date(), 'yyyy-MM-dd')];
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
                if (oneField === 'rksj' || oneField === 'wcsj') {
                  one.push(this.$util.toDateString(d[k]));
                } else {
                  one.push(d[k]);
                }
              }
            }
          });
          array.push(one);
        });
        // this.$util.exportSheet(XLSX, array, '出入库总账');
        const sheetName = 'Sheet1';
        const workbook = {
          SheetNames: [sheetName],
          Sheets: {}
        };
        workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
        writeFile(workbook, '作业清单.xlsx');
      },
      getZlztCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        value = row.zlzt;
        if (value === '0') {
          color = 'white';
          label = '就绪';
        } else if (value === '1') {
          color = '#DDAA00';
          label = '执行中';
        } else if (value === '2') {
          color = 'green';
          label = '完成';
        } else if (value === '3') {
          color = 'red';
          label = '满入';
        } else if (value === '4') {
          color = 'red';
          label = '空出';
        }
        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' + label + '</span><br/>';
        return temp;
      }
    }
  };
</script>

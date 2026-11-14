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
            <el-form-item label="品号:">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="品名:">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <!-- <el-col :md="6" :sm="12">
            <el-form-item label="客户:">
              <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
            </el-form-item>
          </el-col> -->
          <el-col :md="6" :sm="12">
            <el-form-item label="批号:">
              <el-input clearable v-model="where.lpxx" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="状态:">
              <el-select v-model="where.zt" placeholder="单据状态" class="ele-fluid" :clearable="false">
                <el-option label="审核" :value="1" />
                <el-option label="未审核" :value="0" />
                <el-option label="全部" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="单据类型:">
              <djlx-select v-model="where.djlx"></djlx-select>
            </el-form-item>
          </el-col>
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
              >
              </el-date-picker>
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
            <el-form-item label="ERP单号:">
              <el-input clearable v-model="where.djbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="ERP仓库:">
              <el-input clearable v-model="where.ERPck" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6">
            <el-form-item label="审核时间:">
              <el-date-picker
                v-model="where.shsj"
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
            <div class="ele-form-actions" style="margin-left: 17%">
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
        cache-key="bbglcpcrmxTable"
      >
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>
        <template slot="lx" slot-scope="{ row }">
          <span v-html="getCellRender('lx', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <cpcrmx-search :visible.sync="showArrangeEdit" @search="search" />
  </div>
</template>

<script>
  import CpcrmxSearch from './cpcrmx-search';
  import { listDmMc, listSqlDataWithPage } from '@/api/common/simpleData';
  import DjlxSelect from '@/skcomponents/djlx-select.vue';
  import { utils, writeFile } from 'xlsx';
  export default {
    name: 'CPCRKMXZ',
    components: { CpcrmxSearch, DjlxSelect },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 55,
            align: 'center'
          },
          {
            prop: 'rq',
            label: '日期',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'lx',
            label: '类型',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'lx'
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
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpgg1',
            label: '规格',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'lpxx',
            label: '批号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'ERPck',
            label: '仓库',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'pmh',
            label: '序列号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'srsl',
            label: '收入数',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 60
          },
          {
            prop: 'fcsl',
            label: '发出数',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 60
          },
          // {
          //   prop: 'lyqx',
          //   label: '来源去向',
          //   sortable: "custom",
          //   showOverflowTooltip: true,
          //   minWidth: 60,
          // },
          {
            prop: 'djbh',
            label: 'ERP单号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 130
          },
          {
            prop: 'dh',
            label: '单号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'zt',
            label: '状态',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 60,
            slot: 'zt'
          },
          {
            prop: 'shsj',
            label: '审核时间',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 160,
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
      // this.getDjlx()//mounted钩子函数一般是用来向后端发起请求拿到数据以后做一些业务处理
    },
    created() { //一般creadted钩子函数主要是用来初始化数据。
      this.initrq();
      this.getDjlx();
    },
    methods: {
      datasource({ page, limit, where }) {
        let sql = 'select ' + this.createFilds().toString() + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from cpcrmxz_v ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.shsj)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(shsj between '" + where.shsj[0] + "' and '" + where.shsj[1] + "')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.rq)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(rq between '" + where.rq[0] + "' and '" + where.rq[1] + "')";
          and = true;
        }
        if (where.wzlbtree != undefined && where.wzlbtree.length > 0) {
          if (and) {
            extra += ' and ';
          }
          extra += '(wzlb IN (';
          where.wzlbtree.some((item, index) => {
            if (index === where.wzlbtree.length - 1) {
              extra += "'" + item.dm + "'";
            } else {
              extra += "'" + item.dm + "',";
            }
          });
          extra += ')';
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
        if (!this.$clientUtil.isNull(where.pmh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(pmh like '%" + where.pmh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(lpxx like '%" + where.lpxx + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.djbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(djbh like '%" + where.djbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.ERPck)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ERPck like '%" + where.ERPck + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.sfrk)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(sfrk = ' + where.sfrk + ')';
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
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' order by cpbh,rq DESC,lx';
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
        if (field === 'zt') {
          temp = row.zt;
          this.djztData.some((item) => {
            if (item.dm === row.zt) {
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
        this.where.zt = 2;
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
        // this.$util.exportSheet(XLSX, array, '出入库明细账');
        const sheetName = 'Sheet1';
        const workbook = {
          SheetNames: [sheetName],
          Sheets: {}
        };
        workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
        writeFile(workbook, '出入库明细账.xlsx');
      }
    }
  };
</script>

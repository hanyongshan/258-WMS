<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form ref="whereForm" :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="汇总周期:">
              <el-select v-model="where.hzzq" placeholder="汇总周期" class="ele-fluid" :clearable="false">
                <el-option label="按日" :value="0" />
                <el-option label="按月" :value="1" />
                <el-option label="按季" :value="2" />
                <el-option label="按年" :value="3" />
              </el-select>
            </el-form-item>
          </el-col>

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
        <el-row>
          <!-- <el-col :md="6" :sm="12">
            <el-form-item label="规格:">
              <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
            </el-form-item>
          </el-col> -->
          <el-col :md="6" :sm="12">
            <el-form-item label="批号:">
              <el-input clearable v-model="where.lpxx" placeholder="请输入" />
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
                :clearable="false"
                style="width: 100%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :md="12" :sm="12">
            <div class="ele-form-actions" style="margin-left: 12%">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
              <el-button @click="reset">重置</el-button>
              <el-button @click="openHideModalDialog">更多查询条件</el-button>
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
        cache-key="bbglcpcrzzTable"
      >
        <template slot="lx" slot-scope="{ row }">
          <span v-html="getCellRender('lx', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>

    <cpcrzz-search :visible.sync="showArrangeEdit" @search="search" />
  </div>
</template>

<script>
  import CpcrzzSearch from './cpcrzz-search';
  import { listDmMc, listSqlDataWithPage } from '@/api/common/simpleData';
  import { utils, writeFile } from 'xlsx';
  export default {
    name: 'CPCRKZZ',
    components: { CpcrzzSearch },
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
            minWidth: 160
          },
          {
            prop: 'wzlb',
            label: '物料类型',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 160
          },
          {
            prop: 'lx',
            label: '类型',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 80,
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
            prop: 'lpxx',
            label: '批号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'cpmc',
            label: '品名',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 200
          },
          // {
          //   prop: 'cpgg1',
          //   label: this.$t('table.cpgg1'),
          //   sortable: "custom",
          //   showOverflowTooltip: true,
          //   minWidth: 110
          // },
          // {
          //   prop: 'jldw',
          //   label: '计量单位',
          //   sortable: "custom",
          //   showOverflowTooltip: true,
          //   minWidth: 50
          // },
          {
            prop: 'srsl',
            label: '收入数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 60
          },
          {
            prop: 'fcsl',
            label: '发出数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 60
          }
        ],
        // 表格搜索条件
        where: { rq: undefined, zt: 2, hzzq: 0 },
        // 表格选中数据
        selection: [],
        showArrangeEdit: false,
        // list: [],
        // value1: [],
        djlxData: [],
        tableData: [],
        currpage: 1
      };
    },
    mounted() {
      this.getDjlx(); //mounted钩子函数一般是用来向后端发起请求拿到数据以后做一些业务处理
    },
    created() { //一般creadted钩子函数主要是用来初始化数据。
      this.initrq();
    },
    watch: {
      where: {
        handler: function () {
          this.currpage = 1;
        }
      }
    },
    methods: {
      datasource({ page, limit, where }) {
        var rq = '';
        if (where.hzzq != undefined) {
          if (where.hzzq === 0) {
            rq = 'rq';
          } else if (where.hzzq === 1) {
            rq = 'datepart(month,rq)';
          } else if (where.hzzq === 2) {
            rq = 'datepart(quarter,rq)';
          } else if (where.hzzq === 3) {
            rq = 'datepart(year,rq)';
          }
        }
        let sql = 'select ' + rq + ' rq,wzlb,cpbh,lx,MAX(cpmc)cpmc,lpxx,MAX(jldw)jldw,SUM(srsl) srsl,SUM(fcsl) fcsl' + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from cpcrmxz_v ';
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
        if (!this.$clientUtil.isNull(where.lyqx)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(lyqx like '%" + where.lyqx + "%')";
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
        sql += ' GROUP BY ' + rq + ',wzlb,cpbh,lpxx,lx';
        sql += ' order by 1,2,3';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
        return listSqlDataWithPage({ sql });
      },
      done(res) {
        this.tableData = res.data;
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
        if (field === 'lx') {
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
        this.where.hzzq = 0;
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
        writeFile(workbook, '出入库总账.xlsx');
      }
    }
  };
</script>

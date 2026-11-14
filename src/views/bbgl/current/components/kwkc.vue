<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form ref="whereForm" :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="21">
          <el-col :md="6" :sm="12">
            <el-form-item label="产品编号:">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="产品名称:">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="批号:">
              <el-input clearable v-model="where.lpxx" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="库位号:">
              <el-input clearable v-model="where.kwbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="21">
          <el-col :md="6" :sm="12">
            <el-form-item label="托盘号:">
              <el-input clearable v-model="where.tpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="序列号:">
              <el-input clearable v-model="where.pmh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="ERP仓库:">
              <el-input clearable v-model="where.ERPck" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="是否暂存:">
              <el-select v-model="where.sfzc" placeholder="是否暂存" class="ele-fluid" clearable>
                <el-option label="是" :value="1" />
                <el-option label="否" :value="0" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="21">
          <el-col :md="6" :sm="12">
            <el-form-item label="备注:">
              <el-input clearable v-model="where.bz" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="12" :sm="12">
            <el-form-item>
              <div class="ele-form-actions">
                <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
                <el-button @click="reset">重置</el-button>
                <!-- <el-button @click="openHideModalDialog">更多查询条件</el-button> -->
                <el-button icon="el-icon-download" type="success" class="ele-btn-icon" @click="exportBas">导出当前页</el-button>
                <el-button icon="el-icon-download" type="success" class="ele-btn-icon" @click="exportBas2">导出全部页</el-button>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        :datasource="datasource"
        :columns="columns"
        class="content"
        :summary-method="getSummaries"
        show-summary
        :need-page="true"
        :selection.sync="selection"
        :pageSizes="[20, 70, 100]"
        :pageSize="20"
        @done="done"
        :toolkit="null"
        :toolbar="false"
        size="mini"
        cache-key="currentkwkcTable"
      >
        <template slot="zlzt" slot-scope="{ row }">
          <span v-html="getCellRender('zlzt', row)"></span>
        </template>
        <template slot="xnkw" slot-scope="{ row }">
          <span v-html="getCellRender('xnkw', row)"></span>
        </template>
        <template slot="kclx" slot-scope="{ row }">
          <span v-html="getCellRender('kclx', row)"></span>
        </template>
        <template slot="kwlx" slot-scope="{ row }">
          <span v-html="getCellRender('kwlx', row)"></span>
        </template>
        <template slot="sfzc" slot-scope="{ row }">
          <span v-html="getCellRender('sfzc', row)"></span>
        </template>
      </ele-pro-table>
    </el-card>
    <kwkc-search :visible.sync="showArrangeEdit" @search="search" />
  </div>
</template>

<script>
  import KwkcSearch from './kwkc-search';
  import { listDmMc, listSqlDataWithPage, listSqlData } from '@/api/common/simpleData';
  import { utils, writeFile } from 'xlsx';
  import BigNumber from 'bignumber.js';
  export default {
    name: 'CPKCXX',
    components: { KwkcSearch },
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
          // {
          //   prop: 'hdh',
          //   label: '巷道号',
          //   showOverflowTooltip: true,
          //   minWidth: 60
          // },
          {
            prop: 'pai',
            label: '排',
            showOverflowTooltip: true,
            minWidth: 50
          },
          {
            prop: 'lie',
            label: '列',
            showOverflowTooltip: true,
            minWidth: 50
          },
          {
            prop: 'ceng',
            label: '层',
            showOverflowTooltip: true,
            minWidth: 50
          },
          // {
          //   prop: 'ckmc',
          //   label: '仓库名称',
          //   showOverflowTooltip: true
          // },
          {
            prop: 'xnkw',
            label: '库区标识',
            sortable: true,
            showOverflowTooltip: true,
            slot: 'xnkw',
            minWidth: 100
          },
          {
            prop: 'kwlx',
            label: '深浅类型',
            sortable: true,
            showOverflowTooltip: true,
            slot: 'kwlx',
            minWidth: 100
          },
          // {
          //   prop: 'qysx',
          //   label: '分区属性',
          //   sortable: true,
          //   showOverflowTooltip: true,
          //   // slot: 'kqbs',
          //   minWidth: 100
          // },
          {
            prop: 'kwbh',
            label: '库位编号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'cpbh',
            label: '品号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 120
          },
          // {
          //   prop: 'kqbs',
          //   label: '库位类型',
          //   sortable: true,
          //   showOverflowTooltip: true,
          //   minWidth: 120
          // },
          {
            prop: 'cpmc',
            label: '品名',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'cpgg1',
            label: '规格',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'lpxx',
            label: '批号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'pmh',
            label: '序列号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 170
          },
          {
            prop: 'sl',
            label: '数量',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'jldw',
            label: '计量单位',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'sfzc',
            label: '是否暂存',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 80,
            slot: 'sfzc'
          },
          {
            prop: 'zlzt',
            label: '状态',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 80,
            slot: 'zlzt'
          },
          {
            prop: 'ERPck',
            label: 'ERP仓库',
            showOverflowTooltip: true
          },
          {
            prop: 'gydw',
            label: '供应商编码',
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 170
          },

          {
            prop: 'rksj',
            label: '入库时间',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 160,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          }
          // {平时没有特殊要求，不要显示。否则客户容易提出主辅计量单位要求
          //   prop: 'js',
          //   label: '件数',
          //   sortable: true,
          //   showOverflowTooltip: true,
          //   minWidth: 60,

          // },
        ],
        // 表格搜索条件
        where: {},
        // 表格选中数据
        selection: [],
        showArrangeEdit: false,
        // list: [],
        // value1: [],
        tableData: [],
        kqbsdata: [],
        xnkwdata: [],
        kclxdata: [],
        zlztData: [],
        currpage: 1
      };
    },
    mounted() {
      this.getzlzt(); //mounted钩子函数一般是用来向后端发起请求拿到数据以后做一些业务处理
    },
    watch: {
      where: {
        handler: function () {
          this.currpage = 1;
        }
      }
    },
    created() { //一般creadted钩子函数主要是用来初始化数据。
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'kwjbxx.kqbs' }).then((response) => {
        this.kqbsdata = response;
      });
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'kwjbxx.xnkw' }).then((response) => {
        this.xnkwdata = response;
      });
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'kclx' }).then((response) => {
        this.kclxdata = response;
      });
    },
    methods: {
      datasource({ page, limit, where }) {
        let sql = 'select ' + this.createFilds().toString() + ",CAST(sl/jzl AS INT) js,COUNT(*) OVER(PARTITION BY '') AS total" + ' from v_report_库位库存 ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.rksj)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(rksj between '" + where.rksj[0] + "' and '" + where.rksj[1] + "')";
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
        if (!this.$clientUtil.isNull(where.cpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpbh like '%" + where.cpbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.pmh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(pmh like '%" + where.pmh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.cpmc)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(cpmc like '%" + where.cpmc + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.bz)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(bz like '%" + where.bz + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.ERPck)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ERPck like '%" + where.ERPck + "%')";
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

        if (!this.$clientUtil.isNull(where.gydw)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(gydw like '%" + where.gydw + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.bz)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(bz like '%" + where.bz + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.tpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(tpbh like '%" + where.tpbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.kwbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kwbh like '%" + where.kwbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.ckdjbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(ckdjbh like '%" + where.ckdjbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.zlzt)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(zlzt = ' + where.zlzt + ')';
          and = true;
        }
        if (!this.$clientUtil.isNull(where.sfzc)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(sfzc = ' + where.sfzc + ')';
          and = true;
        }
        if (!this.$clientUtil.isNull(where.lpxx)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(lpxx = ' + where.lpxx + ')';
          and = true;
        }
        if (!this.$clientUtil.isNull(where.xnkw)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(xnkw = ' + where.xnkw + ')';
          and = true;
        }
        if (!this.$clientUtil.isNull(where.maoz)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(maoz = ' + where.maoz + ')';
          and = true;
        }
        // if (!this.$clientUtil.isNull(where.kqbs)) {
        //   if (and) {
        //     extra += ' and '
        //   }
        //   //重新
        //   //构造，语句，如果是保管中心那会特殊构造。
        //   extra += 'kqbs in ('
        //   //删除库存信息里的记录

        //   where.kqbs.forEach((item, i) => {
        //     if (i === where.kqbs.length - 1) {
        //       extra += '\'' + item + '\')'
        //     }
        //     else {
        //       extra += '\'' + item + '\','
        //     }
        //   });
        //   // extra += this.getExtra('bgzx', this.whereForm.bgzx)
        //   and = true
        //   this.$delete(this.where, 'kqbs')
        // }

        if (!this.$clientUtil.isNull(where.kclx)) {
          if (and) {
            extra += ' and ';
          }
          //重新
          //构造，语句，如果是保管中心那会特殊构造。
          extra += 'kclx in (';
          //删除库存信息里的记录

          where.kclx.forEach((item, i) => {
            if (i === where.kclx.length - 1) {
              extra += "'" + item + "')";
            } else {
              extra += "'" + item + "',";
            }
          });
          // extra += this.getExtra('bgzx', this.whereForm.bgzx)
          and = true;
          this.$delete(this.where, 'kclx');
        }
        if (!this.$clientUtil.isNull(where.sl)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(sl > ' + where.sl + ')';
          and = true;
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' order by ckmc,kwbh,cpmc,cpgg1,cpbh,lpxx,kqbs';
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
      getzlzt() {
        listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'ZL' })
          .then((list) => {
            this.zlztData = list;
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
        this.$nextTick(() => {
          this.reload();
        });
      },
      openHideModalDialog() {
        // this.moveOut = true
        this.showArrangeEdit = true;
      },
      getCellRender(field, row) {
        // console.log(row)
        let temp = '';
        let color = '';
        if (field === 'zlzt') {
          this.zlztData.some((item) => {
            temp = row.zlzt;
            if (item.dm === row.zlzt) {
              if (row.zlzt === '0') {
                color = '#DC143C';
              } else if (row.zlzt === '1') {
                color = '#FFD700';
              } else {
                color = '#2E8B57';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        }
        if (field === 'sfzc') {
          temp = row.sfzc;
          var mc = '';
          if (row.sfzc === '0') {
            color = '#2E8B57';
            mc = '否';
          } else if (row.sfzc === '1') {
            color = '#DC143C';
            mc = '是';
          }
          temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + mc + '</span><br/>';
        } else if (field === 'kwlx') {
          temp = row.kwlx;
          var mc = '';
          if (row.kwlx === '1') {
            color = '';
            mc = '浅货位';
          } else if (row.kwlx === '2') {
            color = '';
            mc = '深货位';
          }
          temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + mc + '</span><br/>';
        } else if (field === 'xnkw') {
          temp = row.xnkw;
          this.xnkwdata.some((item) => {
            if (item.dm === row.xnkw) {
              if (row.xnkw === '1') {
                color = '#00BFFF';
                item.mc = '虚拟库位';
              } else if (row.xnkw === '0') {
                color = '	#54FF9F';
                item.mc = '立体库';
              } else if (row.kqbs === 'ML') {
                color = '#FF6A6A';
              } else if (row.kqbs === 'PK') {
                color = '	#BA55D3';
              } else if (row.kqbs === 'TC') {
                color = '#F0FFF0';
              } else {
                color = 'red';
              }
              temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>';
              return true;
            }
          });
        } else if (field === 'kclx') {
          temp = row.kclx;
          this.kclxdata.some((item) => {
            if (item.dm === row.kclx) {
              if (row.kclx === '0') {
                color = '#00BFFF';
              } else if (row.kclx === '1') {
                color = '	#54FF9F';
              } else if (row.kclx === '2') {
                color = '#FF6A6A';
              }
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
          const values = data.map((item) => BigNumber(item[column.property]));
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = BigNumber(curr);
              if (!isNaN(value)) {
                return BigNumber(prev).plus(BigNumber(curr));
              } else {
                return BigNumber(prev);
              }
            }, 0);
            sums[index] += ' ';
          } else {
            sums[index] = ' ';
          }
        });
        return sums;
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
        writeFile(workbook, '当前库存明细.xlsx');
      },
      /* 导出excel */
      exportBas2() {
        let arryHead = [];
        let arryFields = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arryHead.push(item.label);
            arryFields.push(item.prop);
          }
        });
        const array = [arryHead];
        let sql = 'select ' + this.createFilds().toString() + ',js' + ' from v_report_库位库存 ';
        sql += ' order by ckmc,kwbh,cpmc,cpgg1,cpbh,lpxx';
        listSqlData({ sql })
          .then((data) => {
            data.forEach((d) => {
              let one = [];
              arryFields.forEach((oneField) => {
                for (let k of Object.keys(d)) {
                  if (oneField === k) {
                    if (oneField === 'rksj') {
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
            writeFile(workbook, '当前库存全部明细.xlsx');
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      }
    }
  };
</script>
<style>
  .content tr:hover > td {
    background-color: #87cefa !important;
  }
</style>

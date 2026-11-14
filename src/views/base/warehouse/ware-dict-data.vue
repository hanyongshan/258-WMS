<template>
  <div>
    <!-- 数据表格 -->
    <ele-pro-table
      ref="table"
      row-key="kwbh"
      :datasource="listMxDataSource"
      :columns="columns"
      :where="where"
      :current.sync="current"
       @done="parseData"
      height="calc(100vh - 261px)"
      tool-class="ele-toolbar-form"
      :pageSizes="[40, 70, 100]" :pageSize="40"
    >
      <!-- 表头工具栏 -->
      <template slot="toolbar">
        <el-form
          :model="where"
          class="ele-form-search"
          size="small"
          @keyup.enter.native="reload"
          @submit.native.prevent
        >
          <el-row :gutter="10">
            <el-col :md="4">
              <el-form-item>
                <fqlb-select-vue v-model="where.qysx" clearable></fqlb-select-vue>
              </el-form-item>
            </el-col>
            <el-col :md="4">
              <el-form-item>
                <el-input v-model="where.kwbh" placeholder="请输入库位号" clearable size="small" />
              </el-form-item>
            </el-col>
            <el-col :md="4">
              <el-form-item>
                <el-input v-model="where.tpbh" placeholder="请输入托盘号" clearable size="small" />
              </el-form-item>
            </el-col>
            <el-col :md="12">
              <el-form-item>
                <el-button
                  type="primary"
                  @click="reload"
                  icon="el-icon-search"
                  class="ele-btn-icon"
                  v-permission="'base:kwjbxx:getlist'"
                  size="small"
                >查询</el-button>
                <el-button
                  @click="installall"
                  type="primary"
                  icon="el-icon-plus"
                  class="ele-btn-icon"
                  :disabled="this.allData.length != 0"
                  v-permission="'base:kwjbxx:addckxx'"
                  size="small"
                >安装库位</el-button>
                <el-dropdown @command="dropClick">
                  <el-button class="ele-btn-icon" size="small" v-permission="'base:kwjbxx:all'">
                    <span>更多</span>
                    <i class="el-icon-arrow-down"></i>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="single">加单库位</el-dropdown-item>
                    <el-dropdown-item command="line">加一排</el-dropdown-item>
                    <el-dropdown-item command="column">加一列</el-dropdown-item>
                    <el-dropdown-item command="layer">加一层</el-dropdown-item>
                    <el-dropdown-item command="sdfq">设定分区</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
                <el-button
            size="small"
            type="primary"
            icon="el-icon-download"
            class="ele-btn-icon"
            @click="exportData"
          >
            导出excel
          </el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
           <template slot="kqbs" slot-scope="{row}">
                    <span v-html="getCellRender('kqbs', row)"></span>
                </template>
      <!-- 操作列 -->
      <template slot="action" slot-scope="{row}">
        <el-link
          @click="openEdit(row)"
          icon="el-icon-edit"
          type="primary"
          v-permission="'base:kwjbxx:kwxxedit'"
          :underline="false"
        >修改</el-link>
        <el-popconfirm title="确定要删除此库位吗？" @confirm="remove(row)" class="ele-action">
          <el-link
            slot="reference"
            icon="el-icon-delete"
            type="danger"
            v-permission="'base:kwjbxx:kwxxdel'"
            :underline="false"
          >删除</el-link>
        </el-popconfirm>
      </template>
    </ele-pro-table>
    <!-- 编辑弹窗 -->
    <ware-dict-data-edit :visible.sync="showEdit" :data="current" :dict-id="dictId" @done="reload" :kqbsdata="kqbsdata"/>

    <ware-stock-edit :visible.sync="showStock" :data="current" :dict-id="dictId" @done="reload" :kqbsdata="kqbsdata"/>
  </div>
</template>

<script>
import WareDictDataEdit from './ware-dict-data-edit';
import WareStockEdit from './ware-stock-edit';
import { listData, maintainOtherTable } from '@/api/base/othetable';
import { listSqlData } from '@/api/common/simpleData';
import { utils, writeFile } from 'xlsx';
import fqlbSelectVue from "@/skcomponents/fqlb-select.vue";
export default {
  name: 'WareDictData',
  components: { WareDictDataEdit, WareStockEdit,fqlbSelectVue },
  props: {
    // 仓库id
    dictId: String,
    kqbsdata:Array
  },
  data() {
    return {
      // 表格列配置
      columns: [
         {
          columnKey: 'index',
          type: 'index',
          width: 70,
          align: 'center',
        },
        {
          prop: 'pai',
          label: '排',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'lie',
          label: '列',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'ceng',
          label: '层',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'kwbh',
          label: '库位号',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'kqbs',
          label: '库区标识',
          sortable: true,
          showOverflowTooltip: true,
           slot: 'kqbs',
          minWidth: 120
        },
        {
          prop: 'qysx',
          label: '区域属性',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },


        {
          prop: 'zsl',
          label: '库位数量',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          prop: 'tpbh',
          label: '托盘号',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'tplx',
          label: '托盘类型',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'kfwpgd',
          label: '可放物品高度(mm)',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          prop: 'kfwpzl',
          label: '可放物品重量(kg)',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },
             {
          prop: 'kfwpcd',
          label: '可放托盘长度(mm)',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          prop: 'xnkw',
          label: '库位类型',
          minWidth: 90,
          formatter: (row, column, cellValue) => {
            return ['高架库位', '虚拟库位'][cellValue];
          }
        },
        {
          prop: '托盘个数',
          label: '托盘个数',
          sortable: true,
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          columnKey: 'action',
          label: '操作',
          width: 180,
          align: 'center',
          resizable: false,
          slot: 'action'
        }
      ],
      // 表格搜索条件
      where: {
      },
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,

      showStock: false,

      allData: []
    };
  },
  methods: {
    listMxDataSource({ page, limit, where, order }) {
      return listData({ ...where, ...order, page, fildes: this.createFilds().toString(), limit, 'table': 'kwjbxx', 'key': 'kwbh' });
      // return listWaredictData({ ...where, ...order, page, limit });
    },
    createFilds() {
      let arry = []
      this.columns.filter(item => {
        if (item.prop != null) {
          arry.push(item.prop)
        }

      })
      return arry
    },
    parseData(res) {
      this.allData = res.data;
      return res;
    },
    /* 刷新表格 */
    reload() {
      this.$refs.table.reload({ where: this.where });
    },
    /* 显示编辑 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    },
    installall() {
      this.showStock = true;
    },
      getCellRender(field, row) {
            let temp = ''
            let color = ''
            if (field === 'kqbs') {
                temp = row.zt
                this.kqbsdata.some((item) => {
                    if (item.dm === row.kqbs) {
                        if (row.kqbs === '004') {
                            color = '#00BFFF'
                        }
                        else {
                            color = '#FF69B4'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            return temp
        },
    /* 删除 */
    remove(row) {
      const loading = this.$loading({ lock: true });
      maintainOtherTable({ kwbh: row.kwbh, 'table': 'kwjbxx', 'key': 'kwbh', 'opr': '3' })
        // removeWarhouseData({ kwbh: row.kwbh })
        .then(res => {
          loading.close();
          this.$message({ type: 'success', message: res });
          this.reload();
        }).catch(e => {
          loading.close();
          this.$message.error(e.message);
        });
    },
    /* 下拉按钮点击 */
    dropClick(command) {
      if (command === 'single') {
        this.$emit('item-click', 'single');
      }
      else if (command === 'line') {
        this.$emit('item-click', 'line');
      } else if (command === 'column') {
        this.$emit('item-click', 'column');
      } else if (command === 'layer') {
        this.$emit('item-click', 'layer');
      }
      else if (command === 'sdfq') {
        this.$emit('item-click', 'sdfq');
      }
    },
    exportData() {
        let arryHead = []
      let arryFields = []
      this.columns.filter(item => {
        if (item.prop != null) {
          arryHead.push(item.label)
          arryFields.push(item.prop)
        }
      })
      const array = [
        arryHead
      ];
      let sql = 'select ' + this.createFilds().toString() +  ' from kwjbxx'
      sql += ' order by kwbh'
      listSqlData({ sql })
        .then((data) => {
          data.forEach((d) => {
            let one = []
            arryFields.forEach((oneField) => {
              for (let k of Object.keys(d)) {
                if (oneField === k) {
                  if (oneField === 'rksj') {
                    one.push(this.$util.toDateString(d[k]))
                  }
                  else {
                    one.push(d[k])
                  }
                }
              }
            })
            array.push(one)
          });
          // this.$util.exportSheet(XLSX, array, '当前库存明细');
          const sheetName = 'Sheet1';
          const workbook = {
            SheetNames: [sheetName],
            Sheets: {}
          };
          workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
          writeFile(workbook, '库位基本信息.xlsx');
        })
        .catch((e) => {
          this.$message.error(e.message);
        });

      },

  },

  watch: {
    // 监听仓库id变化
    dictId() {
      this.where.ckmc = this.dictId;
      this.reload();
    }
  }
}
</script>

<style scoped>
</style>

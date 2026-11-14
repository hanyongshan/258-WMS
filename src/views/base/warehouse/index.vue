<template>
  <div class="ele-body">
    <el-card shadow="never" body-style="padding-bottom: 0;">
      <el-row :gutter="15">
        <el-col :lg="wareData.length ===1? 0: 4" style="margin-bottom: 15px;">
          <!-- 数据表格 -->
          <ele-pro-table
            ref="table"
            :datasource="listDataSource"
            :columns="columns"
            height="calc(100vh - 261px)"
            :need-page="false"
            :toolkit="[]"
            :current.sync="current"
            highlight-current-row
            class="dict-table"
            tool-class="ele-toolbar-actions"
            @done="done"
          >
            <!-- 表头工具栏 :disabled="this.wareData.length != 0"-->
            <template slot="toolbar">
              <el-button
                @click="openEdit(null)"
                type="primary"
                icon="el-icon-plus"
                class="ele-btn-icon"
                v-permission="'base:warehouse:add'"
                size="small"
              >添加</el-button>
              <el-button
                @click="openEdit(current)"
                type="warning"
                icon="el-icon-edit"
                class="ele-btn-icon"
                :disabled="!current"
                v-permission="'base:warehouse:edit'"
                size="small"
              >修改</el-button>
              <el-button
                @click="remove"
                type="danger"
                icon="el-icon-delete"
                class="ele-btn-icon"
                :disabled="!current"
                v-permission="'base:warehouse:delete'"
                size="small"
              >删除</el-button>
            </template>
          </ele-pro-table>
        </el-col>
        <el-col :lg="wareData.length ===1? 24: 20" style="margin-bottom: 30px;">
          <!-- 数据字典项列表 :disabled="this.wareData.length!=0"-->
          <ware-dict-data v-if="current" :dict-id="current.dm" @item-click="onItemClick" :kqbsdata="kqbsdata"/>
        </el-col>
      </el-row>
    </el-card>
    <!-- 编辑弹窗 -->
    <ware-dict-edit :visible.sync="showEdit" :data="editData" @done="reload" :kqbsdata="kqbsdata"/>
    <ele-single :visible.sync="showSingle" v-if="current" :dict-id="current.dm" @done="reload" :kqbsdata="kqbsdata"/>
    <ele-line :visible.sync="showLine" v-if="current" :dict-id="current.dm" @done="reload" :kqbsdata="kqbsdata"/>
    <ele-column :visible.sync="showColumn" v-if="current" :dict-id="current.dm" @done="reload" :kqbsdata="kqbsdata"/>
    <ele-layer :visible.sync="showLayer" v-if="current" :dict-id="current.dm" @done="reload" :kqbsdata="kqbsdata"/>
    <setfqlb-vue :visible.sync="showSetfqlb" v-if="current" :dict-id="current.dm" @done="reload" :kqbsdata="kqbsdata"></setfqlb-vue>
  </div>
</template>

<script>
import WareDictData from './ware-dict-data';
import WareDictEdit from './ware-dict-edit';
import EleSingle from './single';
import EleLine from './line';
import EleColumn from './column';
import EleLayer from './layer';
import { listData, maintainOtherTable } from '@/api/base/othetable';
import setfqlbVue from './setfqlb.vue';
import { listDmMc } from '@/api/common/simpleData';
export default {
  name: 'WaretemDictionary',
  components: {
    WareDictData, WareDictEdit,
    EleSingle, EleLine, EleColumn, EleLayer, setfqlbVue
  },
  created() {
    listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'KWJBXX.WZLB' }).then(response => {
      this.kqbsdata = response

    });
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
          prop: 'mc',
          label: '仓库名称',
          showOverflowTooltip: true
        }
      ],
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
      showSingle: false,
      showLine: false,
      showColumn: false,
      showLayer: false,
      showSetfqlb: false,
      // 编辑回显数据
      editData: null,
      wareData: [],
      kqbsdata:[]
    };
  },
  methods: {
    listDataSource({ where, order }) {
      return listData({ ...where, ...order, 'page': 1, 'fildes': 'dm,mc,sfpk,pxx', 'limit': 100, 'table': 'ckxx', 'key': 'dm' });
    },
    /* 表格渲染完成回调 */
    done(res) {
      if (res.data.length > 0) {
        this.wareData = res.data;
        this.$refs.table.setCurrentRow(res.data[0]);
      }
    },
    /* 刷新表格 */
    reload() {
      this.$refs.table.setCurrentRow();
      this.$refs.table.reload();
    },
    /* 显示编辑 */
    openEdit(row) {
      this.editData = row;
      this.showEdit = true;
    },
    onItemClick(key) {
      if (key === 'single') {
        this.showSingle = true;
      } else if (key === 'line') {
        this.showLine = true;
      } else if (key === 'column') {
        this.showColumn = true;
      } else if (key === 'layer') {
        this.showLayer = true;
      } else if (key === 'sdfq') {
        this.showSetfqlb = true;
      }
    },
    /* 删除 */
    remove() {
      this.$confirm('确定要删除选中的仓库吗?', '提示', {
        type: 'warning'
      }).then(() => {
        const loading = this.$loading({ lock: true });
        maintainOtherTable({ dm: this.current.dm, 'table': 'ckxx', 'key': 'dm', 'opr': '3' })
          // removeWarhouse({ dictId: this.current.dm })
          .then(res => {
            loading.close();
            this.$message.success(res);
            this.reload();
          }).catch(e => {
            loading.close();
            this.$message.error(e.message);
          });
      }).catch(() => {
      });
    }
  }
}
</script>

<style scoped>
.dict-table ::v-deep .el-table__row {
  cursor: pointer;
}

.dict-table ::v-deep .el-table__row > td:last-child:after {
  content: "\e6e0";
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

.dict-table ::v-deep .el-table__row > td:last-child .cell {
  padding-right: 20px;
}
</style>

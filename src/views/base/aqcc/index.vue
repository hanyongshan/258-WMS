<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单
    <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload"
        @submit.native.prevent>
        <el-row :gutter="20">
          <el-col :md="6" :sm="12">
            <el-form-item label="物料编号">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item :label="$t('table.cpgg1')">
              <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="物料名称">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="物料分类" prop="wzlb">
              <wzlb-select v-model="where.wzlb"></wzlb-select>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" v-permission="'base:goods:getlist'"
                @click="reload">查询</el-button>
              <el-button v-permission="'base:goods:reset'" @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form> -->
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        row-key="cpbh"
        :columns="columns"
        :datasource="datasource"
        default-expand-all
        :page-size="40"
        :page-sizes="[40, 70, 100]"
        :need-page="true"
        :parse-data="parseData"
        @done="onDone"
      >
        <!-- <span  class="CyszState"
        :style="{'color':UpdateColor(columns.cysz)}"
     
        > columns.cysz:{{ columns.cysz }} </span> -->
        <!-- 表头工具栏 -->
        <!-- <template slot="toolbar">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'base:wzlb:add'"
            @click="openEdit()"
          >添加</el-button>
          <el-button class="ele-btn-icon" size="small" @click="expandAll">展开全部</el-button>
          <el-button class="ele-btn-icon" size="small" @click="foldAll">折叠全部</el-button>
        </template> -->
        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-plus" @click="openEdit(null, row.cpbh)" v-permission="'base:wzlb:add'">添加与修改上限数量</el-link>

          <el-link :underline="false" icon="el-icon-plus" @click="openEdit2(null, row.cpbh)" v-permission="'base:wzlb:add'">添加与修改下限数量</el-link>
        </template>

        <template slot="action1" slot-scope="{ row }">
          <el-badge :style="{ color: UpdateCyszColor(row.cysz) }">{{ row.cysz }}</el-badge>
        </template>

        <template slot="action2" slot-scope="{ row }">
          <el-badge :style="{ color: UpdateSlColor(row.sl - row.sdxxsz) }">{{ row.sl }}</el-badge>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->

    <wzlb-edit :data="current" :parent-id="parentId" :menu-list="menuList" :visible.sync="showEdit" @done="reload" />
    <wzlb-edit2 :data="current" :parent-id="parentId" :menu-list="menuList" :visible.sync="showEdit1" @done="reload" />
  </div>
</template>

<script>
  import WzlbEdit from './components/wzlb-edit';
  import WzlbEdit2 from './components/wzlb-edit2';
  import { maintainOtherTable } from '@/api/base/othetable';
  import { listSqlData } from '@/api/common/simpleData';
  export default {
    name: 'Wzlb',
    components: { WzlbEdit, WzlbEdit2 },
    data() {
      return {
        // 表格列配置
        isUpdate: true,
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 45,
            align: 'center',
            showOverflowTooltip: true,
            fixed: 'left'
          },
          {
            prop: 'cpbh',
            label: '料号',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'sl',
            label: '重量(KG)',
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'action2'
          },
          {
            prop: 'cysz',
            label: '上限差异重量(KG)',
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'action1'
          },
          {
            prop: 'sdsz',
            label: '设定上限重量(KG)',
            showOverflowTooltip: true,
            minWidth: 110
          },

          {
            prop: 'sdxxsz',
            label: '设定下限重量(KG)',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 190,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        // 全部菜单数据
        menuList: [],
        // 上级菜单id
        parentId: null,
        showEdit1: false
      };
    },
    methods: {
      /* 表格数据源 */
      datasource(page, limit) {
        //let sql = '  select max(a.cpmc) as cpmc, max(b.cpbh) as cpbh, sum(a.sl) as sl,sum(a.sdsz)/2 as sdsz,sum(a.sdxxsz)/2 as sdxxsz ,sum(a.cysz) as cysz  from cpkcxx a join cpxx b on  a.cpbh = b.cpbh '

        //let sql='    select  cpbh,cpmc,sl,cysz,sdsz,sdxxsz  from cpkcxx'
        let sql = 'select  cpbh,cpmc,sum(sl) as sl,max(sdsz) as sdsz, max(sdsz) - sum(sl) as cysz,max(sdxxsz) as sdxxsz  from cpkcxx group by cpbh,cpmc';
        //sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY'
        return listSqlData({ sql });
      },
      UpdateCyszColor(data) {
        let color = '';
        if (data < 0) {
          color = 'orange';
        } else {
          color = '';
        }
        return color;
      },
      UpdateSlColor(date) {
        let color = '';
        if (date < 0) {
          color = 'red';
        } else {
          color = '';
        }
        return color;
      },
      /* 数据转为树形结构 */
      parseData(data) {
        return this.$util.toTreeData({
          data: data,
          idField: 'cpbh',
          parentIdField: 'gsdl'
        });
      },
      /* 表格渲染完成回调 */
      onDone({ data }) {
        // if (!this.menuList.length)
        // {
        //   this.menuList = data;
        // }
        this.menuList = data;
      },
      /* 刷新表格 */
      reload(where) {
        this.$refs.table.reload({ where: where });
      },
      /* 显示编辑 */
      openEdit(row, parentId) {
        this.current = row;
        this.parentId = parentId;
        this.showEdit = true;
        this.isUpdate = true;
      },
      openEdit2(row, parentId) {
        this.current = row;
        this.parentId = parentId;
        this.showEdit1 = true;
        this.isUpdate = false;
      },
      /* 删除 */
      remove(row) {
        if (row.children?.length) {
          this.$message.error('请先删除子节点');
          return;
        }
        const loading = this.$loading({ lock: true });
        maintainOtherTable({ table: 'cpkcxx', key: 'cpbh', opr: '3', cpbh: row.cpbh })
          .then((msg) => {
            loading.close();
            this.$message.success(msg);
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      /* 展开全部 */
      expandAll() {
        this.$refs.table.toggleRowExpansionAll(true);
      },
      /* 折叠全部 */
      foldAll() {
        this.$refs.table.toggleRowExpansionAll(false);
      }
    }
  };
</script>

<style scoped></style>

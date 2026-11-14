<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form
        :model="where"
        label-width="77px"
        class="ele-form-search"
        @keyup.enter.native="reload"
        @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="6" :sm="12">
            <el-form-item label="资产编号:">
              <el-input
                clearable
                v-model="where.asset_number"
                placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="设备型号:">
              <el-input
                clearable
                v-model="where.brand"
                placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="使用人:">
              <el-input
                clearable
                v-model="where.username"
                placeholder="请输入"/>
            </el-form-item>
          </el-col>
         
          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button
                type="primary"
                icon="el-icon-search"
                class="ele-btn-icon"
                v-permission="'base:assets:getlist'" 
                @click="reload">查询
              </el-button>
              <el-button v-permission="'base:assets:reset'"  @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="dm"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button
            @click="openEdit(null)"
            type="primary"
            icon="el-icon-plus"
            class="ele-btn-icon"
            v-permission="'base:assets:add'" 
            size="small">添加
          </el-button>
          
        </template>

        <!-- 操作列 -->
        <template slot="action" slot-scope="{row}">
          
          <el-link
            type="primary"
            :underline="false"
            icon="el-icon-edit"
            v-permission="'base:assets:edit'" 
            @click="openEdit(row)">修改
          </el-link>

          <el-popconfirm
            class="ele-action"
            title="确定要删除此物料编号吗？"
            @confirm="remove(row)">
            <el-link
              type="danger"
              slot="reference"
              :underline="false"
              v-permission="'base:assets:del'" 
              icon="el-icon-delete">删除
            </el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>

     
      <el-pagination
        style="margin-top:20px"
        :current-page="page.page"
        :page-size="page.limit"
        :total="total"
        :background="true"
        @size-change="d => (page.limit=d) && query()"
        @current-change="d => (page.page=d) && query()"
        :page-sizes="[20, 40, 80, 200]"
        layout="total,sizes, prev, pager, next, jumper"
        class="ele-pagination-circle"/>


    </el-card>
    <!-- 编辑弹窗 -->
    <assets-edit
      :data="current"
      :visible.sync="showEdit"
      @done="reload"/>
  </div>
</template>

<script>
import AssetsEdit from './assets-edit';
import { listAssets,removeAssets } from '@/api/base/assets';

export default {
  name: 'Assets',
  components: {AssetsEdit},
  data() {
    return {
      // 表格数据接口
      page: {page: 1,limit:20},
      // 数据总数
      total: null,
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
          prop: 'asset_number',
          label: '资产编号',
          showOverflowTooltip: true,
          minWidth: 120
        },
       
        {
          prop: 'username',
          label: '使用人',
          showOverflowTooltip: true,
          minWidth: 70
        },
        {
          prop: 'department',
          label: '所属部门',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'record_date',
          label: '资产登记日期',
          showOverflowTooltip: true,
          minWidth: 150,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue,'yyyy-MM-dd');
          }
        },
        {
          prop: 'device_name',
          label: '设备名称',
          showOverflowTooltip: true,
          minWidth: 100
        },
        {
          prop: 'brand',
          label: '设备型号',
          showOverflowTooltip: true,
          minWidth: 120
        },
        {
          prop: 'display',
          label: '显示器',
          showOverflowTooltip: true,
          minWidth: 80
        },
        {
          prop: 'graphics_card',
          label: '显卡',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'cpu',
          label: 'CPU',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'hard_disk',
          label: '硬盘',
          showOverflowTooltip: true,
          minWidth: 90
        },
        {
          prop: 'internal_storage',
          label: '内存',
          showOverflowTooltip: true,
          minWidth: 70
        },
        {
          prop: 'purchase_date',
          label: '购买日期',
          showOverflowTooltip: true,
          minWidth: 150,
          formatter: (row, column, cellValue) => {
            return this.$util.toDateString(cellValue,'yyyy-MM-dd');
          }
        },
        {
          prop: 'price',
          label: '设备价格',
          showOverflowTooltip: true,
          minWidth: 70
        },
        {
          prop: 'qr_code',
          label: '二维码',
          showOverflowTooltip: true,
          minWidth: 120
        },

        {
          columnKey: 'action',
          label: '操作',
          width: 130,
          align: 'center',
          resizable: false,
          slot: 'action'
        }
      ],
      // 表格搜索条件
      where: {asset_number:this.asset_number,brand:this.brand
      ,username:this.username},
      // 当前编辑数据
      current: null,
      // 是否显示编辑弹窗
      showEdit: false,
      datasource:[]
    };
  },

   mounted() {
     this.query()

  },
  methods: {
    query(){
    listAssets(
       {
          page: this.page.page,
          limit:this.page.limit,
          asset_number:this.where.asset_number,
          brand:this.where.brand,
          username:this.where.username,
        }).then(res => {
          this.datasource=res.data
          this.total=res.total
      }).catch(e => {
        this.$message.error(e.message);
      });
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
    /* 显示编辑 */
    openEdit(row) {
      this.current = row;
      this.showEdit = true;
    },
     
    /* 删除 */
    remove(row) {
      const loading = this.$loading({lock: true});
     removeAssets({id:row.asset_number}).then(res => {
        loading.close();
          this.$message({type: 'success', message: res});
          this.reload();
      }).catch(e => {
        loading.close();
        this.$message.error(e.message);
      });
    }
  }
}
</script>

<style scoped>
</style>

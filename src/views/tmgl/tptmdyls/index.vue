<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="15">
          <el-col :md="5" :sm="5">
            <el-form-item label="托盘编号:">
              <el-input clearable v-model="where.tpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>

          <el-col :md="5" :sm="5">
            <div class="ele-form-actions">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
              <el-button @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        size="medium"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="false"
        @done="done"
        highlight-current-row
        :pageSizes="[40, 70, 100]"
        :pageSize="40"
      >
      </ele-pro-table>
    </el-card>
  </div>
</template>

<script>
  import { gettptmHis } from '@/api/tmgl/dygl';
  import { listSqlData } from '@/api/common/simpleData';
  export default {
    name: 'dytmjl',
    components: {},
    created() {},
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
            prop: 'tpbh',
            label: '托盘编号',
            showOverflowTooltip: true,
            minWidth: 100
          },
          {
            prop: 'dyrq',
            label: '打印日期',
            showOverflowTooltip: true,
            minWidth: 100
          }
        ],
        currentColumns: [],
        // 表格搜索条件
        where: { tpbh: undefined },
        // 当前编辑数据
        current: null
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return gettptmHis({
          ...where,
          fildes: this.createFilds().toString(),
          page,
          limit
        });
      },
      datasourceMehod() {
        let sql = 'select tpbh,dyrq  from tpdyjl ';
        return listSqlData({ sql });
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

      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({ where: this.where });
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      done(res) {
        this.datasource = res.data;
      },

      columnsChange(value) {
        this.currentColumns = value;
      }
    }
  };
</script>
<style>
  .customWidtho {
    width: 52%;
  }

  .el-dialog {
    display: flex;
    flex-direction: column;
    margin: 0 !important;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    /*height:600px;*/
    max-height: calc(100% - 30px);
    max-width: calc(100% - 30px);
  }

  /* .table{
    text-align: center;  
  }
  .table tr td{
    border: 1px solid black; 
  } */
  /* .el-dialog .el-dialog__body {
  flex: 1;
  overflow: auto;
} */
  .contentz3s tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="100px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="4">
          <el-col :span="8">
            <el-form-item label="操作时间:">
              <el-date-picker
                v-model="where.czsj"
                suffix-icon="el-icon-date"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="yyyy-MM-dd HH:mm:ss"
                :clearable="true"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="操作用户:">
              <el-input clearable v-model="where.yhm" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="操作模块:">
              <el-input clearable v-model="where.czsjb" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :span="5">
            <el-form-item label="操作功能:">
              <el-input clearable v-model="where.czms" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="操作单据:">
              <el-input clearable v-model="where.djbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="辅助参考信息:">
              <el-input clearable v-model="where.zy" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <div class="ele-form-actions">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload" @done="done">查询 </el-button>
              <el-button @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        size="mini"
        :pageSizes="[20, 40, 60]"
        :pageSize="20"
        :toolkit="null"
        :toolbar="false"
      >
        <!-- class="content" -->
      </ele-pro-table>
    </el-card>
  </div>
</template>

<script>
  import { listData } from '@/api/base/othetable';
  export default {
    name: 'oprtlog',
    components: {},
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
            prop: 'yhm',
            label: '操作用户',
            showOverflowTooltip: true,
            minWidth: 40
          },
          {
            prop: 'czsj',
            label: '操作时间',
            showOverflowTooltip: true,
            minWidth: 60,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'czsjb',
            label: '操作模块',
            showOverflowTooltip: true,
            minWidth: 40
          },
          {
            prop: 'czms',
            label: '操作功能',
            showOverflowTooltip: true,
            minWidth: 40
          },
          {
            prop: 'djbh',
            label: '操作单据',
            showOverflowTooltip: true,
            minWidth: 40
          },
          {
            prop: 'zy',
            label: '辅助参考信息',
            showOverflowTooltip: false,
            minWidth: 300
          }
        ],
        // 表格搜索条件
        where: {},
        datasource: []
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listData({ ...where, fildes: this.createFilds().toString(), page, limit, table: 'sys_log', key: 'czsj DESC,AutoID' });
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
      done(res) {
        this.datasource = res.data;
      },
      query() {
        this.$refs.table.reload({ where: this.where });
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
      }
    }
  };
</script>

<style>
  .content tr:hover > td {
    background-color: #00ff7f !important;
  }
</style>

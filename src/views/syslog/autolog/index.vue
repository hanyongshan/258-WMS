<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="80px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="4">
          <el-col :span="8">
            <el-form-item label="记录时间:">
              <el-date-picker
                v-model="where.log_time"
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
            <el-form-item label="日志类型:">
              <el-input clearable v-model="where.log_type" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="请求消息:">
              <el-input clearable v-model="where.log_post_message" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="4">
          <el-col :span="8">
            <el-form-item label="日志消息:">
              <el-input clearable v-model="where.log_message" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :span="3">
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
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        highlight-current-row
        size="mini"
        :toolkit="null"
        :toolbar="false"
        :pageSize="20"
        :where="where"
        class="contentauto"
      >
        <!-- 操作列 -->
        <!-- <template slot="action" slot-scope="{row}">
          <el-link
            type="success"
            :underline="false"
            icon="el-icon-refresh"
            @click="updateIFSTS(row)"
          >重试</el-link>
        </template> -->
      </ele-pro-table>
    </el-card>
  </div>
</template>

<script>
  import { listData } from '@/api/base/othetable';
  import { updateIFSTOWMS } from '@/api/log/aotolog';
  export default {
    name: 'autolog',
    components: {},
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 80,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'log_time',
            label: '记录时间',
            showOverflowTooltip: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'log_type',
            label: '日志类型',
            showOverflowTooltip: true
          },
          {
            prop: 'log_post_message',
            label: '请求消息'
          },
          {
            prop: 'log_message',
            label: '日志消息'
          }
          // {
          //   columnKey: 'action',
          //   label: '操作',
          //   width: 130,
          //   align: 'center',
          //   resizable: false,
          //   slot: 'action',
          //   fixed: "right"
          // }
        ],
        where: {},
        datasource: []
      };
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listData({ ...where, fildes: this.createFilds().toString() + ',log_id', page, limit, table: 'mes_log', key: 'log_id' });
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
      updateIFSTS(row) {
        const loading = this.$loading({ lock: true });
        updateIFSTOWMS(row)
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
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
      }
    }
  };
</script>

<style>
  .contentauto tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

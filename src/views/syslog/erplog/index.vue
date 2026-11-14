<template>
  <div class="log">
    <el-card shadow="never" style="margin-top: 15px">
      <el-row :gutter="20">
        <el-col :span="4">
          <div class="grid-content">
            <el-date-picker v-model="selectDay" type="date" placeholder="选择日期" @change="dataSearch" value-format="yyyy-MM-dd"> </el-date-picker>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content">
            <el-time-picker v-model="startTime" placeholder="开始时间" value-format="HH:mm:ss"> </el-time-picker>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="grid-content">
            <el-time-picker v-model="endTime" placeholder="结束时间" value-format="HH:mm:ss"> </el-time-picker>
          </div>
        </el-col>
        <el-col :span="6">
          <div class="grid-content">
            <el-input v-model="serchcontent" placeholder="内容" prefix-icon="el-icon-search"></el-input>
          </div>
        </el-col>
        <el-col :span="3">
          <div class="grid-content">
            <el-input v-model="serchsize" oninput="value=value.replace(/^\.+|[^\d.]/g,'')" placeholder="限定文件大小" prefix-icon="el-icon-search"></el-input>
          </div>
        </el-col>
        <el-col :span="3">
          <div class="grid-content">
            <el-button type="primary" icon="el-icon-search" @click="getLogByDay">查询</el-button>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="20">
          <div>
            <span class="right-menu-item2"> {{ filename }}</span>
          </div>
        </el-col>
        <el-col :span="4">
          <div>
            <span class="right-menu-item1">文件大小:{{ filesize }} KB</span>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <div>
            <el-input type="textarea" spellcheck="false" placeholder="日志内容" :autosize="{ minRows: 39, maxRows: 39 }" v-model.lazy="textarea"> </el-input>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script>
  import { listERPlog } from '@/api/log/erplog';
  export default {
    data() {
      return {
        selectDay: undefined,
        startTime: undefined,
        endTime: undefined,
        textarea: '',
        serchcontent: undefined,
        filesize: undefined,
        filename: undefined,
        serchsize: '1'
      };
    },
    created() {
      this.initData({});
    },
    methods: {
      dataSearch() {
        this.getLogByDay();
      },
      async initData() {
        //获取当前时间
        var now = new Date();
        var monthn = now.getMonth() + 1;
        var yearn = now.getFullYear();
        var dayn = now.getDate();
        this.selectDay = yearn + '-' + monthn + '-' + dayn;
        this.getLogByDay();
      },
      async getLogByDay() {
        if (this.selectDay == undefined) {
          return;
        }
        let str = '';
        if (this.startTime != undefined) {
          str += '>[' + this.startTime;
        }
        if (this.endTime != undefined) {
          str += '<[' + this.endTime;
        }
        if (this.serchcontent != undefined) {
          str += ' ' + this.serchcontent;
        }
        listERPlog({
          selectDay: this.selectDay,
          searchString: str,
          limit: this.serchsize,
          opr: '-3'
        })
          .then((data) => {
            if (data != null) {
              this.textarea = data[1];
              this.filename = data[0];
              this.filesize = data[2];
            }
          })
          .catch((e) => {
            this.authLoading = false;
            this.$message.error(e.message);
          });
      }
    }
  };
</script>
<style>
  .log {
    background-color: #ffffff;
  }

  .el-row {
    /* margin-top: 15px; */
    margin-bottom: 20px;

    /* &:last-child {
      margin-bottom: 0;
    } */
  }

  .el-col {
    border-radius: 4px;
  }

  .bg-purple-dark {
    background: #99a9bf;
  }

  .bg-purple {
    background: #d3dce6;
  }

  .bg-purple-light {
    background: #e5e9f2;
  }

  .grid-content {
    border-radius: 4px;
    min-height: 36px;
  }

  .row-bg {
    padding: 10px 0;
    background-color: #f9fafc;
  }

  .right-menu-item1 {
    display: inline-block;
    padding: 0 8px;
    height: 100%;
    font-size: 18px;
    color: #0055ff;
    vertical-align: text-bottom;
  }

  .right-menu-item2 {
    display: inline-block;
    padding: 0 8px;
    height: 100%;
    font-size: 20px;
    font-family: 'arial black';
    color: #000000;
    vertical-align: text-bottom;
  }
</style>

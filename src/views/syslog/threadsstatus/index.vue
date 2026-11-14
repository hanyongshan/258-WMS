<template>
  <div class="log">
    <el-card shadow="never" style="margin-top: 15px">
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
  import { getThreadsStatus } from '@/api/log/threadsstatus';
  export default {
    data() {
      return {
        textarea: ''
      };
    },
    created() {
      this.initData({});
    },
    methods: {
      async initData() {
        this.getLog();
      },
      getLog() {
        getThreadsStatus({})
          .then((data) => {
            this.textarea = data;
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
</style>

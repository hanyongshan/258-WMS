<template>
    <div>
      <el-button size="small"  >
	      <a :href="this.webUrl" target="_blank" style="text-decoration: none">查看出入库操作文档</a>
      </el-button>

    </div>
</template>

<script>
export default {
      name:'pdf',
      data() {
        return {
          webUrl:'https://e5yqtyf1xv.feishu.cn/file/OplTbbf18o3v3WxX7ZgcAcH2nZd'
        }
      },
      methods: {
      },
}
</script>

<style>

</style>
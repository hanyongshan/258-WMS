<template>
  <div>
    <el-upload
      action=""
      class="avatar-uploader"
      :before-upload="beforeUpload"
      :on-remove="handleRemove"
      :on-success="handleUploadSuccess"
      :on-exceed="handleExceed"
      :http-request="selectPicUpload"
      :on-change="onChangeUpload"
      :auto-upload="false"
      :show-file-list="false"
    >
      <!-- accept=".jpg" -->
      <img v-if="imageUrl" :src="imageUrl" class="avatar" />
      <i v-else class="el-icon-plus avatar-uploader-icon"></i>
    </el-upload>
    <!-- <img width="85px" height="85px" :src="iconVal" class="avatar"> -->
  </div>
</template>
<script>
  // import {getToken} from '@/utils/auth'
  // import {del} from '@/api/system/file'

  export default {
    name: 'SingleUpload',
    props: {
      value: String
    },
    data() {
      return {
        iconVal: undefined,
        // headers: {authorization:  getToken()},
        // uploadAction: process.env.VUE_APP_BASE_API + '/youlai-admin/api/v1/files',
        uploadAction: process.env.VUE_APP_BASE_API + '/wms/servlet/files/list11',
        dialogVisible: false
      };
    },
    computed: {
      imageUrl: {
        get() {
          return this.value;
        }
      }
    },
    methods: {
      emitInput(val) {
        this.$emit('input', val);
      },
      handleRemove(file, fileList) {
        // del(file.url)
        this.emitInput(fileList);
      },
      beforeUpload(file) {
        const isJPG = file.type === 'image/jpeg';
        const isJPG2 = file.type === 'image/jpg';
        const isPNG = file.type === 'image/png';
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isJPG && !isJPG2 && !isPNG) {
          this.$message.warning('只支持jpg或png格式图片11111');
        }
        if (!isLt5M) {
          this.$message.warning('请上传5MB以内的图片!1111');
        }
        return (isJPG || isJPG2 || isPNG) && isLt5M;
      },
      handleUploadSuccess(response) {
        let url = response.data;
        this.imageUrl = url;
        this.emitInput(url);
      },
      handleExceed() {
        this.$message({
          message: '最多只能上传' + this.maxCount + '张图片',
          type: 'warning',
          duration: 1000
        });
      },
      selectPicUpload(file) {
        // let fd = new FormData();  //参数的格式是formData格式的
        // fd.append('file',file); //参数
        console.log(file);
        // console.log(fd.file)
        // add(file).then(response => {

        // })
      },
      onChangeUpload(file) {
        // console.log(file.raw.name) //文件名称
        // console.log(file.raw.type) //文件类型
        let fileType = file.raw.type;
        const isLt10M = file.size / 1024 / 1024 < 10;
        const isJPG = fileType === 'image/jpeg';
        const isJPG2 = fileType === 'image/jpg';
        const isPNG = fileType === 'image/png';
        const isGIF = fileType === 'image/gif';
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isJPG && !isJPG2 && !isPNG && !isGIF) {
          this.$message.warning('只支持jpg或png格式图片');
          return false;
        }
        if (!isLt5M) {
          this.$message.warning('请上传5MB以内的图片!');
          return false;
        }
        if (!isLt10M) {
          this.$message.warning('上传文件大小不能超过 10MB!');
          return false;
        }
        this.getBase64(file.raw).then((res) => {
          this.iconVal = res;
          this.imageUrl = res;
          this.emitInput(res);
          // console.log(res)
          //二进制数组转换
          //   var bytes = window.atob(res.split(",")[1]);        //去掉url的头，并转换为byte
          //   //处理异常,将ascii码小于0的转换为大于0
          //   var ab = new ArrayBuffer(bytes.length);
          //  var ia = new Uint8Array(ab);
          //  for (var i = 0; i < bytes.length; i++) {
          //     ia[i] = bytes.charCodeAt(i);
          // }
          // console.log("ia", ia)
          // add(JSON.stringify({'name':file.raw.name,'data':res})).then(response => { })
        });
      },
      getBase64(file) {
        return new Promise(function (resolve, reject) {
          let reader = new FileReader();
          let imgResult = '';
          reader.readAsDataURL(file);
          reader.onload = function () {
            imgResult = reader.result;
          };
          reader.onerror = function (error) {
            reject(error);
          };
          reader.onloadend = function () {
            resolve(imgResult);
          };
        });
      }
    }
  };
</script>
<style>
  .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .avatar-uploader .el-upload:hover {
    border-color: #409eff;
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 148px;
    height: 148px;
    line-height: 146px;
    text-align: center;
  }

  .avatar {
    width: 148px;
    height: 148px;
    display: block;
  }
</style>

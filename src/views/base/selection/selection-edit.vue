<!-- 仓库编辑弹窗 -->
<template>
  <el-dialog :title="isUpdate ? '修改选择输入项' : '添加选择输入项'" :visible="visible" width="400px" :destroy-on-close="true" :lock-scroll="false" @update:visible="updateVisible">
    <el-form :model="form" ref="form" :rules="rules" label-width="82px">
      <el-form-item label="数据类别:" label-width="100px" prop="sbm">
        <el-input :maxlength="40" v-model="form.sbm" placeholder="请输入数据类别" clearable />
      </el-form-item>
      <el-form-item label="选择项名称:" label-width="100px" prop="xx">
        <el-input :maxlength="20" v-model="form.xx" placeholder="请输入选择项名称" clearable />
      </el-form-item>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消 </el-button>
      <el-button type="primary" @click="save" :loading="loading">保存 </el-button>
    </div>
  </el-dialog>
</template>

<script>
  export default {
    name: 'SelectionEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data),
        // 表单验证规则
        rules: {
          sbm: [{ required: true, message: '请输入数据类别', trigger: 'blur' }],
          xx: [{ required: true, message: '请输入选择项名称', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign({}, this.data);
          this.isUpdate = true;
        } else {
          this.form = {};
          this.isUpdate = false;
        }
      }
    },
    methods: {
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.loading = true;
            if (this.isUpdate) {
              this.$http
                .post('/selection/edit', this.form)
                .then((res) => {
                  this.loading = false;
                  if (res.data.state === 1) {
                    this.$message.success(res.data.msg);
                    if (!this.isUpdate) {
                      this.form = {};
                    }
                    this.updateVisible(false);
                    this.$emit('done');
                  } else {
                    this.$message.error(res.data.msg);
                  }
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            } else {
              this.$http
                .post('/selection/add', this.form)
                .then((res) => {
                  this.loading = false;
                  if (res.data.state === 1) {
                    this.$message.success(res.data.msg);
                    if (!this.isUpdate) {
                      this.form = {};
                    }
                    this.updateVisible(false);
                    this.$emit('done');
                  } else {
                    this.$message.error(res.data.msg);
                  }
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            }
          } else {
            return false;
          }
        });
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

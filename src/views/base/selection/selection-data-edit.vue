<!-- 字典项编辑弹窗 -->
<template>
  <el-dialog :title="isUpdate ? '修改选择项名称' : '添加选择项名称'" :visible="visible" width="440px" :destroy-on-close="true" :lock-scroll="false" @update:visible="updateVisible">
    <el-form :model="form" ref="form" :rules="rules" label-width="96px">
      <el-form-item label="选择项名称:" prop="xx">
        <el-input :maxlength="20" v-model="form.xx" placeholder="请输入选择项名称" clearable />
      </el-form-item>
      <el-form-item label="启用状态:" prop="sfyx">
        <el-select clearable class="ele-block" v-model="form.sfyx" placeholder="请选择启用状态">
          <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
        </el-select>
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
    name: 'SelectionDataEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      dictId: String,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data, { sfyx: 1 }),
        // 表单验证规则
        rules: {
          xx: [{ required: true, message: '请输入选择项名称', trigger: 'blur' }],
          sfyx: [{ required: true, message: '请选择启用状态', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,
        statusList: [
          { status: 0, name: '禁用' },
          { status: 1, name: '启用' }
        ]
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign({}, this.data);
          this.isUpdate = true;
        } else {
          this.form = { sfyx: 1 };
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
                .post(
                  '/selection/edit',
                  Object.assign({}, this.form, {
                    sbm: this.dictId
                  })
                )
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
                .post(
                  '/selection/add',
                  Object.assign({}, this.form, {
                    sbm: this.dictId
                  })
                )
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

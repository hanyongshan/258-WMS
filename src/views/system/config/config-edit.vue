<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="440px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改系统配置' : '添加系统配置'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-form-item label="配置项名称:" prop="pzsm">
        <el-input disabled v-model="form.pzsm" :rows="3" type="textarea" />
      </el-form-item>
      <el-form-item label="当前值:" prop="dqz">
        <el-input v-model="form.dqz" placeholder="请输入当前值" clearable :rows="3" type="textarea" />
      </el-form-item>
      <el-form-item label="备注:" prop="bz">
        <el-input disabled v-model="form.bz" :rows="3" type="textarea" />
      </el-form-item>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { maintainOtherTable } from '@/api/base/othetable';
  export default {
    name: 'ConfigEdit',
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
          dqz: [{ required: true, message: '请输入当前值', trigger: 'blur' }]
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
              Object.assign(this.form, { table: 'sys_config', key: 'ID_pzx', opr: '2' });
              this.$delete(this.form, 'total');
              maintainOtherTable(this.form)
                .then((data) => {
                  this.loading = false;
                  this.$message({ type: 'success', message: data });
                  if (!this.isUpdate) {
                    this.form = {};
                  }
                  this.updateVisible(false);
                  this.$emit('done');
                })
                .catch((e) => {
                  this.authLoading = false;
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

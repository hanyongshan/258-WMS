<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改供应商资料' : '添加供应商资料'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="代码:" prop="dm">
            <el-input clearable v-model="form.dm" placeholder="请输入代码" :disabled="isUpdate" />
          </el-form-item>

          <el-form-item label="名称:" prop="mc">
            <el-input type="textarea" :rows="3" clearable v-model="form.mc" placeholder="请输入名称" />
          </el-form-item>

          <el-form-item label="是否启用:" prop="sfyx">
            <el-select clearable class="ele-block" v-model="form.sfyx" placeholder="请选择状态">
              <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>

          <el-form-item label="备注:" prop="bz">
            <el-input type="textarea" :rows="3" clearable v-model="form.bz" placeholder="请输入备注" />
          </el-form-item>
        </el-col>

        <el-col :sm="12">
          <el-form-item label="联系人:" label-width="120px" prop="lxr">
            <el-input clearable v-model="form.lxr" placeholder="请输入联系人" />
          </el-form-item>

          <el-form-item label="通讯地址:" label-width="120px" prop="txdz">
            <el-input type="textarea" :rows="3" clearable v-model="form.txdz" placeholder="请输入通讯地址" />
          </el-form-item>

          <el-form-item label="联系电话:" label-width="120px" prop="lxdh">
            <el-input clearable v-model="form.lxdh" placeholder="请输入联系电话" />
          </el-form-item>
        </el-col>
      </el-row>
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
    name: 'SupplierEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data, { sfyx: '1' }),
        // 表单验证规则
        rules: {
          dm: [{ required: true, message: '请输入代码', trigger: 'blur' }],
          mc: [{ required: true, message: '请输入名称', trigger: 'blur' }],
          sfyx: [{ required: true, message: '请选择状态', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,
        // 角色列表
        statusList: [
          { status: '0', name: '禁用' },
          { status: '1', name: '启用' }
        ]
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign({}, this.data);
          this.isUpdate = true;
        } else {
          this.form = { sfyx: '1' };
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
              Object.assign(this.form, { table: 'gysxx', key: 'dm', opr: '2' });
              this.$delete(this.form, 'total');
              maintainOtherTable(this.form)
                .then((res) => {
                  this.loading = false;
                  this.$message({ type: 'success', message: res });
                  if (!this.isUpdate) {
                    this.form = {};
                  }
                  this.updateVisible(false);
                  this.$emit('done');
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            } else {
              Object.assign(this.form, { table: 'gysxx', key: 'dm', opr: '1' });
              maintainOtherTable(this.form)
                .then((res) => {
                  this.loading = false;
                  this.$message({ type: 'success', message: res });
                  if (!this.isUpdate) {
                    this.form = {};
                  }
                  this.updateVisible(false);
                  this.$emit('done');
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

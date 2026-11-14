<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="680px"
    :visible="visible"
    :close-on-click-modal="false"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改人员' : '添加人员'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="所属部门:">
            <org-select
              :data="organizationList"
              placeholder="请选择所属部门"
              v-model="form.organizationId"
            />
          </el-form-item>
          <el-form-item label="工号:" prop="rygh">
            <el-input
              clearable
              :maxlength="20"
              :disabled="isUpdate"
              v-model="form.rygh"
              placeholder="请输入账号"
            />
          </el-form-item>
          <el-form-item label="用户名:" prop="ryxm">
            <el-input
              clearable
              :maxlength="20"
              v-model="form.ryxm"
              placeholder="请输入用户名"
            />
          </el-form-item>
          <el-form-item label="性别:" prop="gender">
            <el-select
              clearable
              class="ele-block"
              v-model="form.gender"
              placeholder="请选择性别"
            >
              <el-option label="男" value="1" />
              <el-option label="女" value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="手机号:" prop="phone">
            <el-input
              clearable
              :maxlength="11"
              v-model="form.phone"
              placeholder="请输入手机号"
            />
          </el-form-item>
          <el-form-item label="邮箱:" prop="email">
            <el-input
              clearable
              :maxlength="100"
              v-model="form.email"
              placeholder="请输入邮箱"
            />
          </el-form-item>
          <el-form-item label="个人简介:">
            <el-input
              :rows="4"
              type="textarea"
              :maxlength="200"
              v-model="form.bz"
              placeholder="请输入个人简介"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">
        保存
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { emailReg, phoneReg } from 'ele-admin/packages/utils/validate';
  import OrgSelect from './org-select';
  // import { checkExistence } from '@/api/system/user';
  import { maintainOtherTable } from '@/api/base/othetable';
  const DEFAULT_FORM = {
    rygh: null,
    organizationId: null,
    ryxm: '',
    gender: null,
    email: '',
    phone: '',
    bz: ''
  };

  export default {
    name: 'OrgUserEdit',
    components: { OrgSelect },
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      // 全部机构
      organizationList: Array,
      // 机构id
      organizationId: String
    },
    data() {
      return {
        // 表单数据
        form: { ...DEFAULT_FORM },
        // 表单验证规则
        rules: {
          rygh: [
            {
              required: true,
              trigger: 'blur',
               message: '请输入用户账号',
            }
          ],
          ryxm: [
            {
              required: true,
              message: '请输入用户名',
              trigger: 'blur'
            }
          ],
          gender: [
            {
              required: true,
              message: '请选择性别',
              trigger: 'blur'
            }
          ],
          email: [
            {
              pattern: emailReg,
              message: '邮箱格式不正确',
              trigger: 'blur'
            }
          ],
          phone: [
            {
              pattern: phoneReg,
              message: '手机号格式不正确',
              trigger: 'blur'
            }
          ]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false
      };
    },
    methods: {
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (!valid) {
            return false;
          }
          this.loading = true;
            let opr = this.isUpdate
            ? '2'
            : '1';
          const data = {
            ...this.form,
            'table': 'ryxx',
            'key': 'rygh',
            'opr':opr,
          };
          maintainOtherTable(data)
            .then((msg) => {
              this.loading = false;
              this.$message.success(msg);
              this.updateVisible(false);
              this.$emit('done');
            })
            .catch((e) => {
              this.loading = false;
              this.$message.error(e.message);
            });
        });
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    },
    watch: {
      visible(visible) {
        if (visible) {
          if (this.data) {
            this.$util.assignObject(this.form, {
              ...this.data,
            });
            this.form.organizationId = this.organizationId;
            this.isUpdate = true;
          } else {
            this.form.organizationId = this.organizationId;
            this.isUpdate = false;
          }
          console.log('this.form',this.form)
          console.log('this.data',this.data)
        } else {
          this.$refs['form'].clearValidate();
          this.form = { ...DEFAULT_FORM };
        }
      }
    }
  };
</script>

<style scoped></style>

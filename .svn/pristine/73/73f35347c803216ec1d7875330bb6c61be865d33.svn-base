<!-- 字典编辑弹窗 -->
<template>
  <ele-modal
    width="460px"
    :visible="visible"
    :close-on-click-modal="false"
    :title="isUpdate ? '修改配套项' : '添加配套项'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-form-item label="名称:" prop="mc">
        <el-input
          clearable
          :maxlength="20"
          v-model="form.mc"
          placeholder="请输入名称"
        />
      </el-form-item>
      <el-form-item label="代码:" prop="dm">
        <el-input
          clearable
          :maxlength="20"
          v-model="form.dm"
          placeholder="请输入代码"
          :disabled ="isUpdate"
        />
      </el-form-item>
      <el-form-item label="排序号:" prop="sx">
        <el-input-number
          :min="1"
          :max="9999"
          v-model="form.sx"
          controls-position="right"
          placeholder="请输入排序号"
          class="ele-fluid ele-text-left"
        />
      </el-form-item>
    </el-form>
    <template v-slot:footer>
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">
        保存
      </el-button>
    </template>
  </ele-modal>
</template>

<script>
  import {maintainOtherTable} from '@/api/base/othetable/index';

  export default {
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      const defaultForm = {
        dm: null,
        mc: '',
        sx: null,
      };
      return {
        defaultForm,
        // 表单数据
        form: { ...defaultForm },
        // 表单验证规则
        rules: {
          mc: [
            {
              required: true,
              message: '请输入名称',
              trigger: 'blur'
            }
          ],
          dm: [
            {
              required: true,
              message: '请输入代码',
              trigger: 'blur'
            }
          ],
          sx: [
            {
              required: true,
              message: '请输入排序号',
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
        this.$refs.form.validate((valid) => {
          if (!valid) {
            return false;
          }
          this.loading = true;
          this.form.opr = this.isUpdate ? '2' : '1';
          this.form.table = 'ptxx_mast'
          this.form.key ='dm'
          maintainOtherTable(this.form)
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
            this.$util.assignObject(this.form, this.data);
            this.isUpdate = true;
          } else {
            this.isUpdate = false;
          }
        } else {
          this.$refs.form.clearValidate();
          this.form = { ...this.defaultForm };
        }
      }
    }
  };
</script>

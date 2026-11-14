<!-- 字典项编辑弹窗 -->
<template>
  <el-dialog
    :title="isUpdate ? '记录盘点结果' : '添加字典项'"
    :visible="visible"
    width="440px"
    :destroy-on-close="true"
    :lock-scroll="false"
    @update:visible="updateVisible"
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="96px">
      <el-form-item label="原库存数:">
        <el-input-number
          :maxlength="20"
          :disabled="true"
          v-model="form.ykcs"
          clearable
          class="ele-fluid ele-text-left"
        />
      </el-form-item>

      <el-form-item label="实际数:" prop="sjsl">
        <el-popover
          placement="top-start"
          title="温馨提示"
          width="200"
          trigger="hover"
          content="如果账面和实际没有差异，可以不做记录"
        >
          <el-input-number
            :maxlength="20"
            @input="onSearch"
            :min="0"
            :max="999999999"
            slot="reference"
            v-model="form.sjsl"
            clearable
            class="ele-fluid ele-text-left"
          />
        </el-popover>
      </el-form-item>
      <el-form-item label="盈亏数:">
        <el-input-number
          :maxlength="20"
          :disabled="true"
          v-model="form.yk"
          clearable
          class="ele-fluid ele-text-left"
        />
      </el-form-item>
      <el-form-item label="备注:">
        <el-input
          v-model="form.bz"
          placeholder="请输入备注"
          :rows="4"
          :maxlength="200"
          type="textarea"
        />
      </el-form-item>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消 </el-button>
      <el-button type="primary" @click="save" :loading="loading"
        >保存
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { updateOperatedata } from '@/api/operate/other';
  export default {
    name: 'WareDictDataEdit',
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
          sjsl: [
            // {required: true, message: '请输入实际数', trigger: 'blur'}
          ]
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
      onSearch() {
        this.form.yk = this.form.ykcs - this.form.sjsl;
      },
      save() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.loading = true;
            updateOperatedata(this.form)
              .then((data) => {
                this.$message({ type: 'success', message: data.message });
                this.updateVisible(false);
                this.$emit('done');
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
                // loading.close();
              });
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

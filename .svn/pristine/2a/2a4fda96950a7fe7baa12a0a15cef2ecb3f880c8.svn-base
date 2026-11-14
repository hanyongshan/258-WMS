<!-- 仓库编辑弹窗 -->
<template>
  <el-dialog
    :title="isUpdate ? '修改仓库' : '添加仓库'"
    :visible="visible"
    width="440px"
    :destroy-on-close="true"
    :lock-scroll="false"
    @update:visible="updateVisible"
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="82px">
      <el-form-item label="仓库名称:" prop="mc">
        <el-input :maxlength="20" v-model="form.mc" placeholder="请输入仓库名称" clearable />
      </el-form-item>
      <el-form-item label="仓库代码:" prop="dm">
        <el-input
          :maxlength="20"
          :disabled="isUpdate"
          v-model="form.dm"
          placeholder="请输入仓库代码"
          clearable
        />
      </el-form-item>
      <el-form-item label="是否平库:" prop="sfpk">
        <el-select clearable class="ele-block" v-model="form.sfpk" placeholder="请选择仓库类型">
          <el-option
            v-for="item in statusList"
            :key="item.status"
            :label="item.name"
            :value="item.status"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="排信息:" prop="pxx">
        <el-input
          v-model="form.pxx"
          placeholder="请输入排信息"
          :rows="5"
          :maxlength="200"
          type="textarea"
        />
      </el-form-item>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" @click="save" :loading="loading">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { maintainOtherTable } from '@/api/base/othetable';
export default {
  name: "WareDictEdit",
  props: {
    // 弹窗是否打开
    visible: Boolean,
    // 修改回显的数据
    data: Object,
  },
  data() {
    return {
      // 表单数据
      form: Object.assign({}, this.data, { sfpk: '0' }),
      // 表单验证规则
      rules: {
        dictName: [
          { required: true, message: "请输入仓库名称", trigger: "blur" },
        ],
        dictCode: [
          { required: true, message: "请输入仓库代码", trigger: "blur" },
        ],
      },
      // 提交状态
      loading: false,
      // 是否是修改
      isUpdate: false,

      statusList: [
        { status: '1', name: "是" },
        { status: '0', name: "否" },
      ],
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
    },
  },
  methods: {
    /* 保存编辑 */
    save() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.loading = true;
          if (this.isUpdate) {
            Object.assign(this.form, { 'table': 'ckxx', 'key': 'dm', 'opr': '2' })
            this.$delete(this.form, 'total')
            maintainOtherTable(this.form)
              // updateWarhouse( this.form)
              .then((res) => {
                this.loading = false;
                this.$message.success(res);
                if (!this.isUpdate) {
                  this.form = {};
                }
                this.updateVisible(false);
                this.$emit("done");
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
              });
          } else {
            Object.assign(this.form, { 'table': 'ckxx', 'key': 'dm', 'opr': '1' })
            maintainOtherTable(this.form)
              // addWarhouse( this.form)
              .then((res) => {
                this.loading = false;
                this.$message.success(res);
                if (!this.isUpdate) {
                  this.form = {};
                }
                this.updateVisible(false);
                this.$emit("done");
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
      this.$emit("update:visible", value);
    },
  },
};
</script>

<style scoped>
</style>

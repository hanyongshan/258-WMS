<!-- 字典项编辑弹窗 -->
<template>
  <ele-modal width="460px" :visible="visible" :close-on-click-modal="false" :title="isUpdate ? '修改明细' : '添加明细'" @update:visible="updateVisible">
    <el-form :model="form" ref="form" :rules="rules" label-width="96px">
      <el-form-item label="物料信息" prop="cpbh">
        <el-input v-model="form.cpbh" :disabled="true" />
        <cpxx-select @change="setMXcpxx" ref="cpxx" v-if="!isUpdate"></cpxx-select>
      </el-form-item>
      <el-form-item label="物料名称:" prop="cpmc">
        <el-input clearable :maxlength="20" v-model="form.cpmc" :disabled="isUpdate" placeholder="请输入物料名称" />
      </el-form-item>
      <el-form-item label="数量:" prop="sl">
        <el-input-number :min="1" :max="9999" v-model="form.sl" placeholder="请输入数量" controls-position="right" class="ele-fluid ele-text-left" />
      </el-form-item>
    </el-form>
    <template v-slot:footer>
      <el-button @click="updateVisible(false)">取消 </el-button>
      <el-button type="primary" :loading="loading" @click="save"> 保存 </el-button>
    </template>
  </ele-modal>
</template>

<script>
  import cpxxSelect from '@/skcomponents/cpxx-select.vue';
  import { maintainOtherTable } from '@/api/base/othetable/index';
  export default {
    components: { cpxxSelect },
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      // 字典id
      dm: String
    },
    data() {
      const defaultForm = {
        dm: null,
        cpbh: '',
        cpmc: '',
        sl: ''
      };
      return {
        defaultForm,
        // 表单数据
        form: { ...defaultForm },
        // 表单验证规则
        rules: {
          cpbh: [
            {
              required: true,
              message: '请选择物料',
              trigger: 'blur'
            }
          ],
          cpmc: [
            {
              required: true,
              message: '请输入物料名称',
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
          this.form.table = 'ptxx_detl';
          this.form.key = 'dm,cpbh';
          this.form.dm = this.dm;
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
      },
      setMXcpxx(value) {
        if (value != null) {
          this.form.cpbh = value.cpbh;
          this.form.cpmc = value.cpmc;
          this.form.cpgg1 = value.cpgg1;
        } else {
          this.form.cpbh = undefined;
          this.form.cpmc = undefined;
          this.form.cpgg1 = undefined;
        }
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

<!-- 用户编辑弹窗 -->
<template>
  <el-dialog width="600px" :visible="visible" :lock-scroll="false" :destroy-on-close="true" custom-class="ele-dialog-form" :title="isUpdate ? '修改信息' : '添加信息'" @update:visible="updateVisible">
    <el-form label-width="120px" style="max-width: 540px">
      <el-form-item label="当前条码">
        <el-input v-model="form.tpbh" :maxlength="150" clearable />
      </el-form-item>
      <el-form-item label="前缀">
        <el-select v-model="form.szm" class="ele-fluid">
          <el-option value="T" label="T" />
          <el-option value="P" label="P" />
        </el-select>
      </el-form-item>
      <el-form-item label="数字长度">
        <div style="width: 100px">
          <el-input-number v-model="form.szcd" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
        </div>
      </el-form-item>
      <el-form-item label="起始-->结束">
        <div class="ele-cell">
          <div style="width: 100px; margin-right: 20px">
            <el-input-number v-model="form.qssz" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
          </div>
          <div style="width: 100px">
            <el-input-number v-model="form.jssz" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
          </div>
        </div>
      </el-form-item>
      <el-form-item label="打印份数">
        <div style="width: 100px">
          <el-input-number v-model="form.dyfs" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
        </div>
      </el-form-item>
      <el-form-item label="备注:">
        <el-input :rows="4" clearable type="textarea" :maxlength="200" v-model="form.bz" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">保存</el-button>
    </div>
  </el-dialog>
</template>
<script>
  import { maintianTpbhMould } from '@/api/cppdy/dygl';
  const DEFAULT_FORM = {
    tpbh: '',
    szm: 'T',
    szcd: 5,
    qssz: 1,
    jssz: 2,
    dyfs: 2,
    bz: '',
    id: 1
  };
  export default {
    name: 'tptmdyEdit',
    components: {},
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        // 表单数据
        form: { ...DEFAULT_FORM },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false
      };
    },

    watch: {
      data() {
        if (this.data) {
          this.form = this.$util.assignObject(this.form, this.data);
          this.isUpdate = true;
        } else {
          this.form = { ...DEFAULT_FORM };
          this.isUpdate = false;
        }
      }
    },
    methods: {
      /* 保存编辑 */
      save() {
        this.loading = true;
        if (this.isUpdate) {
          maintianTpbhMould({ ...this.form, table: 'tpdy', key: 'id', opr: '2' })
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
          maintianTpbhMould({ ...this.form, table: 'tpdy', key: 'id', opr: '1' })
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
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

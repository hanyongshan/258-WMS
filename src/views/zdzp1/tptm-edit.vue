<!-- 用户编辑弹窗 -->
<template>
  <el-dialog width="600px" :visible="visible" :lock-scroll="false" :destroy-on-close="true" custom-class="ele-dialog-form" :title="isUpdate ? '修改信息' : '添加信息'" @update:visible="updateVisible">
    <el-form label-width="120px" style="max-width: 540px">
      <!-- <el-form-item label="产品编号">
        <el-input v-model="form.cpbh" :maxlength="150" clearable />
      </el-form-item> -->
      <el-row :gutter="15">
        <el-col :span="50">
          <el-form-item label="物料编号" prop="cpbh">
            <el-input v-model="form.cpbh" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <cpxx-select @change="setMXcpxx" ref="cpxx"></cpxx-select>
        </el-col>
      </el-row>

      <el-form-item label="每托重量">
        <div style="width: 100px">
          <el-input v-model="form.sl" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
        </div>
      </el-form-item>

      <el-form-item label="单据类型">
        <el-select v-model="form.djlx" class="ele-fluid">
          <el-option value="半成品入库" label="半成品入库" />
          <el-option value="成品入库" label="成品入库" />
        </el-select>
      </el-form-item>

      <el-form-item label="物料批号">
        <div style="width: 100px">
          <el-input v-model="form.lpxx" size="mini" :min="1" :max="9999999" controls-position="right" class="ele-fluid" />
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
  import { maintainOtherTable } from '@/api/cprkgl/cprkgl';
  import cpxxSelect from '@/skcomponents/cpxx-select.vue';
  import { number } from 'mathjs';
  const DEFAULT_FORM = {
    cpbh: '',
    sl: number,
    bz: '',
    lpxx: 0,
    djlx: '半成品入库'
  };

  export default {
    name: 'tptmdyEdit',
    components: { cpxxSelect },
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
          maintainOtherTable({ ...this.form, table: 'zdzpsz', key: 'cpbh', opr: '2' })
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
          maintainOtherTable({ ...this.form, table: 'zdzpsz', key: 'zdzpbh', opr: '1' })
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
      },
      setMXcpxx(value) {
        if (value != null) {
          this.form.cpbh = value.cpbh;
          this.form.cpmc = value.cpmc;
          this.form.cpgg1 = value.cpgg1;
          this.form.jldw = value.jldw;
          this.form.jzl = value.jzl;
          this.form.wzlb = value.wzlb;
        } else {
          this.form.cpbh = undefined;
          this.form.cpmc = undefined;
          this.form.cpgg1 = undefined;
          this.form.jldw = undefined;
          this.form.jzl = undefined;
          this.form.wzlb = undefined;
        }
      }
    }
  };
</script>

<style scoped></style>

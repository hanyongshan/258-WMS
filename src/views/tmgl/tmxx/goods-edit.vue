<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="500px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改条码信息' : '添加条码信息'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" label-width="82px" :rules="rules">
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="产品编号:" prop="cpbh">
            <cpxx-select @change="setMXcpxx" ref="cpxx" :cpxxSelectdata="cpbh"></cpxx-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="产品名称:" prop="cpmc">
            <el-input clearable v-model="form.cpmc" placeholder="请输入产品名称" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="产品规格:" prop="cpgg1">
            <el-input clearable v-model="form.cpgg1" placeholder="请输入产品规格" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="产品型号:" prop="cpgg2">
            <el-input clearable v-model="form.cpgg2" placeholder="请输入产品描述" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="批次:" prop="lpxx">
            <el-input clearable v-model="form.lpxx" placeholder="请输入批次" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <!-- <el-col :sm="24">
          <el-form-item label="供应商:" prop="ghs">
            <ghs-select @change="setFormGhs" ref="ghs" :ghsSelectdata="ghs"></ghs-select>
          </el-form-item>
        </el-col> -->
        <el-col :sm="24">
          <el-form-item label="入库单号:" prop="ysdh">
            <el-input clearable v-model="form.ysdh" placeholder="请输入单号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="序列号:" prop="barcode">
            <el-input clearable v-model="form.barcode" placeholder="请输入序列号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="装箱数量:" prop="sl">
            <el-input clearable v-model="form.sl" placeholder="请输入数量" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="24">
          <el-form-item label="打印数量:" prop="dysl">
            <el-input clearable v-model="form.dysl" placeholder="请输入打印数量" />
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
  import { addCptmxx, updateCptmxx } from '@/api/tmgl/dygl';
  import cpxxSelect from './cpxx-select.vue';
  import ghsSelect from './ghs-select.vue';
  export default {
    name: 'CpxxEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      cpbh: String,
      ghs: String
    },
    components: { ghsSelect, cpxxSelect },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data, {
          cpbh: undefined,
          cpmc: undefined,
          cpgg1: undefined,
          cpgg2: undefined,
          barcode: undefined,
          jldw: undefined,
          jzl: undefined,
          wzlb: undefined,
          ghs: undefined
        }),
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,
        // 表单验证规则
        rules: {
          cpbh: [{ required: true, message: '请输入产品编号', trigger: 'blur' }],
          sl: [{ required: true, message: '请输入数量', trigger: 'blur' }],
          dysl: [{ required: true, message: '请输入打印数量', trigger: 'blur' }]
        }
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign({}, this.data);
          this.isUpdate = true;
        } else {
          this.cpbh = '';
          this.ghs = '';
          this.form = {};
          this.isUpdate = false;
        }
      }
    },
    methods: {
      setFormGhs(value) {
        if (value != null) {
          this.form.ghs = value.mc;
        } else {
          this.form.ghs = undefined;
        }
      },
      setMXcpxx(value) {
        if (value != null) {
          this.form.cpbh = value.cpbh;
          this.form.cpmc = value.cpmc;
          this.form.cpgg1 = value.cpgg1;
          this.form.cpgg2 = value.cpgg2;
          this.form.barcode = value.barcode;
          this.form.jldw = value.jldw;
          this.form.jzl = value.jzl;
          this.form.wzlb = value.wzlb;
        } else {
          this.form.cpbh = undefined;
          this.form.cpmc = undefined;
          this.form.cpgg1 = undefined;
          this.form.cpgg2 = undefined;
          this.form.barcode = undefined;
          this.form.jldw = undefined;
          this.form.jzl = undefined;
          this.form.wzlb = undefined;
        }
      },
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.loading = true;
            if (this.isUpdate) {
              updateCptmxx(this.form)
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
              addCptmxx(
                // this.form
                // Object.assign({}, this.form)
                { data: this.form }
              )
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
        console.log(value);
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

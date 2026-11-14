<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate?'修改资产资料':'添加资产资料'"
    @update:visible="updateVisible">
    <el-form
      ref="form"
      :model="form"
      :rules="rules"
      label-width="82px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="资产编号:" prop="asset_number">
            <el-input
              clearable
              v-model="form.asset_number"
              placeholder="请输入资产编号"
              :disabled="isUpdate"/>
          </el-form-item>

          <el-form-item label="设备名称:" prop="device_name">
            <el-input
              clearable
              v-model="form.device_name"
              placeholder="请输入设备名称"/>
          </el-form-item>

          <el-form-item label="设备型号:" prop="brand">
            <el-input
              clearable
              v-model="form.brand"
              placeholder="请输入设备型号"/>
          </el-form-item>

          <el-form-item label="使用人:" prop="username">
            <el-input
              clearable
              v-model="form.username"
              placeholder="请输入使用人"/>
          </el-form-item>

          <el-form-item label="部门:" prop="department">
            <el-select
              clearable
              class="ele-block"
              v-model="form.department"
              placeholder="请选择部门">
              <el-option
                v-for="item in bmxxList"
                :key="item.dm"
                :label="item.mc"
                :value="item.mc"/>
            </el-select>
          </el-form-item>

          <el-form-item label="登记日期:" prop="record_date">
              <el-date-picker
                type="date"
                class="ele-fluid"
                v-model="form.record_date"
                value-format="yyyy-MM-dd"
                format="yyyy 年 MM 月 dd 日"
                placeholder="请选择登记日期"
              />
          </el-form-item>

          <el-form-item label="设备价格:"  prop="price">
            <el-input
              clearable
              v-model="form.price"
              placeholder="请输入设备价格"/>
          </el-form-item>
        </el-col>


        <el-col :sm="12">
          <el-form-item label="显示器:" label-width="120px" prop="display">
            <el-input
              clearable
              v-model="form.display"
              placeholder="请输入显示器"/>
          </el-form-item>

          <el-form-item label="显卡:" label-width="120px"  prop="graphics_card">
            <el-input
              clearable
              v-model="form.graphics_card"
              placeholder="请输入显卡"/>
          </el-form-item>
          
          <el-form-item label="CPU:" label-width="120px"  prop="cpu">
            <el-input
              clearable
              v-model="form.cpu"
              placeholder="请输入CPU"/>
          </el-form-item>

          <el-form-item label="硬盘:" label-width="120px"  prop="hard_disk">
            <el-input
              clearable
              v-model="form.hard_disk"
              placeholder="请输入硬盘"/>
          </el-form-item>

          <el-form-item label="内存:" label-width="120px"  prop="internal_storage">
            <el-input
              clearable
              v-model="form.internal_storage"
              placeholder="请输入内存"/>
          </el-form-item>
          
          <el-form-item label="购买日期:" label-width="120px" prop="purchase_date">
              <el-date-picker
                type="date"
                class="ele-fluid"
                v-model="form.purchase_date"
                value-format="yyyy-MM-dd"
                format="yyyy 年 MM 月 dd 日"
                placeholder="请选择购买日期"
              />
          </el-form-item>

          <el-form-item label="二维码:" label-width="120px"  prop="qr_code">
            <el-input
              clearable
              v-model="form.qr_code"
              placeholder="请输入二维码"/>
          </el-form-item>

        </el-col>
      </el-row>
    </el-form>
    <div slot="footer">
      <el-button
        @click="updateVisible(false)">取消
      </el-button>
      <el-button
        type="primary"
        :loading="loading"
        @click="save">保存
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
import { addAssets,updateAssets } from "@/api/base/assets";
import {  listDepartment } from "@/api/base/department";
export default {
  name: 'AssetsEdit',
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
        asset_number: [
          {required: true, message: '请输入资产编号', trigger: 'blur'}
        ],
        device_name: [
          {required: true, message: '请输入设备名称', trigger: 'blur'}
        ],
        brand: [
          {required: true, message: '请选择设备型号', trigger: 'blur'}
        ]
      },
      // 提交状态
      loading: false,
      // 是否是修改
      isUpdate: false,
 
      bmxxList: []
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
  mounted() {
    this.queryBmxx();
  },
  
  methods: {
    /* 保存编辑 */
    save() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.loading = true;
          if(this.isUpdate){
           updateAssets(this.form).then(res => {
            this.loading = false;
           
              this.$message({type: 'success', message: res});
              if (!this.isUpdate) {
                this.form = {};
              }
              this.updateVisible(false);
              this.$emit('done');
          
          }).catch(e => {
            this.loading = false;
            this.$message.error(e.message);
          });
          }else{
           addAssets(this.form).then(res => {
            this.loading = false;
              this.$message({type: 'success', message: res});
              if (!this.isUpdate) {
              this.form = {};}
              this.updateVisible(false);
              this.$emit('done'); 
          }).catch(e => {
            this.loading = false;
            this.$message.error(e.message);
          });
          }
        } else {
          return false;
        }
      });
    },
    queryBmxx() {
    listDepartment({ page: 1})
        .then((res) => {
            this.bmxxList = res;
        })
        .catch((e) => {
          this.$message.error(e.message);
        });
    },
    /* 更新visible */
    updateVisible(value) {
      this.$emit('update:visible', value);
    }
  }
}
</script>

<style scoped>
</style>

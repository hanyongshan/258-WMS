<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改基础物料' : '添加基础物料'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="物料编号:" prop="cpbh">
            <el-input clearable v-model="form.cpbh" placeholder="请输入物料编号" :disabled="isUpdate" />
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="基本单位:" prop="jldw">
            <el-select clearable class="ele-block" v-model="form.jldw" placeholder="请选择基本单位">
              <el-option v-for="item in jldwList" :key="item.jldw" :label="item.name" :value="item.jldw" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="物料名称:" prop="cpmc">
            <el-input type="textarea" :rows="1" clearable v-model="form.cpmc" placeholder="请输入物料名称" />
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="件装数:">
            <el-input clearable v-model="form.jzl" placeholder="请输入件装数" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="规格:" prop="cpgg1">
            <el-input clearable v-model="form.cpgg1" placeholder="请输入物料规格" />
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="型号:" prop="cpgg2">
            <el-input clearable v-model="form.cpgg2" placeholder="请输入材质" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="物料状态:" prop="sfyx">
            <el-select clearable class="ele-block" v-model="form.sfyx" placeholder="请选择物料状态">
              <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="物料分类:" prop="wzlb">
            <wzlb-select v-model="form.wzlb"></wzlb-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="批次管理:" prop="flagLpxx">
            <el-select clearable class="ele-block" v-model="form.flagLpxx" placeholder="请选择批次状态">
              <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>
        </el-col>
        <!-- <el-col :sm="12">
          <el-form-item label="序号管理:" prop="flagSfmj">
            <el-select clearable class="ele-block" v-model="form.flagSfmj" placeholder="请选择序号状态">
              <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>
        </el-col> -->
      </el-row>
      <el-row :gutter="15">
        <!-- <el-col :sm="12">
          <el-form-item label="图号:"  prop="cpgg3">
            <el-input clearable v-model="form.cpgg3" placeholder="请输入材质" />
          </el-form-item>
        </el-col> -->
        <el-col :sm="12">
          <el-form-item label="分区类别:" prop="cfkwFqsx">
            <fqlb-select v-model="form.cfkwFqsx"></fqlb-select>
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
  import { updateGoodsbase, addGoodsbase } from '@/api/base/goods';
  import WzlbSelect from '@/skcomponents/wzlb-select';
  import FqlbSelect from '@/skcomponents/fqlb-select.vue';
  export default {
    name: 'CpxxEdit',
    components: { WzlbSelect, FqlbSelect },
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data, {
          jzl: 1,
          sfyx: '1',
          flagLpxx: '1'
        }),
        // 表单验证规则
        rules: {
          cpbh: [{ required: true, message: '请输入物料编号', trigger: 'blur' }],
          jldw: [{ required: true, message: '请选择单位', trigger: 'blur' }],
          wzlb: [{ required: true, message: '请选择物料分类', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,
        // 角色列表
        statusList: [
          { status: '0', name: '禁用' },
          { status: '1', name: '启用' }
        ],
        jldwList: [
          { jldw: '件', name: '件' },
          { jldw: '个', name: '个' },
          { jldw: '公斤', name: '公斤' },
          { jldw: '包', name: '包' },
          { jldw: '升', name: '升' },
          { jldw: '卷', name: '卷' },
          { jldw: '双', name: '双' },
          { jldw: '台', name: '台' },
          { jldw: '吨', name: '吨' },
          { jldw: '套', name: '套' },
          { jldw: '张', name: '张' },
          { jldw: '把', name: '把' },
          { jldw: '支', name: '支' },
          { jldw: '根', name: '根' },
          { jldw: '桶', name: '桶' },
          { jldw: '米', name: '米' },
          { jldw: '箱', name: '箱' },
          { jldw: '瓶', name: '瓶' }
        ],
        batchopenList: [
          { batchopen: '0', name: '未启用' },
          { batchopen: '1', name: '启用' }
        ]
      };
    },
    watch: {
      data() {
        // console.log(this.data)
        if (this.data) {
          this.form = Object.assign({}, this.data);
          this.isUpdate = true;
        } else {
          this.form = { jzl: 1, sfyx: '1', flagLpxx: '1' };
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
              this.$delete(this.form, 'catetitle');
              this.$delete(this.form, 'dm');
              this.$delete(this.form, 'mc');
              updateGoodsbase(this.form)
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
              addGoodsbase(
                // this.form
                Object.assign({}, this.form, {
                  jzl: this.form.jzl || 1
                })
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
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

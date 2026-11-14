<!-- 字典项编辑弹窗 -->
<template>
  <el-dialog
    title="修改库位"
    :visible="visible"
    width="600px"
    :destroy-on-close="true"
    :lock-scroll="false"
    @update:visible="updateVisible"
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="120px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="库位号:" prop="kwbh">
            <el-input :maxlength="20" v-model="form.kwbh" placeholder="请输入库位号" clearable disabled />
          </el-form-item>
          <el-form-item label="排号:" prop="pai">
            <el-input :maxlength="4" v-model="form.pai" placeholder="请输入排号" clearable disabled />
          </el-form-item>
          <el-form-item label="列号:" prop="lie">
             <el-input :maxlength="4" v-model="form.lie" placeholder="请输入列号" clearable disabled />
          </el-form-item>
          <el-form-item label="层号:" prop="ceng">
            <el-input-number
              :min="1"
              :max="20"
              disabled
              v-model="form.ceng"
              placeholder="请输入列号"
              controls-position="right"
              class="ele-fluid ele-text-left"
            />
          </el-form-item>
          <el-form-item label="库位类型:" prop="xnkw">
            <el-select
              clearable
              disabled
              class="ele-block"
              v-model="form.xnkw"
              placeholder="请选择库位类型"
            >
              <el-option
                v-for="item in statusList"
                :key="item.status"
                :label="item.name"
                :value="item.status"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="托盘长度(mm):" prop="kfwpcd">
            <el-input-number
              :min="0"
              v-model="form.kfwpcd"
              placeholder="请输入长度"
              controls-position="right"
              class="ele-fluid ele-text-left"
            />
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="托盘号:" prop="tpbh">
            <el-input :maxlength="20" v-model="form.tpbh" placeholder="请输入托盘号" clearable />
          </el-form-item>
          <el-form-item label="托盘个数:" prop="托盘个数">
            <el-input-number
              :min="1"
              :max="999"
              v-model="form.托盘个数"
              placeholder="请输入托盘个数"
              controls-position="right"
              class="ele-fluid ele-text-left"
            />
          </el-form-item>
          <el-form-item label="货物高度(mm):" prop="kfwpgd">
            <el-input-number
              :min="0"
              v-model="form.kfwpgd"
              placeholder="请输入高度"
              controls-position="right"
              class="ele-fluid ele-text-left"
            />
          </el-form-item>
          <el-form-item label="货物重量(kg):" prop="kfwpzl">
            <el-input-number
              :min="0"
              v-model="form.kfwpzl"
              placeholder="请输入重量"
              controls-position="right"
              class="ele-fluid ele-text-left"
            />
          </el-form-item>
            <el-form-item label="库区标识:" prop="kqbs">
        <el-select
          clearable
          class="ele-block"
          v-model="form.kqbs"
          placeholder="请选择库区标识"
        >
          <el-option
            v-for="item in kqbsdata"
            :key="item.dm"
            :label="item.mc"
            :value="item.dm"
          />
        </el-select>
      </el-form-item>
        </el-col>
      </el-row>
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
  name: "KwjbxxEdit",
  props: {
    // 弹窗是否打开
    visible: Boolean,
    // 修改回显的数据
    data: Object,
    // 仓库id
    dictId: String,

    kqbsdata:Array
  },
  data() {
    return {
      // 表单数据
      form: Object.assign({}, this.data),
      // 表单验证规则
      rules: {
        kwbh: [
          { required: true, message: "请输入库位号", trigger: "blur" },
        ]
      },
      // 提交状态
      loading: false,
      // 是否是修改
      isUpdate: false,

      statusList: [
        { status: '0', name: "高架库位" },
        { status: '1', name: "虚拟库位" },
        // { status: 2, name: "借料库位" },
        // { status: 3, name: "备货库位" },
      ]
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
          Object.assign(this.form , {
            ckmc: this.dictId,
            'table': 'kwjbxx', 'key': 'kwbh', 'opr': '2'
          })
          this.$delete(this.form, 'total')
          maintainOtherTable(this.form)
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

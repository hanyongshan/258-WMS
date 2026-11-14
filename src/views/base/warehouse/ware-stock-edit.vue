<!-- 仓库编辑弹窗 -->
<template>
  <el-dialog
    title="安装库位"
    :visible="visible"
    width="400px"
    :destroy-on-close="true"
    :lock-scroll="false"
    custom-class="ele-dialog-form"
    @update:visible="updateVisible"
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="82px">
      <el-form-item label="排数:" prop="pai">
        <el-input
          :maxlength="4"
          v-model="form.pai"
          placeholder="请输入排号"
          clearable
        />
      </el-form-item>
      <el-form-item label="列数:" prop="lie">
            <el-input-number
              :min="1"
              :max="99"
              v-model="form.lie"
              placeholder="请输入列号"
              controls-position="right"
              class="ele-fluid ele-text-left"/>
      </el-form-item>
      <el-form-item label="层数:" prop="ceng">
            <el-input-number
              :min="1"
              :max="20"
              v-model="form.ceng"
              placeholder="请输入列号"
              controls-position="right"
              class="ele-fluid ele-text-left"/>
      </el-form-item>
      <el-form-item label="库位类型:" prop="xnkw">
        <el-select
          clearable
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
import { addStockAll } from "@/api/base/warehouse";
export default {
  name: "WareStockEdit",//安装库位功能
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
      form: Object.assign({}, this.data, { xnkw: 0,kqbs:'004'}),
      // 表单验证规则
      rules: {
        pai: [{ required: true, message: "请输入排号", trigger: "blur" }],
        lie: [{ required: true, message: "请输入列号", trigger: "blur" }],
        ceng: [{ required: true, message: "请输入层号", trigger: "blur" }],
      },
      // 提交状态
      loading: false,
      // 是否是修改
      isUpdate: false,

      statusList: [
        { status: 0, name: "高架库位" },
        { status: 1, name: "虚拟库位" },
        // { status: 2, name: "借料库位" },
        // { status: 3, name: "备货库位" },
      ]
    };
  },

  methods: {
    /* 保存编辑 */
    save() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.loading = true;
          addStockAll(
             Object.assign({}, this.form, {
              ckmc: this.dictId
            })
            ).then((res) => {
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
  }
};
</script>

<style scoped>
</style>

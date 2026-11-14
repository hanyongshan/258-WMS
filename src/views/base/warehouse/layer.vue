<!-- 仓库编辑弹窗 -->
<template>
  <el-dialog
    title="添加一层库位"
    :visible="visible"
    width="440px"
    :destroy-on-close="true"
    :lock-scroll="false"
    custom-class="ele-dialog-form"
    @update:visible="updateVisible"
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="120px">
      <el-form-item label="排号:" prop="pai">
        <el-input
          :maxlength="4"
          v-model="form.pai"
          placeholder="请输入排号"
          clearable
        />
      </el-form-item>
      <el-form-item label="列号:" prop="lie">
            <el-input-number
              :min="1"
              :max="99"
              v-model="form.lie"
              placeholder="请输入列号"
              controls-position="right"
              class="ele-fluid ele-text-left"/>
      </el-form-item>
      <el-form-item label="层号:" prop="ceng">
            <el-input-number
              :min="1"
              :max="20"
              v-model="form.ceng"
              placeholder="请输入列号"
              controls-position="right"
              class="ele-fluid ele-text-left"/>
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
      <el-form-item label="托盘长度(mm):" prop="kfwpcd">
            <el-input-number
              :min="0"
              v-model="form.kfwpcd"
              placeholder="请输入长度"
              controls-position="right"
              class="ele-fluid ele-text-left"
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
import { addStocklayer } from "@/api/base/warehouse";
export default {
  name: "WareLayerEdit",
  props: {
    // 弹窗是否打开
    visible: Boolean,
    dictId: String,
    kqbsdata:Array
  },
  data() {
    return {
      // 表单数据
      form: Object.assign({}, this.data, { xnkw: 1,kqbs:'004' , kfwpgd:0,kfwpzl:0,kfwpcd:0 }),
      // 表单验证规则
      rules: {
        pai: [{ required: true, message: "请输入排号", trigger: "blur" }],
        lie: [{ required: true, message: "请输入列号", trigger: "blur" }],
        ceng: [{ required: true, message: "请输入层号", trigger: "blur" }],
      },
      // 提交状态
      loading: false,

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
          addStocklayer(
             //this.form
             Object.assign({}, this.form, {
              ckmc: this.dictId
            })
             )
            .then((res) => {
              this.loading = false;
                this.$message.success(res);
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

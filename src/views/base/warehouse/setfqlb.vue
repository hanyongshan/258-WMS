<!-- 仓库编辑弹窗 -->
<template>
  <el-dialog
    title="设定分区类别"
    :visible="visible"
    width="440px"
    :destroy-on-close="true"
    :lock-scroll="false"
    custom-class="ele-dialog-form"
    @update:visible="updateVisible"
    open
  >
    <el-form :model="form" ref="form" :rules="rules" label-width="82px">
      <el-form-item label="排号:" prop="pai">
        <el-select
          :multiple="true"
          :clearable="true"
          v-model="form.pai"
          class="ele-block"
          placeholder="选择排号"
        >
          <el-option
            v-for="item in paiData"
            :key="item.dm"
            :value="item.dm"
            :label="item.mc"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="列号:" prop="lie">
        <el-select
          :multiple="true"
          :clearable="true"
          v-model="form.lie"
          class="ele-block"
          placeholder="选择排号"
        >
          <el-option
            v-for="item in lieData"
            :key="item.dm"
            :value="item.dm"
            :label="item.mc"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="层号:" prop="ceng">
        <el-select
          :multiple="true"
          :clearable="true"
          v-model="form.ceng"
          class="ele-block"
          placeholder="选择排号"
        >
          <el-option
            v-for="item in cengData"
            :key="item.dm"
            :value="item.dm"
            :label="item.mc"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="区域属性:" prop="qysx">
        <fqlb-select-vue v-model="form.qysx"></fqlb-select-vue>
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
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" @click="save" :loading="loading">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import fqlbSelectVue from "@/skcomponents/fqlb-select.vue";
import { listDmMc } from "@/api/common/simpleData";
import { addStockfq } from "@/api/base/warehouse";
export default {
  name: "WareLineEdit",
  components: { fqlbSelectVue },
  props: {
    // 弹窗是否打开
    visible: Boolean,
    dictId: String,
    kqbsdata:Array
  },
  data() {
    return {
      // 表单数据
      form: Object.assign({}, this.data),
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
      ],
      paiData: [],
      lieData: [],
      cengData: [],
    };
  },

  methods: {
    /* 保存编辑 */
    save() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.loading = true;
          addStockfq(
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
    loadData() {
      listDmMc({ 'table': 'kwjbxx', 'sbm': 'pai' }).then(response => {
        this.paiData = response
      })
      listDmMc({ 'table': 'kwjbxx', 'sbm': 'lie' }).then(response => {
        this.lieData = response
      })
      listDmMc({ 'table': 'kwjbxx', 'sbm': 'ceng' }).then(response => {
        this.cengData = response
      })
    },
    /* 更新visible */
    updateVisible(value) {
      this.$emit("update:visible", value);
    },
  },
  watch: {
    visible(visible) {
      if (visible) {
        this.loadData();
      }
      else {
        this.form = {}
      }
    },
  }
};
</script>

<style scoped>
</style>

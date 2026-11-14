<!-- 编辑弹窗 -->
<template>
  <el-dialog width="720px" :visible="visible" :close-on-click-modal="false" custom-class="ele-dialog-form" :title="message" @update:visible="updateVisible">
    <el-form ref="form" :model="form" :rules="rules" label-width="92px">
      <!-- <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="上级类别:">
            <ele-tree-select
              clearable
              v-model="form.gsdl"
              :data="menuList"
              label-key="mc"
              value-key="dm"
              default-expand-all
              placeholder="请选择上级类别"
            />
          </el-form-item>
        </el-col>
      </el-row> -->
      <div style="margin: 6px 0 28px 0">
        <el-divider />
      </div>
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="设定数值:" prop="sz">
            <el-input clearable v-model="form.sz" placeholder="请输入" :disabled="isUpdate" />
          </el-form-item>
          <!-- <el-form-item label="名称:" prop="mc">
            <el-input clearable v-model="form.mc" placeholder="请输入名称" />
          </el-form-item> -->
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
  import { maintainOtherTable2 } from '@/api/base/othetable';
  import { number } from 'echarts';
  const DEFAULT_FORM = {
    cpbh: undefined,
    gsdl: '',
    cpmc: undefined,
    sz: undefined
  };

  export default {
    name: 'WzlbEdit',
    components: {},

    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      // 上级菜单id
      parentId: String,
      // 全部菜单数据
      menuList: Array,
      isUpdate: Boolean
    },
    data() {
      return {
        message: '1',
        // 表单数据
        form: { ...DEFAULT_FORM },
        // 表单验证规则
        rules: {
          dm: [
            {
              required: true,
              message: '请输入代码',
              trigger: 'blur'
            }
          ]
        },
        //   mc: [
        //     {
        //       required: true,
        //       message: '请输入名称',
        //       trigger: 'blur'
        //     }
        //   ]
        // },
        // 提交状态
        loading: false
        // 是否是修改
        //isUpdate: false
      };
    },
    computed: {},
    // created:{

    // },
    methods: {
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (!valid) {
            return false;
          }
          this.loading = true;
          let opr = this.isUpdate ? '2' : '1';
          let sz = this.form.sz;
          const data = {
            ...this.form,
            gsdl: this.form.gsdl || '0',
            opr: opr,
            sz: sz,
            bj: this.message
          };
          // const saveOrUpdate = this.isUpdate ? updateMenu : addMenu;
          // saveOrUpdate(data)
          maintainOtherTable2(data)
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
      }
    },
    watch: {
      visible(visible) {
        if (visible) {
          if (this.data) {
            this.$util.assignObject(this.form, {
              ...this.data,
              gsdl: this.data.gsdl === '0' ? '' : this.data.gsdl ?? ''
            });
            this.isUpdate = true;
          } else {
            this.form.gsdl = this.parentId ?? '';
            this.isUpdate = false;
          }
        } else {
          this.$refs['form'].clearValidate();
          this.form = { ...DEFAULT_FORM };
        }
      }
    }
  };
</script>

<style scoped></style>

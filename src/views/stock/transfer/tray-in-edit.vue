<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    :append-to-body="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '选择转库入库库位' : '添加空托指令'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px" @keyup.enter.native="save">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="仓库:" prop="ckdm">
            <el-input clearable v-model="form.ckdm" placeholder="请输入仓库" :disabled="true" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-card title="库位选择" :visible.sync="showChoose" width="720px" @closed="onClosed">
        <div style="padding-bottom: 15px">
          <!-- 搜索表单 -->
          <el-form :model="where" label-width="77px" class="ele-form-search">
            <el-row :gutter="15">
              <el-col :sm="8">
                <el-form-item label="库位号:">
                  <el-input v-model="where.kwbh" placeholder="请输入" clearable />
                </el-form-item>
              </el-col>
              <el-col :sm="8">
                <el-form-item label="巷道号:">
                  <el-input v-model="where.hdh" placeholder="请输入" clearable />
                </el-form-item>
              </el-col>
              <el-col :sm="8">
                <div class="ele-form-actions">
                  <el-button type="primary" @click="reload">搜索</el-button>
                </div>
              </el-col>
            </el-row>
          </el-form>
          <!-- 数据表格 -->
          <ele-pro-table ref="table" :datasource="datasource" :columns="columns" :where="where" :current.sync="current" highlight-current-row :toolkit="null" @row-dblclick="dataRow"></ele-pro-table>
        </div>
      </el-card>
    </el-form>
  </el-dialog>
</template>

<script>
  import { listWarehouse } from '@/api/transfer/other';
  export default {
    name: 'StructionsEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      lx: Number
    },
    data() {
      return {
        showChoose: false,
        // 选择后的数据
        chooseData: null,
        // 表格数据接口
        url: '/warehouse/select',
        // 表格列配置
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 45,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'kwbh',
            label: '转入库位',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 20,
            align: 'center'
          },
          {
            prop: 'tpbh',
            label: '转入托盘',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 20,
            align: 'center'
          },
          {
            prop: 'zsl',
            label: '库存数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 20,
            align: 'center'
          }
        ],
        // 当前编辑数据
        current: null,
        // 表格搜索条件
        where: {},
        // 表单数据
        form: Object.assign({}, this.data, {
          ckdm: 'LTCK',
          sl: 1
        }),
        // 表单验证规则
        rules: {
          tpbh: [{ required: true, message: '请输入托盘号', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign(
            {},
            {
              ckdm: this.data.ckdm,
              sl: this.data.sl,
              kwbh: this.data.kwbh,
              zlbh: this.data.zlbh,
              tpbh: this.data.tpbh
            }
          );
          this.isUpdate = true;
          this.chooseData = null;
        } else {
          this.form = { ckdm: 'LTCK', sl: 1 };
          this.isUpdate = false;
          this.chooseData = null;
        }
      }
    },

    methods: {
      datasource({ page, limit, where, order }) {
        return listWarehouse({ ...where, ...order, page, limit });
      },
      // /* 保存编辑 */
      // save() {
      //   this.$refs['form'].validate((valid) => {
      //     if (valid) {
      //       this.loading = true;
      //       if(this.isUpdate){
      //         this.$http.post('/tray/edit', Object.assign({},
      //         this.form, {lx: this.lx})).then(res => {
      //         this.loading = false;
      //         if (res.data.state=== 1) {
      //           this.$message({type: 'success', message: res.data.msg});
      //           this.chooseData = null;
      //           this.updateVisible(false);
      //           this.$emit('done');
      //         } else {
      //           this.$message.error(res.data.msg);
      //         }
      //       }).catch(e => {
      //         this.loading = false;
      //         this.$message.error(e.message);
      //       });
      //       }else{
      //         this.$http.post('/tray/add', Object.assign({},
      //         this.form, {lx: this.lx})).then(res => {
      //         this.loading = false;
      //         if (res.data.state=== 1) {
      //           this.$message({type: 'success', message: res.data.msg});
      //           if (!this.isUpdate) {
      //             this.form = {};
      //           }
      //           this.chooseData = null;
      //           this.updateVisible(false);
      //           this.$emit('done');
      //         } else {
      //           this.$message.error(res.data.msg);
      //         }
      //       }).catch(e => {
      //         this.loading = false;
      //         this.$message.error(e.message);
      //       });
      //       }

      //     } else {
      //       return false;
      //     }
      //   });
      // },
      dataRow() {
        if (!this.current) {
          return this.$message.error('请选择数据');
        }
        this.chooseData = this.current;
        this.showChoose = false;
        this.$emit('listenTochildEvent2', this.chooseData);
        this.updateVisible(false);
      },
      /* 弹窗关闭回调 */
      onClosed() {
        this.current = {};
        this.where = {};
        this.$refs.table.reload({ page: 1 });
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({
          where: this.where
        });
      },
      set() {
        this.chooseData = null;
        this.form.kwbh = null;
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

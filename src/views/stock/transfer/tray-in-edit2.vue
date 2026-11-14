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
                  <el-button type="primary" @click="$refs.table.reload()">搜索</el-button>
                </div>
              </el-col>
            </el-row>
          </el-form>
          <!-- 数据表格 -->
          <ele-pro-table ref="table" :datasource="datasource" :columns="columns" :where="where" :current.sync="current" highlight-current-row :toolkit="null"></ele-pro-table>
        </div>
      </el-card>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">保存</el-button>
    </div>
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
      /* 保存编辑 */
      datasource({ page, limit, where, order }) {
        return listWarehouse({ ...where, ...order, page, limit });
      },
      save() {
        if (!this.current) {
          return this.$message.error('请选择数据');
        }
        this.chooseData = this.current;
        this.showChoose = false;
        //选择的为当前的数据行。推送到父组件中。
        this.$emit('listenTochildEvent3', this.chooseData);
        this.updateVisible(false);
      },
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

<template>
  <div class="ele-body itemTrading">
    <el-card shadow="never">
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        row-key="dh"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        :max-height="height.height2"
        :summary-method="getSummaries"
        show-summary
        @done="done"
        highlight-current-row
        size="mini"
        border
        :selection.sync="selection"
         @update:selection="selectionChange"
      >
        <template slot="toolbar">
          <el-form
            :model="where"
            label-width="77px"
            class="ele-form-search"
            @keyup.enter.native="reload"
            @submit.native.prevent
          >
            <el-row :gutter="12">
              <el-col :md="6" :sm="12">
                <div class="ele-form-actions">
                  <el-button
                    @click="putIns"
                    type="primary"
                    icon="el-icon-upload el-icon--right"
                    class="ele-btn-icon"
                    size="small"
                    >取出托盘</el-button
                  >
                  <span  style="position: relative;left: 1054px;top: 10px;">请选择出入库口</span>
                </div>
              </el-col>
            </el-row>
          </el-form>
        </template>

        <template slot="zlzt" slot-scope="{ row }">
          <span v-html="getCellRender('zlzt', row)"></span>
        </template>
        <template slot="qczt" slot-scope="{ row }">
          <span v-html="getCellRender('qczt', row)"></span>
        </template>
        <template slot="hkzt" slot-scope="{ row }">
          <span v-html="getCellRender('hkzt', row)"></span>
        </template>
        <template slot="action" slot-scope="{ row }">
          <el-button
            size="mini"
            @click="openEdit(row)"
            icon="el-icon-edit"
            type="primary"
            :disabled="row.wapsl === 0"
            :underline="false"
            >记录盘点结果</el-button
          >
        </template>
        <template slot="toolkit">
          <crkk-select v-model="entrance" style="width: 210px;margin-right:10px"></crkk-select>
      </template>
      </ele-pro-table>
    </el-card>
    <el-dialog
      title="记录盘点结果"
      width="440px"
      :destroy-on-close="true"
      :lock-scroll="false"
      :visible.sync="showEdit"
    >
      <el-form :model="form" ref="form" label-width="96px">
        <el-form-item label="原库存数:">
          <el-input-number
            :maxlength="20"
            :disabled="true"
            v-model="form.ykcs"
            clearable
            class="ele-fluid ele-text-left"
          />
        </el-form-item>

        <el-form-item label="实际数:" prop="sjsl">
          <el-popover
            placement="top-start"
            title="温馨提示"
            width="200"
            trigger="hover"
            content="如果账面和实际没有差异，可以不做记录"
          >
            <el-input-number
              :maxlength="20"
              @input="onSearch"
              :min="0"
              :max="999999999"
              v-model="form.sjsl"
              slot="reference"
              clearable
              class="ele-fluid ele-text-left"
              @change="handleChange"
            />
          </el-popover>
        </el-form-item>
        <el-form-item label="盈亏数:">
          <el-input-number
            :maxlength="20"
            :disabled="true"
            v-model="form.yk"
            clearable
            class="ele-fluid ele-text-left"
          />
        </el-form-item>
        <el-form-item label="备注:">
          <el-input
            v-model="form.bz"
            placeholder="请输入备注"
            :rows="4"
            :maxlength="200"
            type="textarea"
          />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="showEdit = false">取消 </el-button>
        <el-button type="primary" @click="save"
          >保存
        </el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listOperatedata, putins ,updateOperatedata} from '@/api/operate/other';
import crkkSelect from '@/skcomponents/crkk-select.vue';
export default {
  name: 'Department',
  components: {crkkSelect},
  updated() {
    this.$nextTick(() => {
      this.$refs.table.doLayout();
    });
  },
  props: {
    height: [String, Number, Object],
    columns: {
      type: Array,
      default() {
        return [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 45,
            align: 'center'
          },
          {
            prop: 'jlh',
            label: '明细',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 60
          },
          // {
          //   prop: 'ERPgzzt',
          //   label: 'ERP过账状态',
          //   slot: 'ERPgzzt',
          //   width: 120
          // },
          {
            prop: 'cpbh',
            label: '品号',
            align: 'center',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'cpmc',
            label: '品名',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 200
          },
     
            // {
            //   prop: 'lph',
            //   label: '炉批号',
            //   align: 'center',
            //   showOverflowTooltip: true
            // },
            // {
            //   prop: 'boxno',
            //   label: '箱号',
            //   align: 'center',
            //   showOverflowTooltip: true
            // },
            {
              prop: 'lpxx',
              label: '批号',
              width: 150,
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'pmh',
              label: '序列号',
              width: 150,
              align: 'center',
              showOverflowTooltip: true
            },
            // {
            //   prop: 'ywbg',
            //   label: '有无报告',
            //   align: 'center',
            //   showOverflowTooltip: true
            // },
            // {
            //   prop: 'ywbq',
            //   label: '有无标签',
            //   align: 'center',
            //   showOverflowTooltip: true
            // },
          {
            prop: 'zlzt',
            label: '质量状态',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120,
            slot: 'zlzt'
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'qczt',
            label: '取出状态',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120,
            slot: 'qczt'
          },
          {
            prop: 'hkzt',
            label: '回库状态',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120,
            slot: 'hkzt'
          },
          {
            prop: 'ykcs',
            label: '原库存的数量',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'sjsl',
            label: '实际数量',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'yk',
            label: '盈亏数量',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 90
          },
          // {
          //   prop: 'jldw',
          //   label: '计量单位',
          //   align: 'center',
          //   showOverflowTooltip: true,
          //   minWidth: 90
          // },
          {
            prop: 'zlbh',
            label: '指令编号',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 120
          },
          {
            prop: 'bz',
            label: '备注',
            sortable: 'custom',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 220,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ];
      }
    }
  },
  data() {
    return {
      loading: false,
      where: {},
      showEdit: false,
      form: {sjsl:0},
      selection:[],
      crkk: null,
      entrance : null
    };
  },
  methods: {
    handleChange(value) {
        console.log(value);
      },
    onSearch() {
      this.form.yk = this.form.ykcs - this.form.sjsl;
    },
    /* 表格数据源 */
    datasource({ where }) {
      if (JSON.stringify(where) != '{}') {
        return listOperatedata({
          ...where,
          fields: this.createFields().toString()
        });
      } else {
        return [];
      }
    },
    putIns() {
      if (!this.selection.length) {
        this.$message.error('请至少选择一条数据');
        return;
      }
      putins({ jlhs: this.selection.map((d) => d.jlh), crkk: this.entrance })
        .then((data) => {
          this.loading = false;
          this.$message.success(data.message);
          this.reload();
        })
        .catch((e) => {
          this.loading = false;
          this.$message.error(e.message);
        });
    },
    save() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.loading = true;
          updateOperatedata(this.form)
            .then((data) => {
               this.showEdit = false
              this.$message({ type: 'success', message: data.message });
              this.$refs.table.reload()
            })
            .catch((e) => {
              this.loading = false;
              this.showEdit = false
              this.$message.error(e.message);
              // loading.close();
            });
        } else {
          return false;
        }
      });
    },
    done(res) {
            this.tableData = res.data
            this.$refs.table.setCurrentRow(res.data[0])
            this.$refs.table.toggleAllSelection()
            if (this.tableData && this.tableData.length > 0) {
                this.$emit('mxdata-change', true);
            }
            else {
                this.$emit('mxdata-change', false);
            }
        },
    getCellRender(field, row) {
      let temp = '';
      let color = '';
      let label = '';
      let value = undefined;
      if (field === 'zlzt') {
        value = row.zlzt;
      } else if (field === 'hkzt') {
        value = row.hkzt;
      } else if (field === 'qczt') {
        value = row.qczt;
      }
      if (field === 'zlzt') {
        if (value === '0') {
          color = 'red';
          label = '不合格';
        } else if (value === '1') {
          color = 'yellow';
          label = '待验品';
        } else if (value === '2') {
          color = 'green';
          label = '合格品';
        }
      }
      if (field === 'hkzt' || field === 'qczt') {
        if (value === '0') {
          color = 'white';
          label = '就绪';
        } else if (value === '1') {
          color = '#DDAA00';
          label = '执行中';
        } else if (value === '2') {
          color = 'green';
          label = '完成';
        } else if (value === '3') {
          color = 'red';
          label = '满入';
        } else if (value === '4') {
          color = 'red';
          label = '空出';
        }
      }
      temp =
        '<span style="color:black;display:inline-block;background-color:' +
        color +
        ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
        label +
        '</span><br/>';
      return temp;
    },

    /* 刷新表格 */
    reload(where) {
      this.$refs.table.reload({ where: where });
    },
    createFields() {
      let arry = [];
      this.columns.filter((item) => {
        if (item.prop != null) {
          arry.push(item.prop);
        }
      });
      return arry;
    },
    getSummaries(param) {
      const { columns, data } = param;
      const sums = [];
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计';
          return;
        }
        if (
          column.property === undefined ||
          column.property.indexOf('sl') === -1
        ) {
          return;
        }
        const values = data.map((item) => Number(item[column.property]));
        if (!values.every((value) => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + curr;
            } else {
              return prev;
            }
          }, 0);
          sums[index] += ' ';
        } else {
          sums[index] = ' ';
        }
      });
      return sums;
    },
    openEdit(row) {
      Object.assign(this.form, row);

      this.showEdit = true;
    },
    selectionChange(e){
        this.selection = e
    }
  }
};
</script>

<style scoped>
</style>
<style>
.itemTrading .el-table {
  overflow: auto;
}
</style>

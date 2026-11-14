<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改空托指令' : '添加空托指令'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px" @keyup.enter.native="save">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="仓库:" prop="ckdm">
            <el-input clearable v-model="form.ckdm" placeholder="请输入仓库" :disabled="isUpdate" />
          </el-form-item>
          <el-form-item label="托盘数量:" prop="sl">
            <el-input-number :min="0" v-model="form.sl" :disabled="isUpdate" placeholder="请输入数量" controls-position="right" class="ele-fluid ele-text-left" />
          </el-form-item>
        </el-col>

        <el-col :sm="12">
          <el-form-item label="库位编号:" label-width="120px" prop="kwbh">
            <el-col :lg="7">
              <el-button @click="set" type="primary" size="small">重置</el-button>
            </el-col>
            <el-col :lg="17">
              <el-input v-if="chooseData === null" v-model="form.kwbh" placeholder="请输入库位编号" />
              <span v-else>{{ (form.kwbh = chooseData.kwbh) }}</span>
            </el-col>
          </el-form-item>
          <el-form-item label="托盘编号:" label-width="120px" prop="tpbh">
            <el-input v-model="form.tpbh" :disabled="isUpdate" placeholder="请输入托盘编号" />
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
                  <el-button type="primary" @click="reload()">搜索</el-button>
                </div>
              </el-col>
            </el-row>
          </el-form>
          <!-- 数据表格 -->
          <ele-pro-table
            ref="table"
            method="POST"
            :datasource="datasource"
            :columns="columns"
            :where="where"
            :current.sync="current"
            highlight-current-row
            :toolkit="null"
            @row-dblclick="dataRow"
            height="calc(60vh - 261px)"
          ></ele-pro-table>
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
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  import { addktpcrk, updatektpcrk } from '@/api/ktpcrkgl';
  export default {
    name: 'TrayInEdit',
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
            label: '库位号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'zsl',
            label: '数量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'xnkw',
            label: '库位类型',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'hdh',
            label: '巷道号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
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
              tpbh: this.data.tpbh,
              sl: this.data.sl,
              zlbh: this.data.zlbh,
              kwbh: this.data.kwbh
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
      /* 表格数据源 */
      datasource({ page, limit, where }) {
        let sql = 'select ' + this.createFilds().toString() + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from kwjbxx ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.kwbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kwbh like '%" + where.kwbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.hdh)) {
          if (and) {
            extra += ' and ';
          }
          extra += '(hdh = ' + where.hdh + ')';
          and = true;
        }
        if (extra.length > 0) {
          sql += ' where ' + extra;
        }
        sql += ' order by kwbh DESC';
        sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY';
        // console.log(sql)
        return listSqlDataWithPage({ sql });
      },
      createFilds() {
        let arry = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arry.push(item.prop);
          }
        });
        return arry;
      },
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.loading = true;
            let temp = JSON.parse(JSON.stringify(this.form));
            if (this.isUpdate) {
              updatektpcrk({ data: [temp], type: '2' })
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
            } else {
              temp.ykcs = '0';
              temp.lx = '1';
              temp.sl = temp.sl + '';
              addktpcrk({ data: [temp], type: '1', code: 'IN' })
                .then((msg) => {
                  this.loading = false;
                  this.$message.success(msg);
                  this.chooseData = null;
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
      dataRow() {
        if (!this.current) {
          return this.$message.error('请选择数据');
        }
        this.chooseData = this.current;
        this.showChoose = false;
      },
      /* 弹窗关闭回调 */
      onClosed() {
        this.current = {};
        this.where = {};
        this.$refs.table.reload();
      },
      set() {
        this.chooseData = null;
        this.form.kwbh = null;
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      },
      reload() {
        this.$refs.table.reload({ where: this.where });
      }
    }
  };
</script>

<style scoped></style>

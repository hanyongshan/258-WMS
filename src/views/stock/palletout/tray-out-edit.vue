<template>
  <!-- 选择弹窗 -->
  <el-dialog width="820px" title="空托选择" :visible="visible" custom-class="ele-dialog-form" @update:visible="updateVisible" @closed="onClosed">
    <div style="padding-bottom: 20px">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="77px" class="ele-form-search">
        <el-row :gutter="32">
          <el-col :sm="8">
            <el-form-item label="库位号:">
              <el-input v-model="where.kwbh" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="8">
            <el-form-item label="托盘号:">
              <el-input v-model="where.tpbh" placeholder="请输入" clearable />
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
      <ele-pro-table ref="table" :datasource="datasource" :columns="columns" :selection.sync="selection" :toolkit="null" height="500px"></ele-pro-table>
    </div>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" @click="doChoose">完成</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { listSqlDataWithPage } from '@/api/common/simpleData';
  import { addktpcrk } from '@/api/ktpcrkgl';
  export default {
    name: 'TrayOutEdit',
    props: {
      // 是否显示, 支持.sync修饰
      visible: Boolean,
      // 修改回显的数据
      data: Object,
      lx: Number
    },
    data() {
      return {
        // 表格列配置
        columns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 45,
            align: 'center'
          },
          {
            prop: 'kwbh',
            label: '库位号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'tpbh',
            label: '托盘号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'sl',
            label: '数量',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'zsl',
            label: '库存数量',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'hdh',
            label: '巷道号',
            sortable: true,
            showOverflowTooltip: true,
            minWidth: 90
          }
        ],
        // 表格搜索条件
        where: {},
        selection: [],
        // 提交状态
        loading: false
      };
    },
    methods: {
      /* 表格数据源 */
      datasource({ page, limit, where }) {
        let sql = 'select ' + this.createFilds().toString() + ",ckdm,COUNT(*) OVER(PARTITION BY '') AS total" + ' from v_kctp ';
        var and = false;
        var extra = '';
        if (!this.$clientUtil.isNull(where.kwbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(kwbh like '%" + where.kwbh + "%')";
          and = true;
        }
        if (!this.$clientUtil.isNull(where.tpbh)) {
          if (and) {
            extra += ' and ';
          }
          extra += "(tpbh like '%" + where.tpbh + "%')";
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
      /* 完成选择 */
      doChoose() {
        if (!this.selection.length) {
          return this.$message.error('请选择数据');
        }
        this.loading = true;
        this.selection.forEach((item) => {
          item.ykcs = item.sl;
          item.lx = 0;
        });
        addktpcrk({ data: this.selection, type: '1', code: 'OUT' })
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
      },
      /* 弹窗关闭回调 */
      onClosed() {
        this.selection = [];
        this.where = {};
        this.$refs.table.reload();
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

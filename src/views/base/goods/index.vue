<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="20">
          <el-col :md="6" :sm="12">
            <el-form-item label="产品编号">
              <el-input clearable v-model="where.cpbh" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="产品名称">
              <el-input clearable v-model="where.cpmc" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6" :sm="12">
            <el-form-item label="规格">
              <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <!-- <el-col :md="6" :sm="12">
            <el-form-item label="物料分类" prop="wzlb">
              <wzlb-select v-model="where.wzlb"></wzlb-select>
            </el-form-item>
          </el-col> -->
          <el-col :md="6" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" v-permission="'base:goods:getlist'" @click="reload">查询</el-button>
              <el-button v-permission="'base:goods:reset'" @click="reset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="cpbh"
        :datasource="datasourceMehod"
        :columns="columns"
        :need-page="true"
        :selection.sync="selection"
        @columns-change="columnsChange"
        @done="done"
        size="mini"
        highlight-current-row
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <div class="ele-table-tool ele-action-group">
            <el-button @click="openEdit(null)" type="primary" icon="el-icon-plus" class="ele-btn-icon" v-permission="'base:goods:add'" size="small">增加</el-button>
            <el-upload size="small" action :before-upload="importFile" :show-file-list="false" class="ele-action" accept=".xls, .xlsx, .csv">
              <el-button size="small" icon="el-icon-upload2" class="ele-btn-icon" type="success" v-permission="'base:goods:import'">导入excel</el-button>
            </el-upload>
            <el-button size="small" type="primary" icon="el-icon-download" v-permission="'base:goods:export'" class="ele-btn-icon" @click="exportData"> 导出excel </el-button>
            <el-button size="small" icon="el-icon-_download" class="ele-btn-icon" type="warning" @click="sync" v-permission="'base:goods:download'">下载档案</el-button>
            <el-button @click="removeBatch" type="danger" icon="el-icon-delete" class="ele-btn-icon" size="small" v-permission="'base:goods:delete'">删除</el-button>
            <el-button @click="openqyEdit(null)" type="success" icon="el-icon-setting" class="ele-btn-icon" size="small" v-permission="'base:goods:updateqysx'">设置分区</el-button>
          </div>
        </template>

        <template slot="title" slot-scope="{ row }">{{ row.wzlb }}|{{ row.mc }}</template>

        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" v-permission="'base:goods:edit'" @click="openEdit(row)">修改</el-link>
          <el-link type="warning" :underline="false" icon="el-icon-key" v-permission="'base:goods:updatecode'" @click="opendialog(row)">改编码</el-link>
          <el-link type="success" :underline="false" icon="el-icon-refresh" v-permission="'base:goods:cascadeupdate'" @click="openCascadeUpdate(row)">同步更新</el-link>
          <el-popconfirm class="ele-action" title="确定要删除此物料编号吗？" @confirm="remove(row)">
            <el-link type="danger" slot="reference" :underline="false" v-permission="'base:goods:delete'" icon="el-icon-delete">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>
    <!-- 编辑弹窗 -->
    <goods-edit :data="current" :visible.sync="showEdit" @done="reload" />

    <!-- 导入弹窗 -->
    <goods-import :visible.sync="showImport" @done="reload" />

    <el-dialog :title="'设置分区'" :visible.sync="showqyEdit" width="400px" :close-on-click-modal="false">
      <fqlb-select-vue v-model="cfkwFqsx"></fqlb-select-vue>
      <div slot="footer" class>
        <el-button type="primary" @click="updateFqsxBatchs" :loading="loading">确 定</el-button>
        <el-button @click="showqyEdit = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="属性" :visible.sync="dialogFormVisible" @closed="handleClose" customClass="customWidtho">
      <el-form :model="form" size="mini" label-width="80px" class="ele-form-detail" ref="form">
        <el-form-item label="新编号" prop="newCpbh">
          <el-input v-model="form.newCpbh"></el-input>
        </el-form-item>

        <el-form-item label="旧编号" prop="oldCpbh">
          <el-input v-model="form.oldCpbh" :disabled="true"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </div>
    </el-dialog>

    <el-dialog title="操作确认" :visible.sync="cascadeUpdateVisible" @closed="handleClose" customClass="customWidtho">
      <h6>
        <span class="ele-text-primary">根据编码记录上的数据同步更新入下模块：</span>
        <span class="ele-text-primary"> 入库单明细，出库单明细、盘点明细、当前库存 中以下字段 </span>
        <div>
          <p>
            <br />
          </p>
        </div>
        <checkbox-group-vue :queryData="items" @change="checkboxGroup"></checkbox-group-vue>
        <div>
          <p>
            <br />
          </p>
        </div>
        <span class="ele-text-primary">的值为选定记录的值</span>
        <p class="ele-text-danger">请勾选需要同步更新的字段</p>
      </h6>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cascadeUpdateVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveCascadeUpdate">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import GoodsEdit from './goods-edit';
  import GoodsImport from './goods-import';
  import checkboxGroupVue from '@/skcomponents/checkbox-group.vue';
  import { listSqlData } from '@/api/common/simpleData';
  import { utils, writeFile } from 'xlsx';
  import * as XLSX from 'xlsx';
  import { removeGoodsbase, listGoodsbase, importFromExcel, syncCpxx, updateCpbh, cascadeUpdateByCode, updateFqsxBatch } from '@/api/base/goods';
  import { printHtml, makeTable } from 'ele-admin/packages/utils/printer';
  import WzlbSelect from '@/skcomponents/wzlb-select';
  import fqlbSelectVue from '@/skcomponents/fqlb-select.vue';
  import { listDmMc } from '@/api/common/simpleData';
  export default {
    name: 'GoodsBase',
    components: { GoodsImport, GoodsEdit, checkboxGroupVue, WzlbSelect, fqlbSelectVue },
    created() {
      listDmMc({ table: 'USUN_DM_MC_DZB', sbm: 'kwjbxx.kqbs' }).then((response) => {
        this.kqbsdata = response;
      });
    },
    data() {
      return {
        isIndeterminate: false,
        cascadeUpdateVisible: false,
        cascadeUpdateCpbh: undefined,
        items: {
          its: [
            { name: '产品名称', value: 'cpmc' },
            { name: '产品规格', value: 'cpgg1' },
            { name: '计量单位', value: 'jldw' },
            { name: '物资类别', value: 'wzlb' }
          ]
        },
        cascadeUpdateFields: [],
        dialogFormVisible: false,

        form: { oldCpbh: '', newCpbh: '' },

        // 表格列配置
        columns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 45,
            align: 'center'
          },
          {
            prop: 'mc',
            label: '物料分类',
            showOverflowTooltip: true,
            minWidth: 100,
            slot: 'title'
          },
          {
            prop: 'cpbh',
            label: '产品编号',
            showOverflowTooltip: true,
            sortable: 'custom',
            minWidth: 160
          },
          {
            prop: 'cpmc',
            label: '产品名称',
            showOverflowTooltip: true,
            minWidth: 150
          },
          {
            prop: 'cpgg1',
            label: '规格',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'cpgg2',
            label: '型号',
            showOverflowTooltip: true,
            minWidth: 110
          },
          // {
          //   prop: 'cpgg3',
          //   label: '图号',
          //   showOverflowTooltip: true,
          //   minWidth: 110
          // },
          // {
          //   prop: 'cfkwFqsx',
          //   label: '分区类别',
          //   showOverflowTooltip: true,
          //   minWidth: 100,
          // },
          {
            prop: 'sfyx',
            label: 'WMS物料状态',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 100,
            formatter: (row, column, cellValue) => {
              return ['禁用', '启用'][cellValue];
            }
          },
          {
            prop: 'flagLpxx',
            label: '是否启用批次管理',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 100,
            formatter: (row, column, cellValue) => {
              return ['禁用', '启用'][cellValue];
            }
          },
          {
            prop: 'flagSfmj',
            label: '是否启用序列号管理',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 100,
            formatter: (row, column, cellValue) => {
              return ['禁用', '启用'][cellValue];
            }
          },
          {
            prop: 'jldw',
            label: '基本单位',
            align: 'center',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'hgkc',
            label: '当前库存',
            showOverflowTooltip: true,
            minWidth: 80
          },
          // {
          //   prop: 'jzl',
          //   label: '件装数',
          //   showOverflowTooltip: true,
          //   minWidth: 80
          // },
          // {
          //   prop: 'tpxl',
          //   label: '每托数',
          //   showOverflowTooltip: true,
          //   minWidth: 80
          // },
          {
            prop: 'creation_date',
            label: '创建时间',
            showOverflowTooltip: true,
            minWidth: 160,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 300,
            align: 'center',
            resizable: false,
            slot: 'action',
            fixed: 'right'
          }
        ],
        currentColumns: [],
        // 表格搜索条件
        where: { cpbh: this.cpbh, cpmc: this.cpmc },
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        kqbsdata: [],
        // 是否显示编辑弹窗
        showEdit: false,

        showqyEdit: false,
        showuppaswd: false,

        loading: false,

        cfkwFqsx: '',
        // 是否显示导入弹窗
        showImport: false,
        datasource: [],
        importData: [],
        // 导入数据的列
        importTitle: ['A', 'B', 'C', 'D'],
        // 导入数据二维数组形式
        importDataAoa: [],
        key: 'cpbh',
        option2: {
          loading: false,
          title: '物料档案'
        },
        currpage: 1
      };
    },
    watch: {
      where: {
        handler: function () {
          this.currpage = 1;
        }
      }
    },
    methods: {
      /* 表格数据源 */
      datasourceMehod({ page, limit, where }) {
        return listGoodsbase({ ...where, fildes: this.createFilds().toString() + ',wzlb,dm', page, limit });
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
      done(res) {
        this.datasource = res.data;
      },
      query() {
        // listGoodsbase(
        //   {
        //     page: this.page.page,
        //     limit: this.page.limit,
        //     cpbh: this.where.cpbh,
        //     cpmc: this.where.cpmc,
        //     wzlb: this.where.wzlb
        //   }).then(res => {
        //     this.datasource = res.data
        //     this.total = res.total
        //   }).catch(e => {
        //     this.$message.error(e.message);
        //   });
        this.$refs.table.reload({ page: this.currpage, where: this.where });
      },

      /* 刷新表格 */
      reload() {
        this.query();
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      /* 显示编辑 */
      openEdit(row) {
        this.current = row;
        this.showEdit = true;
      },
      /* 显示编辑 */
      openqyEdit(row) {
        this.showqyEdit = true;
      },
      /* 显示编辑密码 */
      openuppaswd(row) {
        this.current = row;
        this.showuppaswd = true;
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        removeGoodsbase({ cpbh: row.cpbh })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      /* 批量删除 */
      removeBatch() {
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.$confirm('确定要删除选中的物料吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });
            this.selection.map((d) => {
              this.remove(d);
            });
            loading.close();
          })
          .catch(() => {});
      },
      /* 批量删除 */
      updateFqsxBatchs() {
        console.log(this.selection.length);
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        let data = [];
        console.log(this.selection);
        this.selection.forEach((item) => {
          data.push(item.cpbh);
        });
        this.loading = true;
        updateFqsxBatch({ data: data, qysx: this.cfkwFqsx })
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.showqyEdit = false;
            this.reload();
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      /* 导入本地excel文件 */
      importFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetNames = workbook.SheetNames;
          const worksheet = workbook.Sheets[sheetNames[0]];
          // 解析成二维数组
          const aoa = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          // 生成表格需要的数据
          const list = [];
          let maxCols = 0;
          const title = [];
          aoa.forEach((d) => {
            if (d.length > maxCols) {
              maxCols = d.length;
            }
            const row = {};
            for (let i = 0; i < d.length; i++) {
              row[this.getCharByIndex(i)] = d[i];
            }
            list.push(row);
          });
          for (let i = 0; i < maxCols; i++) {
            title.push(this.getCharByIndex(i));
          }
          this.importTitle = title;
          this.importData = list;
          this.importDataAoa = aoa;
          let heads = this.getHeads();
          let excelHeads = this.importDataAoa[0];
          this.importDataAoa.splice(0, 1);
          if (heads.length === 0 || heads.indexOf(this.key) < 0) {
            this.$message.error('导入失败,数据中不包含' + this.$t('route.base.goods.cpbh'));
            return;
          }
          if (heads.length != excelHeads.length) {
            this.$message.error('导入失败,数据格式不正确');
            return;
          }
          //传入的字段必须和界面上的一致
          const loading = this.$loading({ lock: true });
          importFromExcel({ fields: heads, data: this.importDataAoa })
            .then((res) => {
              loading.close();
              this.$message({ type: 'success', message: res });
              this.reload();
            })
            .catch((e) => {
              loading.close();
              this.$message.error(e.message);
            });
        };
        reader.readAsArrayBuffer(file);
        return false;
      },
      /* 导出excel */
      exportBas() {
        let arryHead = [];
        let arryFields = [];
        if (this.currentColumns.length == 0) {
          this.columns.filter((item) => {
            if (item.prop != null) {
              arryHead.push(item.label);
              arryFields.push(item.prop);
            }
          });
        } else {
          this.currentColumns.filter((item) => {
            if (item.prop != null) {
              arryHead.push(item.label);
              arryFields.push(item.prop);
            }
          });
        }
        const array = [arryHead];
        this.datasource.forEach((d) => {
          let one = [];
          arryFields.forEach((oneField) => {
            if (oneField === 'title') {
              one.push(d.wzlb + '|' + d.mc);
            } else {
              for (let k of Object.keys(d)) {
                if (oneField === k) {
                  if (oneField === 'creation_date') {
                    one.push(this.$util.toDateString(d[k]));
                  } else {
                    one.push(d[k]);
                  }
                }
              }
            }
          });
          array.push(one);
        });
        // this.$util.exportSheet(XLSX, array, '物料档案');
        const sheetName = 'Sheet1';
        const workbook = {
          SheetNames: [sheetName],
          Sheets: {}
        };
        workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
        writeFile(workbook, '物料档案.xlsx');
      },
      /* 生成Excel列字母序号 */
      getCharByIndex(index) {
        let chars = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
        if (index < chars.length) {
          return chars[index];
        }
        const n = parseInt(index / chars.length),
          m = index % chars.length;
        return chars[n] + chars[m];
      },
      getHeads() {
        let arry = [];
        try {
          if (this.importDataAoa.length <= 1) {
            this.$message.error('Excel无数据');
            return arry;
          }
          let head = this.importDataAoa[0];

          head.filter((oneHead) => {
            let field = undefined;

            this.columns.filter((item) => {
              if (item.label === oneHead) {
                field = item.prop;
              }
              // if (item.label != undefined && fild === undefined) {
              //   throw new Error("字段不正确")
              // }
            });
            if (field != undefined) {
              arry.push(field);
            }
          });
        } catch (e) {
          this.$message.error(e.message);
        }
        return arry;
      },
      columnsChange(value) {
        this.currentColumns = value;
      },
      /* 打印数据表格 */
      printDataTable() {
        let arryFields = [];
        let htmlHeader = [];
        if (this.currentColumns.length == 0) {
          this.columns.filter((item) => {
            if (item.prop != null) {
              arryFields.push(item.prop); // width: 120
              htmlHeader.push({ field: item.prop, title: item.label, style: 'font-size:1px;', thStyle: 'font-size:1px;' });
            }
          });
        } else {
          this.currentColumns.filter((item) => {
            if (item.prop != null) {
              arryFields.push(item.prop);
              htmlHeader.push({ field: item.prop, title: item.label, style: 'font-size:1px;', thStyle: 'font-size:1px;' });
            }
          });
        }
        this.datasource.forEach((d) => {
          arryFields.forEach((oneField) => {
            if (oneField === 'title') {
              Object.assign(d, { title: d.wzlb + '|' + d.mc });
            }
            if (oneField === 'creation_date') {
              Object.assign(d, { creation_date: this.$util.toDateString(d.creation_date) });
            }
          });
        });
        const html = makeTable(this.datasource, [htmlHeader]);
        printHtml({
          ...this.option2,
          html: html
        });
      },
      sync() {
        const loading = this.$loading({ lock: true });
        syncCpxx()
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      handleSave() {
        const loading = this.$loading({ lock: true });
        updateCpbh(this.form)
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.dialogFormVisible = false;
            this.handleClose();
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      handleClose() {
        this.form = {
          newCpbh: undefined,
          oldCpbh: undefined
        };
        this.cascadeUpdateCpbh = undefined;
        this.cascadeUpdateFields = [];
        if (this.$refs['form']) {
          this.$refs['form'].resetFields();
        }
      },
      opendialog(row) {
        this.dialogFormVisible = true;
        this.form.oldCpbh = row.cpbh;
      },
      openCascadeUpdate(row) {
        this.cascadeUpdateVisible = true;
        this.cascadeUpdateCpbh = row.cpbh;
      },
      checkboxGroup(data) {
        this.cascadeUpdateFields = data;
      },
      handleSaveCascadeUpdate() {
        const loading = this.$loading({ lock: true });
        cascadeUpdateByCode({ ...this.cascadeUpdateFields, cpbh: [this.cascadeUpdateCpbh] })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.cascadeUpdateVisible = false;
            this.handleClose();
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      /* 导出数据 */
      exportData() {
        let arryHead = [];
        let arryFields = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arryHead.push(item.label);
            arryFields.push(item.prop);
          }
        });
        const array = [arryHead];
        let sql = 'select ' + this.createFilds().toString() + ',null js' + ' from cpxx  a left join wzlb b on   a.wzlb=b.dm';
        sql += ' order by cpbh';
        listSqlData({ sql })
          .then((data) => {
            data.forEach((d) => {
              let one = [];
              arryFields.forEach((oneField) => {
                for (let k of Object.keys(d)) {
                  if (oneField === k) {
                    if (oneField === 'rksj') {
                      one.push(this.$util.toDateString(d[k]));
                    } else {
                      one.push(d[k]);
                    }
                  }
                }
              });
              array.push(one);
            });
            // this.$util.exportSheet(XLSX, array, '当前库存明细');
            const sheetName = 'Sheet1';
            const workbook = {
              SheetNames: [sheetName],
              Sheets: {}
            };
            workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
            writeFile(workbook, '当前产品信息.xlsx');
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      }
    }
  };
</script>
<style scoped></style>
<style>
  .customWidtho {
    width: 52%;
  }

  .el-dialog {
    display: flex;
    flex-direction: column;
    margin: 0 !important;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    /*height:600px;*/
    max-height: calc(100% - 30px);
    max-width: calc(100% - 30px);
  }

  /* .el-dialog .el-dialog__body {
  flex: 1;
  overflow: auto;
} */
</style>

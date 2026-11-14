<template>
  <div>
    <ck-main
      :djlx="cklx"
      :hasAddPermission="hasAddPermission"
      :hasGenPermission="hasGenPermission"
      :hasFinishPermission="hasFinishPermission"
      :hasUncheckPermission="hasUncheckPermission"
      :hasQueryPermission="hasQueryPermission"
      :hasPrintPermission="hasPrintPermission"
      :hasModifyPermission="hasModifyPermission"
      :hasDeletePermission="hasDeletePermission"
      :hasDelInstPermission="hasDelInstPermission"
      :hasExecInstPermission="hasExecInstPermission"
      :hasManualInstPermission="hasManualInstPermission"
      :hasModifyInstPermission="hasModifyInstPermission"
      :hasMxModifyPermission="hasMxModifyPermission"
      :ckdcolumns="ckdcolumns"
      :ckdmxcolumns="ckdmxcolumns"
      :ckdzlcolumns="ckzlcolumns"
      ref="ckdcpfh"
    >
      <template slot="ckdappend">
        <el-button @click="openEdit" type="success" icon="el-icon-sort" class="ele-btn-icon" size="small" v-if="hasSetPriorityPermission">设置优先级 </el-button>
      </template>
    </ck-main>
    <el-dialog :title="'选择优先级'" :visible.sync="showEdit" width="400px" :close-on-click-modal="false">
      <djyxj-select v-model="djyxj"></djyxj-select>
      <div slot="footer" class>
        <el-button type="primary" @click="updatePriority" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog :title="'选择库口'" :visible.sync="showEdit3" width="400px" :close-on-click-modal="false">
      <crkk-select v-model="entrance" style="width: 260px"></crkk-select>
      <div slot="footer" class>
        <el-button type="primary" @click="zhixing" :loading="loading">确 定</el-button>
        <el-button @click="showEdit3 = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import ckMain from '@/skcomponents/ckMain.vue';
  import { setPriority, executeCkdXK } from '@/api/cpckgl/cpckgl';
  import djyxjSelect from '@/skcomponents/djyxj-select.vue';
  import crkkSelect from '@/skcomponents/crkk-select.vue';

  export default {
    name: 'xsck',
    components: { ckMain, djyxjSelect, crkkSelect },
    data() {
      return {
        cklx: '20', // 销售出库
        showEdit: false,
        entrance: undefined, //限定出库口
        loading: false,
        showEdit3: false,
        hasAddPermission: this.$hasPermission('cpck:xsck:add'),
        hasGenPermission: this.$hasPermission('cpck:xsck:generate'),
        hasFinishPermission: this.$hasPermission('cpck:xsck:finish'),
        hasUncheckPermission: false,
        hasQueryPermission: this.$hasPermission('cpck:xsck:query'),
        hasPrintPermission: this.$hasPermission('cpck:xsck:print'),
        hasModifyPermission: this.$hasPermission('cpck:xsck:modify'),
        hasDeletePermission: this.$hasPermission('cpck:xsck:delete'),
        hasDelInstPermission: this.$hasPermission('cpck:xsck:deleteInst'),
        hasExecInstPermission: this.$hasPermission('cpck:xsck:exec'),
        hasManualInstPermission: this.$hasPermission('cpck:xsck:manual'),
        hasModifyInstPermission: this.$hasPermission('cpck:xsck:modifyInst'),
        hasSetPriorityPermission: this.$hasPermission('cpck:xsck:setPriority'),
        hasMxModifyPermission: this.$hasPermission('cpck:xsck:mxModify'),
        ckdcolumns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 20,
            align: 'center'
          },
          {
            columnKey: 'index',
            type: 'index',
            width: 35,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'ckdh',
            label: '出库单号',
            showOverflowTooltip: true,
            width: 110,
            sortable: true
          },
          {
            prop: 'ckbh',
            label: '仓库编号'
          },
          {
            prop: 'shrq',
            label: '出库日期',
            showOverflowTooltip: true,
            width: 110,
            sortable: true
          },
          {
            prop: 'djbh',
            label: 'ERP单据编号',
            showOverflowTooltip: true,
            width: 170
          },
          {
            prop: 'djlx',
            label: 'ERP单据类型',
            showOverflowTooltip: true
          },
          {
            prop: 'llr',
            label: '库管员',
            showOverflowTooltip: true
          },
          {
            prop: 'yxdj',
            label: '优先等级',
            showOverflowTooltip: true
          },
          {
            prop: 'yhm',
            label: '操作人',
            showOverflowTooltip: true
          },
          {
            prop: 'zl',
            label: '质量状态',
            showOverflowTooltip: true,
            slot: 'zl'
          },
          {
            prop: 'zt',
            label: '状态',
            slot: 'zt'
          },
          {
            prop: 'ERPgzsj',
            label: '过账日期',
            showOverflowTooltip: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'ERPgzzt',
            label: '过账状态',
            slot: 'ERPgzzt',
            width: 110
          },
          {
            prop: 'ERPgzsj',
            label: '过账时间',
            showOverflowTooltip: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'shr',
            label: '审核人',
            showOverflowTooltip: true
          },
          {
            prop: 'shsj',
            label: '审核时间',
            showOverflowTooltip: true,
            sortable: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 130,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        ckdmxcolumns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 40,
            align: 'center'
          },
          {
            columnKey: 'index',
            type: 'index',
            width: 50,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'ckdh',
            label: '出库单号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'djbh',
            label: 'ERP单据编号',
            showOverflowTooltip: true,
            width: 170
          },
          {
            prop: 'mxbh',
            label: '明细编号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'cERPck',
            label: 'ERP仓库',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '品号',
            showOverflowTooltip: true,
            sortable: true,
            width: 110
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true,
            width: 150
          },
          {
            prop: 'cpgg1',
            label: '规格',
            showOverflowTooltip: true,
            width: 200
          },
          // {
          //   prop: 'cpgg2',
          //   label: '型号',
          //   showOverflowTooltip: true
          // },
          {
            prop: 'lpxx',
            label: '批号',
            width: 200,
            showOverflowTooltip: true
          },
          {
            prop: 'pmh',
            label: '序列号',
            width: 160,
            showOverflowTooltip: true
          },
          {
            prop: 'shsl',
            label: '请领数量',
            showOverflowTooltip: true
          },
          {
            prop: 'yapsl',
            label: '已安排数量',
            showOverflowTooltip: true,
            slot: 'yapsl',
            width: 160
          },
          {
            prop: 'wapsl',
            label: '未安排数量',
            showOverflowTooltip: true
          },
          {
            prop: 'jldw',
            label: '计量单位',
            showOverflowTooltip: true
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 130,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        ckzlcolumns: [
          {
            columnKey: 'selection',
            type: 'selection',
            width: 40,
            align: 'center'
          },
          {
            columnKey: 'index',
            type: 'index',
            width: 35,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'pzbh',
            label: '出库单号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'mxbh',
            label: '明细编号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'gydw',
            label: '供应商编码',
            showOverflowTooltip: true
          },
          {
            prop: 'cpbh',
            label: '品号',
            showOverflowTooltip: true,
            sortable: true,
            width: 110
          },
          {
            prop: 'cpmc',
            label: '品名',
            showOverflowTooltip: true,
            width: 150
          },
          {
            prop: 'pmh',
            label: '序列号',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'ykcs',
            label: '可出数量',
            showOverflowTooltip: true
          },
          {
            prop: 'sl',
            label: '出库数量',
            showOverflowTooltip: true
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'zt',
            label: '出库状态',
            showOverflowTooltip: true,
            slot: 'zt'
          },
          {
            prop: 'hkzt',
            label: '回库状态',
            showOverflowTooltip: true,
            slot: 'hkzt'
          },
          {
            prop: 'wcsj',
            label: '完成时间',
            showOverflowTooltip: true,
            sortable: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'zlbh',
            label: '指令号',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'ckqrzt',
            label: '确认状态',
            showOverflowTooltip: true,
            slot: 'ckqrzt'
          },
          {
            prop: 'ckqrsj',
            label: '确认时间',
            showOverflowTooltip: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'ckqrsl',
            label: '确认数量',
            showOverflowTooltip: true
          },
          {
            prop: 'ckqrzt',
            label: '确认状态',
            showOverflowTooltip: true,
            slot: 'ckqrzt'
          },
          {
            prop: 'ckqrsj',
            label: '确认时间',
            showOverflowTooltip: true,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          },
          {
            prop: 'ckqrsl',
            label: '确认数量',
            showOverflowTooltip: true
          },
          {
            prop: 'txm',
            label: '条码号',
            showOverflowTooltip: true
          },
          {
            prop: 'tpcrk',
            label: '库口',
            sortable: true,
            showOverflowTooltip: true
          },
          {
            prop: 'kcbz',
            label: '库存备注',
            showOverflowTooltip: true
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 130,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        djyxj: '2'
      };
    },
    methods: {
      updatePriority() {
        let data = [];
        this.$refs.ckdcpfh.ckdSelection.forEach((item) => {
          data.push(item.ckdh);
        });
        this.loading = true;
        setPriority({ data: data, priority: this.djyxj })
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.$refs.ckdcpfh.reloadCkd();
            this.showEdit = false;
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      openEdit3() {
        if (this.$refs.ckdcpfh.ckdSelection.length > 0) {
          this.showEdit3 = true;
        } else {
          this.$message.warning('请先勾选需要执行的出库单据');
        }
      },
      zhixing() {
        if (this.entrance === '') {
          this.$message.warning('请先选择库口！');
          this.loading = false;
          // this.showEdit3 = false;
        } else {
          if (this.$refs.ckdcpfh.ckdSelection.length > 0) {
            let data = [];
            //采集需要出库的选中的单据
            this.$refs.ckdcpfh.ckdSelection.forEach((item) => {
              data.push({ pzbh: item.ckdh });
            });
            this.loading = true;
            executeCkdXK({ crkk: this.entrance, 限定出库口: '', data: data })
              .then((msg) => {
                this.loading = false;
                this.$message.success(msg);
                this.$refs.ckdcpfh.reloadCkd();
                this.showEdit3 = false;
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
              });
          } else {
            this.$message.warning('请先勾选需要执行的出库单据');
          }
        }
      },
      openEdit() {
        if (this.$refs.ckdcpfh.ckdSelection.length > 0) {
          this.showEdit = true;
        } else {
          this.$message.warning('请先勾选需要设置优先级的出库单据');
        }
      }
    }
  };
</script>

<style scoped></style>

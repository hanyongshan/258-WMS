<template>
    <div>
        <rk-main :djlx="djlx" :hasZlPane="true" :hasAddPermission="hasAddPermission"
            :hasGenPermission="hasGenPermission" :hasFinishPermission="hasFinishPermission"
            :hasUncheckPermission="hasUncheckPermission" :hasQueryPermission="hasQueryPermission"
            :hasPrintPermission="hasPrintPermission" :hasModifyPermission="hasModifyPermission"
            :hasDeletePermission="hasDeletePermission" :hasCreateCodePermission="hasCreateCodePermission"
            :hasDelInstPermission="hasDelInstPermission" :hasExecInstPermission="hasExecInstPermission"
            :hasManualInstPermission="hasManualInstPermission" :hasModifyInstPermission="hasModifyInstPermission"
            :cprkdColumns="cprkdColumns" :cprkdmxColumns="cprkdmxColumns" :cpkcxx_sfzc="cpkcxx_sfzc" ref="rkdcprk">
       <template slot="rkdappend">
        <el-button @click="openEdit" type="success" icon="el-icon-sort" class="ele-btn-icon" size="small"
          v-if="hasSetPriorityPermission">设置优先级
        </el-button>
      </template>
        </rk-main>
        <el-dialog :title="'选择优先级'" :visible.sync="showEdit" width="400px" :close-on-click-modal="false">
      <djyxj-select v-model="djyxj"></djyxj-select>
      <div slot="footer" class>
        <el-button type="primary" @click="updatePriority" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
    </div>
</template>

<script>
import rkMain from "@/skcomponents/rkMain.vue"
import djyxjSelect from '@/skcomponents/djyxj-select.vue';
import { setPriority } from '@/api/cprkgl/cprkgl';
export default {
    name: 'wwrk',
    components: { rkMain, djyxjSelect  },
    data() {
        return {
            djlx: '13',//采购入库
            showEdit: false,
            loading: false,
            cpkcxx_sfzc: '0',//库存是否暂存 0:否  1:是
            hasAddPermission: this.$hasPermission('cprk:wwrk:add'),
            hasGenPermission: this.$hasPermission('cprk:wwrk:generate'),
            hasFinishPermission: this.$hasPermission('cprk:wwrk:finish'),
            hasUncheckPermission: this.$hasPermission('cprk:wwrk:cancel'),
            hasQueryPermission: this.$hasPermission('cprk:wwrk:query'),
            hasPrintPermission: this.$hasPermission('cprk:wwrk:print'),
            hasModifyPermission: this.$hasPermission('cprk:wwrk:modify'),
            // hasCreateCodePermission: this.$hasPermission('cprk:cgrk:createcode'),
            hasCreateCodePermission: true,
            hasDeletePermission: this.$hasPermission('cprk:wwrk:delete'),
            hasDelInstPermission: this.$hasPermission('cprk:wwrk:deleteInst'),
            hasExecInstPermission: this.$hasPermission('cprk:wwrk:exec'),
            hasManualInstPermission: this.$hasPermission('cprk:wwrk:manual'),
            hasModifyInstPermission: this.$hasPermission('cprk:wwrk:modifyInst'),
            hasSetPriorityPermission: this.$hasPermission('cprk:wwrk:setPriority'),
            cprkdColumns: [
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
                    prop: 'ysdh',
                    label: '入库单号',
                    sortable: true,
                    showOverflowTooltip: true,
                    width: 110
                },
                {
                    prop: 'ysrq',
                    label: '入库日期',
                    showOverflowTooltip: true,
                    width: 110,
                    sortable: 'custom'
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
                    showOverflowTooltip: true,
                    width: 110,
                    slot: 'djlx',
                },
                // {
                //     prop: 'ghs',
                //     label: '供货商',
                //     showOverflowTooltip: true,
                //     width: 140,
                // },
                {
                    prop: 'yhm',
                    label: '操作人',
                    showOverflowTooltip: true,
                    width: 70,
                },
                {
                    prop: 'zl',
                    label: '质量状态',
                    showOverflowTooltip: true,
                    slot: 'zl',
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
                    prop: 'zt',
                    label: '状态',
                    slot: 'zt',
                    width: 80
                },
                {
                    prop: 'slr',
                    label: '库管员',
                    showOverflowTooltip: true,
                    width: 70,
                },
                {
                    prop: 'shr',
                    label: '审核人',
                    showOverflowTooltip: true,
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
                    showOverflowTooltip: true,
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
            cprkdmxColumns: [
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
                    prop: 'ysdh',
                    label: '入库单号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                    width: 100,
                },
                 {
                    prop: 'mxbh',
                    label: '明细编号',
                    width: 100,
                },
                // {
                //     prop: 'rERPck',
                //     label: 'ERP仓库',
                //     showOverflowTooltip: true,
                // },
                {
                    prop: 'djbh',
                    label: 'ERP单据编号',
                    showOverflowTooltip: true,
                    width: 170
                },
                {
                    prop: 'ddbh',
                    label: '质检报告号',
                    showOverflowTooltip: true,
                    width: 170
                },
                {
                    prop: 'scdw',
                    label: '供应商编码',
                    showOverflowTooltip: true,
                    width: 100
                },
               
                {
                    prop: 'rERPck',
                    label: 'ERP仓库',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'cpbh',
                    label: '品号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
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
                    label:  '规格',
                    showOverflowTooltip: true,
                    width: 200
                },
                // {
                //     prop: 'cpgg2',
                //     label:  '型号',
                //     showOverflowTooltip: true,
                // },
                {
                    prop: 'jldw',
                    label: '计量单位',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'lpxx',
                    label: '批号',
                    width: 160,
                    showOverflowTooltip: true,
                },
                {
                    prop: 'pmh',
                    label: '序列号',
                    width: 160,
                    showOverflowTooltip: true,
                },
                {
                    prop: 'rksl',
                    label: '应收数量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'yapsl',
                    label: '已安排数量',
                    showOverflowTooltip: true,
                    slot: 'yapsl',
                    width: 100,
                },
                {
                    prop: 'wapsl',
                    label: '未安排数量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'bz',
                    label: '备注',
                    showOverflowTooltip: true,
                },
            ],
            djyxj: '2',
        }
    },
    methods: {
    updatePriority() {
      let data = []
      this.$refs.rkdcprk.rkdSelection.forEach((item) => {
        data.push(item.ysdh)
      })
      this.loading = true;
      setPriority({ 'data': data, 'priority': this.djyxj }).then((msg) => {
        this.loading = false;
        this.$message.success(msg)
        this.$refs.rkdcprk.reloadRkd()
        this.showEdit = false
      }).catch(e => {
        this.loading = false;
        this.$message.error(e.message);
      })
    },
    openEdit() {
      if (this.$refs.rkdcprk.rkdSelection.length > 0) {
        this.showEdit = true;
      }
      else {
        this.$message.warning('请先勾选需要设置优先级的出库单据');
      }
    },

    }
}
</script>

<style scoped>

</style>


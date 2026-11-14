<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table
                ref="table"
                row-key="mxbh"
                :datasource="datasource"
                :columns="columns"
                :need-page="false"
                :selection.sync="selection"
                :max-height="height.height2"
                @update:selection="selectionChange"
                @done="done"
                :summary-method="getSummaries"
                show-summary
                highlight-current-row
                @update:current="currentChange"
                size="mini"
                :cache-key="lx+'rkdmxpane'"
            >
            <template slot="toolbar">
                    <el-button @click="createCode" type="success" icon="el-icon-printer" class="ele-btn-icon" size="small" >生成条码
                    </el-button>
                    <slot name="rkdappend" />
                </template>
                <template slot="yapsl" slot-scope="{row}">
                    <span v-html="getCellRender('yapsl', row)"></span>
                </template>
            </ele-pro-table>
        </el-card>
    </div>
</template>

<script>

import { listrkdmx,createRkdCode } from '@/api/cprkgl/cprkgl';
import BigNumber from "bignumber.js";
export default {
    name: 'Department',
    components: {},
    props: {
        lx: [String],
        height: [String, Number, Object],
          columns: {
            type: Array,
            default() {
                return [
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
                },
                {
                    prop: 'mxbh',
                    label: '明细编号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                },
                {
                    prop: 'rERPck',
                    label: '收料仓库',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                },
                {
                    prop: 'cpbh',
                    label: '物料编号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                },
                {
                    prop: 'cpmc',
                    label: '物料名称',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'cpgg1',
                    label: '物料规格',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'cpgg2',
                    label: '物料材质',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'cpgg3',
                    label: '品牌',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'jldw',
                    label: '计量单位',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'lpxx',
                    label: '批号',
                    showOverflowTooltip: true,
                },
                   {
                    prop: 'wzlb',
                    label: '类别',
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
            ]
            }
        }
    },
    data() {
        return {
            // 表格选中数据
            selection: [],

            tableData: []

        };
    },

    methods: {
        createCode() {
            var rkdmxs = this.selection.map((item)=>{
                return item.mxbh
            })
            console.log(rkdmxs)
            createRkdCode({mxbhs:rkdmxs}).then(res => {
                this.$message({ type: 'success', message: res });
                this.loading = false;

                this.reload();
                this.showEdit = false
            }).catch(e => {
                this.loading = false;
                this.$message.error(e.message);
            });
        },

        selectionChange(selection) {
            this.$emit('mxselection-change', selection);
        },
        /* 表格数据源 */
        datasource({ where }) {
            if (JSON.stringify(where) != '{}') {
                return listrkdmx({
                    ...where, fields: this.createFields().toString()
                })
            }
            else {
                return []
            }
        },

        /* 刷新表格 */
        reload(where) {
              if (where === null) {
                this.$refs.table.reload({'where': {}});
            }
            else
            {
                this.$refs.table.reload({ where: where });
            }
        },
        createFields() {
            let arry = []
            this.columns.filter(item => {
                if (item.prop != null) {
                    arry.push(item.prop)
                }
            })
            return arry
        },
        done(res) {
            this.tableData = res.data
            this.$refs.table.setCurrentRow(res.data[0])
            this.$refs.table.clearSelection()
            this.$refs.table.toggleAllSelection()
            if (this.tableData && this.tableData.length > 0) {
                this.$emit('mxdata-change', true);
            }
            else {
                this.$emit('mxdata-change', false);
            }
        },
        getTabledata() {
            return this.tableData
        },
        getSummaries(param) {
            // console.log(param);
            const { columns, data } = param
            const sums = []
            columns.forEach((column, index) => {
                if (index === 0) {
                    sums[index] = '合计'
                    return
                }
                if (column.property === undefined || column.property.indexOf('sl') === -1) {
                    return
                }
                const values = data.map((item) => BigNumber(item[column.property]))
                if (!values.every((value) => isNaN(value))) {
                    sums[index] = values.reduce((prev, curr) => {
                        const value = BigNumber(curr)
                        if (!isNaN(value)) {
                            return BigNumber(prev).plus(BigNumber(curr));
                        } else {
                            return BigNumber(prev)
                        }
                    }, 0)
                    sums[index] += ' '
                } else {
                    sums[index] = ' '
                }
            })
            return sums
        },
        getCellRender(field, row) {
            let temp = ''
            let color = ''
            if (field === 'yapsl') {
                temp = row.yapsl
                if (row.rksl - row.yapsl > 0) {
                    color = '#FFD700'
                }
                else if (row.rksl - row.yapsl === 0) {
                    color = '#228B22'
                }
                else {
                    color = '#DC143C'
                }
                temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' + row.yapsl + '</span><br/>'
            }
            return temp
        },
        currentChange(row) {
            this.$emit('current-change', row);
        },
    },
}
</script>

<style scoped>
</style>


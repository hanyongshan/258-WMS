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
                size="mini"
            >
                <template slot="yapsl" slot-scope="{row}">
                    <span v-html="getCellRender('yapsl', row)"></span>
                </template>
                <template slot="Status" slot-scope="{row}">
                    <span v-html="getCellRender('Status', row)"></span>
                </template>
            </ele-pro-table>
        </el-card>
    </div>
</template>

<script>


import { listcpprkdmx} from '@/api/cppdy/dygl';
import { listDmMc } from '@/api/common/simpleData'
export default {
    name: 'Department',
    components: {},
    props: {
        height: [String, Number, Object],
    },
    data() {
        return {
            // 表格选中数据
            selection: [],

            StatusData: [],
          

            tableData: [],
            // 表格列配置
            columns: [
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
                    prop: 'wmsin_id',
                    label: '入库单号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                },
               {
                    prop: 'Bar_code',
                    label: '条码',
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
                    prop: 'Lotno',
                    label: '批号',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'Quant_Raw',
                    label: '原始包装数量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'Quant',
                    label: '当前包装数量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'ghs',
                    label: '生产厂商',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'Status',
                    label: '状态',
                    showOverflowTooltip: true,
                     slot: 'Status'
                },
                {
                    prop: 'tpbh',
                    label: '托盘号',
                    showOverflowTooltip: true,
                }
            ],
        };
    },
   created() {
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'WMS_PRODUCT_CODE.Status' }).then(response => {
            this.StatusData = response
        });
    },
    methods: {
        selectionChange(selection) {
            this.$emit('mxselection-change', selection);
        },
        /* 表格数据源 */
        datasource({ where }) {
            if (JSON.stringify(where) != '{}') {
                return listcpprkdmx({
                    ...where, fields: this.createFields().toString()
                })
            }
            else {
                return []
            }
        },

        /* 刷新表格 */
        reload(where) {
            this.$refs.table.reload({ where: where });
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
            const { columns, data } = param
            const sums = []
            columns.forEach((column, index) => {
                if (index === 0) {
                    sums[index] = '合计'
                    return
                }
                if (column.property === undefined || column.property.indexOf('uant') === -1) {
                    return
                }
                const values = data.map((item) => Number(item[column.property]))
                if (!values.every((value) => isNaN(value))) {
                    sums[index] = values.reduce((prev, curr) => {
                        const value = Number(curr)
                        if (!isNaN(value)) {
                            return prev + curr
                        } else {
                            return prev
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
               else  if (field === 'Status') {
                temp = row.Status
                this.StatusData.some((item) => {
                    if (item.dm === row.Status) {
                        if (row.Status === '0') {
                            color = '#FF6A6A'
                        }
                        else if (row.Status === '1') {
                            color = '#FFA500'
                        }
                        else if (row.Status === '2') {
                            color = '#00FF00'
                        }
                        else if (row.Status === '3') {
                            color = '#008B45'
                        }
                        else {
                            color = '#FF69B4'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            return temp
        },
    },
}
</script>

<style scoped>
</style>


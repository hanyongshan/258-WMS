<template>
    <div class="ele-body itemTrading">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table ref="table" row-key="zlbh" :datasource="datasource" :columns="columns" :need-page="false"
                :max-height="height.height2"  :summary-method="getSummaries" show-summary  @done="done"
                highlight-current-row size="mini" border>
                <template slot="zlzt" slot-scope="{row}">
                    <span v-html="getCellRender('zlzt', row)"></span>
                </template>
            </ele-pro-table>
        </el-card>
    </div>
</template>

<script>
    import {
        listTransferdata
    } from '@/api/transfer/other';
    export default {
        name: 'Department',
        components: {},
        updated() {
            this.$nextTick(() => {
                this.$refs.table.doLayout()
            })
        },
        props: {
            height: [String, Number, Object],
            columns: {
                type: Array,
                default() {
                    return [
                        {
                            columnKey: 'index',
                            type: 'index',
                            width: 45,
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        {
                            prop: 'cpbh',
                            label: '品号',
                            align: 'center',
                            sortable: 'custom',
                            showOverflowTooltip: true
                        },
                        {
                            prop: 'cpmc',
                            label: '品名',
                            sortable: 'custom',
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        // {
                        //     prop: 'cpgg1',
                        //     label: this.$t('table.cpgg1'),
                        //     sortable: 'custom',
                        //     align: 'center',
                        //     showOverflowTooltip: true
                        // },
                        {
                            prop: 'lpxx',
                            label: '批号',
                            sortable: 'custom',
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        {
                            prop: 'pmh',
                            label: '序列号',
                            sortable: 'custom',
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        {
                            prop: 'zlzt',
                            label: '质量状态',
                            sortable: 'custom',
                            align: 'center',
                            showOverflowTooltip: true,
                            slot: 'zlzt'
                        },
                        // {
                        //     prop: 'gydw',
                        //     label: '生产单位',
                        //     sortable: 'custom',
                        //     align: 'center',
                        //     showOverflowTooltip: true
                        // },
                        {
                            prop: 'ykcs',
                            label: '原库存数量',
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        {
                            prop: 'sl',
                            label: '转移数量',
                            align: 'center',
                            showOverflowTooltip: true
                        },
                        // {
                        //     prop: 'jldw',
                        //     label: '计量单位',
                        //     align: 'center',
                        //     showOverflowTooltip: true
                        // },
                        {
                            prop: 'rksj',
                            label: '入库时间',
                            sortable: 'custom',
                            align: 'center',
                            showOverflowTooltip: true,
                            minWidth: 120,
                        }
                    ];
                }
            },
        },
        data() {
            return {
                loading: false,
            };
        },
        methods: {
            /* 表格数据源 */
            datasource({ where }) {
                if (JSON.stringify(where) != '{}') {
                    return listTransferdata({
                        ...where, fields: this.createFields().toString()
                    })
                }
                else {
                    return []
                }
            },
            getCellRender(field, row) {
                let temp = ''
                let color = ''
                let label = '';
                if (field === 'zlzt') {
                    temp = row.yapsl
                    if (row.zlzt === 2) {
                        color = '#FFD700'
                        label = '合格品'
                    }
                    else if (row.zlzt === 1 || row.zlzt === 0) {
                        color = '#228B22'
                        label = '不合格'
                    }
                    else {
                        color = '#DC143C'
                    }
                    temp =
                        '<span style="color:black;display:inline-block;background-color:' +
                        color +
                        ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' +
                        label +
                        '</span><br/>';
                }
                return temp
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
            getSummaries(param) {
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
            openEdit(row) {
                Object.assign(this.form, row);
                this.showEdit = true;
            },
        },
    }
</script>

<style scoped>

</style>
<style>
    .itemTrading .el-table {
        overflow: auto;
    }
</style>
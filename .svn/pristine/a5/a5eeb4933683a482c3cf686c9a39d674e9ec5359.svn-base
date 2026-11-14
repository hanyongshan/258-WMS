<template>
    <div class="ele-body itemTrading">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table ref="table" row-key="mxbh" :datasource="datasource" :columns="columns" :need-page="false"
                :selection.sync="selection" :max-height="height.height2" @update:selection="selectionChange"
                @update:current="currentChange" @done="done" :summary-method="getSummaries" show-summary
                highlight-current-row size="mini" border :cache-key="lx+'ckdmxpane'">
                <template slot="yapsl" slot-scope="{row}">
                    <span v-html="getCellRender('yapsl', row)"></span>
                </template>
                <template slot="action" slot-scope="{row}">
                    <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasMxModifyPermission"
                        @click="openEdit(row)">修改</el-link>
                </template>
            </ele-pro-table>
        </el-card>
        <el-dialog title="修改明细" :visible.sync="showEdit" width="300px" @closed="handleClose"
            :close-on-click-modal="false">
            <el-form ref="form" :model="form" label-width="100px" label-position="center"
                custom-class="ele-dialog-form">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="明细编号" prop="mxbh">
                            <el-input v-model="form.mxbh" :disabled="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="物料编号" prop="cpbh">
                            <el-input v-model="form.cpbh" :disabled="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="物料名称" prop="cpmc">
                            <el-input v-model="form.cpmc" :disabled="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="批次" prop="lpxx">
                            <el-input v-model="form.lpxx" :disabled="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="数量" prop="shsl">
                            <el-input v-model="form.shsl" :disabled="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <!-- <el-row>
                    <el-col :span="24">
                        <el-form-item label="已安排数量" prop="yapsl">
                            <el-input v-model="form.yapsl" :disabled="false" />
                        </el-form-item>
                    </el-col>
                </el-row> -->
            </el-form>
            <div slot="footer" class>
                <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
                <el-button @click="showEdit = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>

import { listckdmx, updateCkdMxByMxbh } from '@/api/cpckgl/cpckgl';
import BigNumber from "bignumber.js";
const DEFAULT_FORM = {
    mxbh: undefined,
    cpbh: undefined,
    cpmc: undefined,
    shsl: undefined,
    lpxx: undefined,
    ckdh: undefined,
    yapsl:undefined
};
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
        lx: [String],
        hasMxModifyPermission: Boolean,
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
                        prop: 'ckdh',
                        label: '出库单号',
                        showOverflowTooltip: true,
                        sortable: true,
                    },
                    {
                        prop: 'mxbh',
                        label: '明细编号',
                        showOverflowTooltip: true,
                        sortable: true,
                    },
                    {
                        prop: 'cERPck',
                        label: '发料仓库',
                        showOverflowTooltip: true,
                        sortable: true,
                    },
                    {
                        prop: 'cpbh',
                        label: '物料编号',
                        showOverflowTooltip: true,
                        sortable: true,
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
                        prop: 'shsl',
                        label: '请领数量',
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
                    {
                        columnKey: 'action',
                        label: '操作',
                        width: 130,
                        align: 'center',
                        resizable: false,
                        slot: 'action'
                    }
                ];
            }
        },
    },
    data() {
        return {
            loading: false,
            showEdit: false,
            form: { ...DEFAULT_FORM },
            // 表格选中数据
            selection: [],

            tableData: [],
        };
    },

    methods: {
        selectionChange(selection) {
            this.$emit('mxselection-change', selection);
        },
        /* 表格数据源 */
        datasource({ where }) {
            if (JSON.stringify(where) != '{}') {
                return listckdmx({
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
            else {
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
            return this.selection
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
                if (row.shsl - row.yapsl > 0) {
                    color = '#FFD700'
                }
                else if (row.shsl - row.yapsl === 0) {
                    color = '#228B22'
                }
                else {
                    color = '#DC143C'
                }
                temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' + row.yapsl + '</span><br/>'
            }
            return temp
        },
        setCurrentRow(row) {
            this.$refs.table.setCurrentRow(row)
        },
        openEdit(row) {
            Object.assign(this.form, row);
            this.showEdit = true;
        },
        handleClose() {
            this.form = { ...DEFAULT_FORM };
            this.$refs.form.resetFields();

        },
        handleSubmit() {
            this.loading = true;
            updateCkdMxByMxbh(this.form)
                .then((msg) => {
                    this.loading = false;
                    this.$message.success(msg);
                    this.handleClose();
                    this.reload();
                    this.showEdit = false;
                })
                .catch((e) => {
                    this.loading = false;
                    this.$message.error(e.message);
                });
        },
        currentChange(row) {
            this.$emit('current-change', row);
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

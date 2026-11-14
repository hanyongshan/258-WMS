<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table ref="table" row-key="mxbh" @done="done" :datasource="datasource" :columns="columns"
                :need-page="false" :selection.sync="selection" :max-height="height.height2" highlight-current-row
                @row-dblclick="dbSelected" size="mini" :cache-key="lx + 'rkzlpane'">
                <template slot="toolbar">
                   
                    <el-button @click="refresh" type="success" icon="el-icon-refresh-right" class="ele-btn-icon"
                        size="small">刷新</el-button>
                    <el-button @click="removeInstruction" type="danger" icon="el-icon-delete" class="ele-btn-icon"
                        v-if="hasDelInstPermission" size="small">删除指令</el-button>
                    <el-button @click="executeSelectedInst('PICK_OUT')" type="primary" icon="el-icon-_share"
                        class="ele-btn-icon" v-if="hasExecInstPermission" size="small">取出托盘</el-button>
                    <el-button @click="executeSelectedInst('IN')" type="primary" icon="el-icon-_share" class="ele-btn-icon"
                        v-if="hasExecInstPermission" size="small">送入托盘</el-button>
                    <el-button @click="doFinishOrCancel(5)" type="warning" icon="el-icon-lock" class="ele-btn-icon"
                        v-if="hasManualInstPermission" size="small">标示完成</el-button>
                    <el-button @click="doFinishOrCancel(7)" type="warning" icon="el-icon-unlock" class="ele-btn-icon"
                        v-if="hasManualInstPermission" size="small">取消完成</el-button>
                        <span  style="position: relative;left: 600px;top: 2px;">请选择出入库口</span>
                </template>
                
                <template slot="zt" slot-scope="{row}">
                   <span v-html="getZlztCellRender('zt', row)"></span>
                </template>
                <template slot="qczt" slot-scope="{row}">
                    <span v-html="getZlztCellRender('qczt', row)"></span>
                </template>
                <template slot="action" slot-scope="{row}">
                    <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyInstPermission"
                        @click="openEdit(row)">修改</el-link>
                    <el-popconfirm class="ele-action" title="确定要删除此指令吗？" @confirm="removeOne(row)">
                        <el-link type="danger" slot="reference" :underline="false" v-if="hasDelInstPermission"
                            icon="el-icon-delete">删除</el-link>
                    </el-popconfirm>
                </template>
                <template slot="toolkit">
                    <crkk-select v-model="entrance" style="width: 210px;margin-right:10px"></crkk-select>
                </template>
            </ele-pro-table>
        </el-card>
        <el-dialog title="修改指令" :visible.sync="showEdit" width="300px" @closed="handleClose" :close-on-click-modal="false">
            <el-form ref="form" :model="form" label-width="100px" label-position="center" custom-class="ele-dialog-form">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="库位号" prop="kwbh">
                            <el-input v-model="form.kwbh" :disabled="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="托盘号" prop="tpbh">
                            <el-input v-model="form.tpbh" :disabled="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="放入数量" prop="sl">
                            <el-input v-model="form.sl" :disabled="false" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class>
                <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
                <el-button @click="showEdit = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>

import { listrkdmxzl, maintainCprkzl } from '@/api/cprkgl/cprkgl';
import crkkSelect from '@/skcomponents/crkk-select.vue';
const DEFAULT_FORM = {
    kwbh: undefined, tpbh: undefined, mxbh: undefined, sl: undefined, jlh: undefined, pzbh: undefined
};
export default {
    name: 'cprkzl',
    components: { crkkSelect },
    props: {
        height: [String, Number, Object],
        hasDelInstPermission: Boolean,
        hasExecInstPermission: Boolean,
        hasManualInstPermission: Boolean,
        hasModifyInstPermission: Boolean,
        lx: [String],
    },
    data() {
        return {
            rkdxx: [], //关联的入库单信息
            form: { ...DEFAULT_FORM },
            // 表格选中数据
            selection: [],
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
                    prop: 'pzbh',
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
                    prop: 'cpbh',
                    label: '品号',
                    showOverflowTooltip: true,
                    sortable: 'custom',
                },
                {
                    prop: 'cpmc',
                    label: '品名',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'pmh',
                    label: '序列号',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'lpxx',
                    label: '批号',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'sl',
                    label: '放入数量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'kwbh',
                    label: '库位编号',
                    sortable: true,
                    showOverflowTooltip: true,
                },
                {
                    prop: 'tpbh',
                    label: '托盘编号',
                    sortable: true,
                    showOverflowTooltip: true,
                },
                {
                    prop: 'zt',
                    label: '入库状态',
                    showOverflowTooltip: true,
                    slot: 'zt',
                },
                {
                    prop: 'qczt',
                    label: '取出状态',
                    showOverflowTooltip: true,
                    slot: 'qczt',
                },
                {
                    prop: 'txm',
                    label: '条码号',
                    sortable: true,
                    showOverflowTooltip: true,
                },
                {
                    prop: 'zlbh',
                    label: '指令号',
                    sortable: true,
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
            // 当前编辑数据
            current: null,
            // 是否显示编辑弹窗
            showEdit: false,
            tableData: [],//表格内的数据
            loading: false,
            entrance: null,
        };
    },

    methods: {
        /* 表格数据源 */
        datasource({ where }) {
            if (JSON.stringify(where) != '{}') {
                return listrkdmxzl({
                    ...where, fields: this.createFields().toString() + ',jlh,ykcs'
                })
            }
            else {
                return []
            }
        },
        /* 刷新表格 */
        reload(where) {
            if (where === null) {
                this.$refs.table.reload({ 'where': {} });
            }
            else {
                this.$refs.table.reload({ where: where });
            }
        },
        /* 显示编辑 */
        openEdit(row) {
            this.current = JSON.parse(JSON.stringify(row))
            Object.assign(this.form, row);
            this.showEdit = true;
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
        handleClose() {
            this.form = { ...DEFAULT_FORM }
            this.$refs.form.resetFields()
            this.current = {}
        },
        dbSelected(row) {
            Object.assign(this.form, row);
            this.showEdit = true
            this.current = JSON.parse(JSON.stringify(row))
        },
        refresh() {
            this.$refs.table.reload();
        },
        getZlztCellRender(field, row) {
            let temp = ''
            let color = ''
            let label = ''
            let value = undefined
            if (field === 'zt') {
                value = row.zt
            }
            else if (field === 'qczt') {
                value = row.qczt
            }
            if (value === '0') {
                color = 'white'
                label = '就绪'
            }
            else if (value === '1') {
                color = '#DDAA00'
                label = '执行中'
            }
            else if (value === '2') {
                color = 'green'
                label = '完成'
            }
            else if (value === '3') {
                color = 'red'
                label = '满入'
            }
            else if (value === '4') {
                color = 'red'
                label = '空出'
            }
            temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;width:55px;">' + label + '</span><br/>'
            return temp
        },
        handleSubmit() {
            let temp = this.form
            temp.rksl = temp.sl
            this.current.rksl = this.current.sl
            this.loading = true
            maintainCprkzl({ 'data': [this.current, temp], 'type': 2 }).then((msg) => {
                this.loading = false;
                this.$message.success(msg)
                this.handleClose()
                this.refresh()
                this.showEdit = false
            })
                .catch((e) => {
                    this.loading = false;
                    this.$message.error(e.message);
                });
        },
        removeInstruction() {
            if (this.selection.length === 0) {
                this.$message.warning('请勾选指令')
            }
            else {
                try {
                    this.selection.map((item) => {
                        if (item.zt === '2') {
                            throw new Error('指令已经完成,不能删除');
                        }
                    })
                }
                catch (e) {
                    this.$message.error(e.message);
                    return;
                }
                maintainCprkzl({ 'data': this.selection, 'type': 3 }).then((msg) => {
                    this.$message.success(msg)
                    this.refresh()
                })
                    .catch((e) => {
                        this.$message.error(e.message);
                    });
            }
        },
        removeOne(row) {
            if (row.zt === '2') {
                this.$message.error('指令已经完成,不能删除');
            }
            else {
                maintainCprkzl({ 'data': [row], 'type': 3 }).then((msg) => {
                    this.$message.success(msg)
                    this.refresh()
                })
                    .catch((e) => {
                        this.$message.error(e.message);
                    });
            }
        },
        //标示完成或者取消完成
        doFinishOrCancel(lx) {
            if (this.selection.length === 0) {
                this.$message.warning('请勾选指令')
            }
            else {
                const loading = this.$loading({ lock: true });
                let temp = []
                this.selection.map((item) => {
                    if (temp.indexOf(item.zlbh) < 0) {
                        temp.push(item.zlbh)
                    }
                })
                maintainCprkzl({ 'data': temp, 'type': lx, 'table': 'cprkzl' }).then((msg) => {
                    loading.close();
                    this.$message.success(msg)
                    this.refresh()
                })
                    .catch((e) => {
                        loading.close();
                        this.$message.error(e.message)
                    });
            }
        },
        executeSelectedInst(lx) {
            if (this.selection.length === 0) {
                this.$message.warning('请勾选指令')
            }
            else if (this.rkdxx.length === 0) {
                this.$message.warning('未找到入库单信息')
            }
            else {
                const loading = this.$loading({ lock: true })
                let temp = []
                let para = []
                let statusField = 'zt'
                let instType = '入库'
                this.selection.map((item) => {
                    if (temp.indexOf(item.zlbh) < 0) {
                        let fromKwbh = ''
                        let toKwbh = ''
                        if (lx === 'PICK_OUT') {
                            statusField = 'qczt'
                            fromKwbh = item.kwbh
                            instType = '整盘出库'
                            this.rkdxx.forEach(element => {
                                if (element.sflz == 1 && element.ysdh == item.pzbh) //蓝字---入库
                                {
                                    instType = '拣选出库'
                                }
                                else if (element.sflz == 0 && element.ysdh == item.pzbh) { //红冲
                                    let cksl = 0
                                    this.table.forEach(oneRow => {
                                        cksl += oneRow.sl
                                    })
                                    if (cksl - item.ykcs < 0) {
                                        instType = '拣选出库'
                                    }
                                }
                            });
                        }
                        else { //送入托盘
                            toKwbh = item.kwbh
                        }
                        let data = {
                            table: 'cprkzl',
                            statusColumn: statusField,
                            ckdm: item.ckmc,
                            no: item.zlbh,
                            carrier: item.tpbh,
                            type: instType,
                            from: fromKwbh,
                            to: toKwbh,
                            producer: this.entrance
                        }
                        temp.push(item.zlbh)
                        para.push(data)
                    }
                })
                maintainCprkzl({ 'data': temp, 'type': 100, 'table': 'cprkzl', 'entrance': this.entrance, 'inst': para }).
                    then((msg) => {
                        this.refresh()
                        loading.close();
                        this.$message.success(msg)
                    })
                    .catch((e) => {
                        loading.close();
                        this.$message.error(e.message)
                    });
            }
        },
        setRkdxx(para) {
            this.rkdxx = para
        },
        done(res) {
            this.tableData = res.data
            this.$refs.table.setCurrentRow(res.data[0])
        },
    },
    // watch: {
    //     entrance() {
    //         console.log(this.entrance)
    //     }
    // }
}
</script>

<style scoped></style>

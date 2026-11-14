<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 搜索表单 -->
            <el-form ref="whereForm" :model="where" label-width="77px" class="ele-form-search"
                @keyup.enter.native="reload" @submit.native.prevent>
                <el-row :gutter="21">
                    <el-col :md="5" :sm="12">
                        <el-form-item label="产品编号:">
                            <el-input clearable v-model="where.cpbh" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :md="5" :sm="12">
                        <el-form-item label="产品名称:">
                            <el-input clearable v-model="where.cpmc" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :md="5" :sm="12">
                        <el-form-item label="ERP仓库:">
                            <el-input clearable v-model="where.ERPck" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :md="5" :sm="12">
                        <el-form-item label="差异筛选:">
                            <el-select v-model="where.cysFilter" clearable placeholder="全部">
                                <el-option label="差异>0" value="gt0"></el-option>
                                <el-option label="差异<0" value="lt0"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :md="9" :sm="12">
                        <el-form-item>
                            <div class="ele-form-actions">
                                <el-button type="primary" icon="el-icon-search" class="ele-btn-icon"
                                    @click="reload">查询</el-button>
                                <el-button @click="reset">重置</el-button>
                                <el-button icon="el-icon-download" type="success" class="ele-btn-icon"
                                    @click="exportBas">导出当前页</el-button>
                                <el-button icon="el-icon-download" type="success" class="ele-btn-icon"
                                    @click="exportBas2">导出全部页</el-button>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <!-- 数据表格 -->
            <ele-pro-table ref="table" :where="where" :datasource="datasource" :columns="columns" class="content"
                :summary-method="getSummaries" show-summary :need-page="true" :selection.sync="selection"
                :pageSizes="[20, 70, 100]" :pageSize="20" @done="done" :toolkit="null" :toolbar="false" size="mini"
                cache-key="currentkwkcTable">
                <template slot="cys" slot-scope="{row}">
                    <span v-html="getCellRender('cys', row)"></span>
                </template>
            </ele-pro-table>
        </el-card>
    </div>
</template>
<script>
import { listDmMc, listSqlDataWithPage, listSqlData } from '@/api/common/simpleData';
import { utils, writeFile } from 'xlsx';
import BigNumber from "bignumber.js";
export default {
    name: 'CPKCXX',
    components: {},
    data() {
        return {
            // 表格列配置
            columns: [
                {
                    columnKey: 'index',
                    type: 'index',
                    width: 55,
                    align: 'center',
                },
                {
                    prop: 'cpbh',
                    label: '品号',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 120
                },
                {
                    prop: 'cpmc',
                    label: '品名',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 150
                },
                {
                    prop: 'cpgg1',
                    label: '规格',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 150
                },
                {
                    prop: 'sl',
                    label: 'WMS数量',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 80,
                },
                {
                    prop: 'NCC库存数量',
                    label: 'NCC数量',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 80,
                    formatter: (row) => {
                        const val = row['NCC库存数量'];
                        return val == null ? '' : Math.round(Number(val));
                    }
                },
                {
                    prop: 'cys',
                    label: '差异数量',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 80,
                    slot: 'cys'
                },
                {
                    prop: 'jldw',
                    label: '计量单位',
                    sortable: true,
                    showOverflowTooltip: true,
                    minWidth: 100
                },
                {
                    prop: 'ERPck',
                    label: 'ERP仓库',
                    showOverflowTooltip: true
                }
            ],
            // 表格搜索条件
            where: {},
            // 表格选中数据
            selection: [],
            showArrangeEdit: false,
            tableData: [],
            zlztData: [],
            currpage: 1,
        };
    },
    mounted() {
        this.getzlzt()
    },
    watch: {
        where: {
            handler: function () {
                this.currpage = 1
            },
        }
    },
    created() {
    },
    methods: {
        datasource({ page, limit, where }) {
            // let sql = 'select ' + this.createFilds().toString() + ",COUNT(*) OVER(PARTITION BY '') AS total" + ' from v_report_kcbd '
            // var and = false
            // var extra = ''
            // if (!this.$clientUtil.isNull(where.cpbh)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     extra += "(cpbh like '%" + where.cpbh + "%')"
            //     and = true
            // }
            // if (!this.$clientUtil.isNull(where.cpmc)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     extra += "(cpmc like '%" + where.cpmc + "%')"
            //     and = true
            // }
            // if (!this.$clientUtil.isNull(where.ERPck)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     extra += "(ERPck like '%" + where.ERPck + "%')"
            //     and = true
            // }
            // if (!this.$clientUtil.isNull(where.cpgg1)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     extra += "(cpgg1 like '%" + where.cpgg1 + "%')"
            //     and = true
            // }
            // if (!this.$clientUtil.isNull(where.sl)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     extra += "(sl > " + where.sl + ")"
            //     and = true
            // }
            // if (!this.$clientUtil.isNull(where.cysFilter)) {
            //     if (and) {
            //         extra += ' and '
            //     }
            //     if (where.cysFilter === 'gt0') {
            //         extra += "cys > 0"
            //     } else if (where.cysFilter === 'lt0') {
            //         extra += "cys < 0"
            //     }
            //     and = true
            // }
            // if (extra.length > 0) {
            //     sql += ' where ' + extra
            // }
            // sql += ' order by cpmc,cpgg1,cpbh'
            // sql += ' OFFSET ' + (page - 1) * limit + ' ROWS FETCH NEXT ' + limit + ' ROWS ONLY'
            // console.log(sql)
            let sql = 'EXEC sp_GetKcDiff '
            if (!this.$clientUtil.isNull(where.cysFilter)) {
                if (where.cysFilter === 'gt0') {
                    sql += '2'
                } else if (where.cysFilter === 'lt0') {
                    sql += '3'
                }
            } else {
                sql += '1'
            }
            sql += ',' + page
            sql += ',' + limit
            return listSqlDataWithPage({ sql });
        },
        done(res) {
            this.tableData = res.data
        },
        createFilds() {
            let arry = []
            this.columns.filter(item => {
                if (item.prop != null) {
                    arry.push(item.prop)
                }
            })
            return arry
        },
        getzlzt() {
            listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ZL' })
                .then((list) => {
                    this.zlztData = list;
                })
                .catch((e) => {
                    this.$message.error(e.message);
                });
        },
        query() {
            this.$refs.table.reload({ page: this.currpage, where: this.where });
        },
        search(where, page) {
            this.where = where
            this.currpage = page
            this.query();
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
        openHideModalDialog() {
            this.showArrangeEdit = true
        },
        getCellRender(field, row) {
            let temp = ''
            let color = ''
            if (field === 'cys') {
                // 四舍五入取整
                const val = Math.round(Number(row.cys));
                if (val < 0) {
                    color = '#DC143C' //红色
                } else if (val > 0) {
                    color = '#FFD700' //黄色
                } else {
                    color = '' //等于0无背景色
                }
                temp = `<span style="color:black;display:inline-block;background-color:${color};padding:0px 10px;border-radius: 1em;">${val}</span>`
            }
            return temp
        },
        getSummaries(param) {
            const { columns, data } = param
            const sums = []
            columns.forEach((column, index) => {
                if (index === 0) {
                    sums[index] = '合计'
                    return
                }
                // sl、NCC库存数量、cys三列做合计
                if (column.property === undefined || !['sl', 'NCC库存数量', 'cys'].includes(column.property)) {
                    return
                }
                const values = data.map((item) => BigNumber(item[column.property] ?? 0))
                if (!values.every((value) => value.isNaN())) {
                    sums[index] = values.reduce((prev, curr) => {
                        return prev.plus(curr);
                    }, new BigNumber(0))
                    sums[index] = sums[index].toFixed(0) //合计行取整
                } else {
                    sums[index] = ' '
                }
            })
            return sums
        },
        /* 导出excel */
        exportBas() {
            let arryHead = []
            let arryFields = []
            this.columns.filter(item => {
                if (item.prop != null) {
                    arryHead.push(item.label)
                    arryFields.push(item.prop)
                }
            })
            const array = [
                arryHead
            ];
            this.tableData.forEach((d) => {
                let one = []
                arryFields.forEach((oneField) => {
                    for (let k of Object.keys(d)) {
                        if (oneField === k) {
                            if (oneField === 'shsj' || oneField === 'rksj') {
                                one.push(this.$util.toDateString(d[k]))
                            } else if (oneField === 'NCC库存数量') {
                                // 导出时取整
                                const num = Number(d[k]);
                                one.push(isNaN(num) ? '' : Math.round(num));
                            } else if (oneField === 'cys') {
                                // 导出时取整
                                const num = Number(d[k]);
                                one.push(isNaN(num) ? '' : Math.round(num));
                            } else {
                                one.push(d[k])
                            }
                        }
                    }
                })
                array.push(one)
            });
            const sheetName = 'Sheet1';
            const workbook = {
                SheetNames: [sheetName],
                Sheets: {}
            };
            workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
            writeFile(workbook, '当前库存明细.xlsx');
        },
        exportBas2() {
            let arryHead = []
            let arryFields = []
            this.columns.filter(item => {
                if (item.prop != null) {
                    arryHead.push(item.label)
                    arryFields.push(item.prop)
                }
            })
            const array = [arryHead]

            // 1. 根据where.cysFilter确定QueryType
            let queryType = 1
            if (this.where.cysFilter === 'gt0') queryType = 2
            if (this.where.cysFilter === 'lt0') queryType = 3

            // 调用【导出专用无分页存储过程 sp_GetKcDiff_All】
            let sql = `EXEC sp_GetKcDiff_All ${queryType}`
            listSqlData({ sql })
                .then((allRawData) => {
                    // ========== 前端内存过滤：品号、品名、ERP仓库模糊匹配 ==========
                    let filterList = allRawData
                    // 产品编号模糊
                    if (!this.$clientUtil.isNull(this.where.cpbh)) {
                        const kw = this.where.cpbh.trim().toLowerCase()
                        filterList = filterList.filter(item => String(item.cpbh ?? '').toLowerCase().includes(kw))
                    }
                    // 产品名称模糊
                    if (!this.$clientUtil.isNull(this.where.cpmc)) {
                        const kw = this.where.cpmc.trim().toLowerCase()
                        filterList = filterList.filter(item => String(item.cpmc ?? '').toLowerCase().includes(kw))
                    }
                    // ERP仓库模糊
                    if (!this.$clientUtil.isNull(this.where.ERPck)) {
                        const kw = this.where.ERPck.trim().toLowerCase()
                        filterList = filterList.filter(item => String(item.ERPck ?? '').toLowerCase().includes(kw))
                    }

                    // 循环组装excel行
                    filterList.forEach((d) => {
                        let one = []
                        arryFields.forEach((oneField) => {
                            for (let k of Object.keys(d)) {
                                if (oneField === k) {
                                    if (oneField === 'NCC库存数量') {
                                        const num = Number(d[k]);
                                        one.push(isNaN(num) ? '' : Math.round(num));
                                    } else if (oneField === 'cys') {
                                        const num = Number(d[k]);
                                        one.push(isNaN(num) ? '' : Math.round(num));
                                    } else {
                                        one.push(d[k])
                                    }
                                }
                            }
                        })
                        array.push(one)
                    });

                    const sheetName = 'Sheet1';
                    const workbook = {
                        SheetNames: [sheetName],
                        Sheets: {}
                    };
                    workbook.Sheets[sheetName] = utils.aoa_to_sheet(array);
                    writeFile(workbook, '库存差异全部明细.xlsx');
                })
                .catch((e) => {
                    this.$message.error(e.message);
                });
        },

    }
}
</script>
<style>
.content tr:hover>td {
    background-color: #87CEFA !important;
}
</style>

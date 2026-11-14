<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table ref="table" :where="where" row-key="ysdh" :datasource="datasource" :columns="columns"
                :need-page="false" :selection.sync="selection" @update:selection="selectionChange"
                @update:current="currentChange" @done="done" :height="height.height1" highlight-current-row
                class="content4s"
                :current.sync="current" size="mini" border :cache-key="lx + 'rkdpane'">
                <!-- 表头工具栏 -->
                <template slot="toolbar">
                    <el-button @click="openEdit(null)" type="primary" icon="el-icon-plus" class="ele-btn-icon"
                        v-if="hasAddPermission" size="small">添加</el-button>
                    <el-button @click="generateIntruction" type="primary" icon="el-icon-magic-stick"
                        class="ele-btn-icon" v-if="hasGenPermission" size="small" :disabled="!generateIntructionEnable">
                        安排库位</el-button>

                    <el-button @click="doFinish" type="warning" icon="el-icon-check" class="ele-btn-icon"
                        v-if="hasFinishPermission" size="small" :disabled="!generateIntructionEnable">审核</el-button>
                    <!-- <el-button @click="doUncheck" type="warning" icon="el-icon-close" class="ele-btn-icon"
                        v-if="hasUncheckPermission" size="small" :disabled="!generateIntructionEnable">取消审核</el-button> -->
                    <el-button @click="showQueryDialog" type="success" icon="el-icon-search" class="ele-btn-icon"
                        v-if="hasQueryPermission" size="small">查询</el-button>
                     <!-- <el-button @click="doPrint" type="success" icon="el-icon-printer" class="ele-btn-icon"
                        v-if="hasPrintPermission" size="small" :disabled="!generateIntructionEnable">打印</el-button> -->
                    <!-- <el-button @click="createCode" type="success" icon="el-icon-printer" class="ele-btn-icon"
                        v-if="hasCreateCodePermission" size="small" :disabled="!generateIntructionEnable">生成条码
                    </el-button> -->
                    <slot name="rkdappend" />
                </template>
                <template slot="zt" slot-scope="{row}">
                    <span v-html="getCellRender('zt', row)"></span>
                </template>
                <template slot="zl" slot-scope="{row}">
                    <span v-html="getCellRender('zl', row)"></span>
                </template>
                <template slot="ccqy" slot-scope="{row}">
                    <span v-html="getCellRender('ccqy', row)"></span>
                </template>
                <template slot="ERPgzzt" slot-scope="{row}">
                    <span v-html="getCellRender('ERPgzzt', row)"></span>
                </template>
                <template slot="djlx" slot-scope="{row}">
                    <span v-html="getCellRender('djlx', row)"></span>
                </template>
                <template slot="yxdj" slot-scope="{row}">
                    <ele-dot size="11px" :ripple="row.yxdj != '0'" :type="['success', 'primary', 'danger'][row.yxdj]"
                        :text="['低', '中', '高'][row.yxdj]" />
                    <!-- <span v-html="getCellRender('yxdj', row)"></span> -->
                </template>
                <!-- 操作列 -->
                <template slot="action" slot-scope="{row}">
                    <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyPermission"
                        @click="openEdit(row)" :disabled="row.zt == 1">修改</el-link>

                    <el-popconfirm class="ele-action" title="确定要删除此单据吗？" @confirm="doDelete(row)"  v-if="row.zt != 1">
                        <el-link type="danger" slot="reference" :underline="false" v-if="hasDeletePermission"
                            icon="el-icon-delete" :disabled="row.zt == 1">删除</el-link>
                    </el-popconfirm>
                </template>
            </ele-pro-table>
        </el-card>

        <!-- 增加订单-->
        <el-dialog :title="isUpdate ? '修改单据' : '增加单据'" :visible.sync="showEdit" width="1400px" @closed="handleClose"
            :close-on-click-modal="false">
            <el-form ref="form" :model="form" label-width="100px" label-position="center"
                custom-class="ele-dialog-form">
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="入库日期" prop="ysrq">
                            <el-date-picker v-model="form.ysrq" suffix-icon="el-icon-date" type="date"
                                placeholder="选择日期" value-format="yyyy-MM-dd" :clearable="false" style="width: 100%;"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="入库单号" prop="ysdh">
                            <el-input v-model="form.ysdh" :disabled="true" placeholder="自动编号" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="仓库名称" prop="ckbh">
                            <el-input v-model="form.ckbh" :disabled="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="是否蓝字" prop="sflz">
                            <el-select v-model="form.sflz" :disabled="true" style="width: 100%;">
                                <el-option v-for="state in sflzOptions" :key="state.dm" :value="state.dm"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="制单人" prop="yhm">
                            <el-input v-model="form.yhm" :disabled="true" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="6">
                        <el-form-item label="供货商" prop="ghs">
                            <ghs-select @change="setFormGhs" ref="ghs"></ghs-select>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="6">
                        <el-form-item label="库管员" prop="slr">
                            <el-select v-model="form.slr"  style="width: 100%;">
                                <el-option v-for="state in ryxxData" :key="state.dm" :value="state.mc"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="质量状态" prop="zl">
                            <el-select v-model="form.zl" style="width: 100%;">
                                <el-option v-for="state in zlztOptions" :key="state.dm" :value="state.dm"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="是否暂存" prop="sfzc">
                            <!-- <el-input v-model="cpkcxx_sfzc" :disabled="true" /> -->
                            <el-select v-model="cpkcxx_sfzc" disabled style="width: 100%;">
                                <el-option v-for="state in sfzcOptions" :key="state.dm" :value="state.dm"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                     <el-col :span="6">
                        <el-form-item label="过账日期" prop="ERPgzsj">
                            <!-- <el-date-picker v-model="form.ERPgzsj" type="datetime" placeholder="选择日期"
                                value-format="yyyy-MM-dd HH:mm:ss" :clearable="false"
                                style="width: 100%;"></el-date-picker> -->
                            <el-date-picker v-model="form.ERPgzsj" type="datetime" placeholder="选择日期" value-format="yyyy-MM-dd HH:mm:ss" style="width: 100%;"/>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备注" style="margin-left:0px" prop="bz">
                            <el-input v-model="form.bz" />
                        </el-form-item>
                    </el-col>
                </el-row>
                
                <el-card :body-style="{ padding: '10px' }" header="明细" shadow="always">
                    <el-form ref="formmx" :model="formmx" :rules="rules" label-width="100px" label-position="center"
                        custom-class="ele-dialog-form">
                        <el-row>
                            <el-col :span="6">
                                <el-form-item label="品号" prop="mxCpbh">
                                    <cpxx-select @change="setMXcpxx" ref="cpxx"></cpxx-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="规格" prop="mxCpgg1">
                                    <el-input v-model="formmx.mxCpgg1" :disabled="true" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="型号" prop="mxCpgg2">
                                    <el-input v-model="formmx.mxCpgg2" :disabled="true" />
                                </el-form-item>
                            </el-col>
                            <!-- <el-col :span="6">
                                <el-form-item label="图号" prop="mxCpgg3">
                                    <el-input v-model="formmx.mxCpgg3" :disabled="true" />
                                </el-form-item>
                            </el-col> -->
                            <el-col :span="6">
                                <el-form-item label="批号" prop="mxlpxx">
                                    <el-input v-model="formmx.mxlpxx" />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row >
                            <el-col :span="6">
                                <el-form-item label="序列号" prop="pmh">
                                    <el-input v-model="formmx.mxpmh" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="数量" prop="mxsl">
                                    <el-input v-model="formmx.mxsl" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="ERP仓库" prop="rERPck">
                                    <el-input v-model="formmx.rERPck" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="明细备注" prop="mxbz">
                                    <el-input v-model="formmx.mxbz" />
                                </el-form-item>
                            </el-col>
                             <el-col :span="12">
                                <el-button style="float: right;" type="primary" size="small"
                                    @click="handleAttributeAdd">添加明细</el-button>
                            </el-col>
                        </el-row>
                    </el-form>
                    <el-col :span="24">
                        <el-form-item label-width="0px" prop="mx">
                            <el-table v-model="form.mx" :data="form.mx" size="mini" highlight-current-row border
                                :height="height.height1">
                                <el-table-column prop="mxbh" label="编号"></el-table-column>
                                <el-table-column prop="cpbh" label="品号"></el-table-column>
                                <el-table-column prop="cpmc" label="品名"></el-table-column>
                                <el-table-column prop="cpgg1" label="规格"></el-table-column>
                                <el-table-column prop="cpgg2" label="型号"></el-table-column>
                                <el-table-column prop="jldw" label="计量单位"></el-table-column>
                                 <el-table-column prop="rERPck" label="ERP仓库"></el-table-column>
                                <el-table-column prop="pmh" label="序列号">
                                    <template slot-scope="{row}">
                                        <template v-if="row.edit">
                                            <el-input v-model="row.pmh" class="edit-input" size="mini" />
                                            <el-button class="cancel-btn" size="mini" icon="el-icon-refresh"
                                                type="warning" @click="cancelEditPMH(row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ row.pmh }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="lpxx" label="批号">
                                    <template slot-scope="{row}">
                                        <template v-if="row.edit">
                                            <el-input v-model="row.lpxx" class="edit-input" size="mini" />
                                            <el-button class="cancel-btn" size="mini" icon="el-icon-refresh"
                                                type="warning" @click="cancelEdit(row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ row.lpxx }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="rksl" label="应收数量">
                                    <template slot-scope="scope">
                                        <template v-if="scope.row.edit">
                                            <el-input v-model="scope.row.rksl" class="edit-input" size="mini"
                                                oninput="value=value.replace(/[^0-9.]/g,'')" />
                                            <el-button class="cancel-btn" size="mini" icon="el-icon-refresh"
                                                type="warning" @click="cancelEditSL(scope.row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ scope.row.rksl }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="bz" label="备注">
                                    <template slot-scope="scope">
                                        <template v-if="scope.row.edit">
                                            <el-input v-model="scope.row.bz" class="edit-input" size="mini" />
                                            <el-button class="cancel-btn" size="mini" icon="el-icon-refresh"
                                                type="warning" @click="cancelEditBZ(scope.row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ scope.row.bz }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label="操作" width="150">
                                    <template slot-scope="scope">
                                        <el-button type="danger" icon="el-icon-minus" size="mini" circle
                                            @click="handleAttributeRemove(scope.$index, scope.row)" />
                                        <el-button v-if="scope.row.edit" type="success" size="mini"
                                            icon="el-icon-circle-check-outline" @click="confirmEdit(scope.row)">确认
                                        </el-button>
                                        <el-button v-else type="primary" size="mini" icon="el-icon-edit"
                                            @click="scope.row.edit = !scope.row.edit">修改</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                        </el-form-item>
                    </el-col>
                </el-card>
            </el-form>
            <div slot="footer" class>
                <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
                <el-button @click="showEdit = false">取 消</el-button>
            </div>
        </el-dialog>

        <el-dialog title="检索" :visible.sync="showQuery" width="760px" @closed="handleQueryClose"
            :close-on-click-modal="false">
            <el-form ref="whereForm" :model="whereForm" label-width="100px" label-position="center"
                custom-class="ele-dialog-form">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="状态" prop="zt">
                            <el-select v-model="whereForm.zt" :clearable="true">
                                <el-option v-for="state in djztData" :key="state.dm" :value="state.dm"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="入库单号" prop="ysdh">
                            <el-input v-model="whereForm.ysdh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <!-- <el-row>
                    <el-col :span="12">
                        <el-form-item label="供货商" prop="ghs">
                            <el-input v-model="whereForm.ghs" :disabled="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <ghs-select @change="setFormGhs" ref="ghs"></ghs-select>
                    </el-col>
                </el-row> -->
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="备注" prop="bz">
                            <el-input v-model="whereForm.bz" :clearable="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="操作人" prop="yhm">
                            <el-input v-model="whereForm.yhm" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="ERP单据号" prop="djbh">
                            <el-input v-model="whereForm.djbh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="入库日期" prop="ysrq">
                            <el-date-picker v-model="whereForm.ysrq" suffix-icon="el-icon-date" type="daterange"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
                                value-format="yyyy-MM-dd" :clearable="true" :picker-options="pickerOptions2">>
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="审核时间" prop="shsj">
                            <el-date-picker v-model="whereForm.shsj" suffix-icon="el-icon-date" type="datetimerange"
                                range-separator="至" start-placeholder="开始时间" end-placeholder="时间"
                                value-format="yyyy-MM-dd HH:mm" :clearable="true"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="料号" prop="cpbh">
                            <el-input v-model="whereForm.cpbh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="12">
                        <el-form-item :label="$t('table.cpgg1')" prop="cpgg1">
                            <el-input v-model="whereForm.cpgg1" :clearable="true" />
                        </el-form-item>
                    </el-col> -->
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="品名" prop="cpmc">
                            <el-input v-model="whereForm.cpmc" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="批号" prop="lpxx">
                            <el-input v-model="whereForm.lpxx" :clearable="true" />
                        </el-form-item>
                    </el-col>
                 
                </el-row>
            </el-form>
            <div slot="footer" class>
                <el-button type="primary" @click="handleQuery" :loading="loading">确 定</el-button>
                <el-button @click="showQuery = false">取 消</el-button>
                <el-button @click="handleQueryClose">重置</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { listrkd, addCprkd, listrkdmx, finishRkd, modifyOrdeleteRkd, modifyOrdeleteRkdMX, createRkdCode } from '@/api/cprkgl/cprkgl';
import ghsSelect from './ghs-select.vue';
import cpxxSelect from './cpxx-select.vue';
import { numberReg } from 'ele-admin/packages/utils/validate';
import { listDmMc } from '@/api/common/simpleData'
import { printHtml, makeTable } from 'ele-admin/packages/utils/printer';

const DEFAULT_FORM = {
    ysdh: undefined,
    ysrq: undefined,
    slr: undefined,
    zl: '2',
    sflz: '1',
    ckbh: 'LTCK',
    ghs: undefined,
    bz: undefined,
    yhm: undefined,
    ERPgzsj:undefined,
    // sfzc:"1",
    mx: []
};
const DEFAULT_SEARCH_FORM = {
    zt: '0',
    ysdh: undefined,
    djbh: undefined,
    yhm: undefined,
    ghs: undefined,
    bz: undefined,
    ysrq: undefined,
    shsj: undefined,
    cpbh: undefined,
    cpgg1: undefined,
    cpgg2: undefined,
    cpmc: undefined,
    lpxx: undefined,
};
export default {
    name: 'Department',
    components: { ghsSelect, cpxxSelect },
    props: {
        height: [String, Number, Object],
        generateIntructionEnable: [Boolean],
        rkdMxxx: [], //入库单明细数据
        lx: [String],
        hasAddPermission: Boolean,
        hasGenPermission: Boolean,
        hasFinishPermission: Boolean,
        hasUncheckPermission: Boolean,
        hasQueryPermission: Boolean,
        hasPrintPermission: Boolean,
        hasCreateCodePermission: Boolean,
        hasModifyPermission: Boolean,
        hasDeletePermission: Boolean,
        defaultFilter: String,
        cpkcxx_sfzc:String,
        columns: {
            type: Array,
            default() {
                return [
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
                        prop: 'sjdj',
                        label: '上级单号',
                        showOverflowTooltip: true,
                        width: 110
                    },
                    {
                        prop: 'ysdh',
                        label: '入库单号',
                        showOverflowTooltip: true,
                        width: 110
                    },
                    {
                        prop: 'ysrq',
                        label: '入库日期',
                        showOverflowTooltip: true,
                        sortable: 'custom',
                    },
                    {
                        prop: 'djbh',
                        label: 'ERP单据编号',
                        showOverflowTooltip: true,
                        width: 110
                    },
                    {
                        prop: 'ckbh',
                        label: '仓库编号',
                    },
                    {
                        prop: 'ghs',
                        label: '生产厂商',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'jhrq',
                        label: '交货日期',
                        showOverflowTooltip: true
                    },
                    {
                        prop: 'bm',
                        label: '部门',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'ywy',
                        label: '业务员',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'yhm',
                        label: '操作人',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'sflz',
                        label: '红蓝/标识',
                        showOverflowTooltip: true,
                        formatter: (row, column, cellValue) => {
                            return ['红字', '篮字'][cellValue];
                        }
                    },
                    {
                        prop: 'zl',
                        label: '质量状态',
                        showOverflowTooltip: true,
                        slot: 'zl',
                    },
                    {
                        prop: 'erpTransferDirect',
                        label: 'IFS过账状态',
                        slot: 'erpTransferDirect',
                        width: 110
                    },
                    {
                        prop: 'zt',
                        label: '状态',
                        slot: 'zt',
                    },
                    {
                        prop: 'slr',
                        label: '制单人',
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
                ]
            }
        }
    },
    created() {
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ZLZTZHD.SHZT' }).then(response => {
            this.djztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ZL' }).then(response => {
            this.zlztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'kwjbxx.kqbs' }).then(response => {
            this.kqbsData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ERPgzzt' }).then(response => {
            this.ERPgzzt = response
        })
        listDmMc({ 'table': 'ryxx_v', 'sbm': '3' }).then(response => {
            this.ryxxData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'RKDdjlx' }).then(response => {
            this.djlxData = response
        })
    },
    data() {
        return {
            pickerOptions2: {
                shortcuts: [{
                    text: '最近一周',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                        picker.$emit('pick', [start, end]);
                    }
                }]
            },
            showQuery: false,
            //质量状态
            zlztData: [],
            //单据状态映射：
            djztData: [],
            ERPgzzt: [],
            kqbsData: [],
            ryxxData:[],
            djlxData:[],
            rules: {
                mxsl: [
                    {
                        required: true,
                        pattern: numberReg,
                        message: '输入正确的数字',
                        trigger: 'blur'
                    }
                ],
                mxCpbh: [
                    {
                        required: true,
                        message: '请选择入库物料',
                        trigger: 'blur'
                    }
                ],
            },
            isUpdate: false,
            form: {
                ...DEFAULT_FORM
            },
            whereForm: {
                ...DEFAULT_SEARCH_FORM
            },
            formmx: {
                mxCpbh: undefined,
                mxCpmc: undefined,
                mxCpgg1: undefined,
                mxCpgg2: undefined,
                mxCpgg3: undefined,
                mxsl: undefined,
                mxlpxx: undefined,
                mxbz: undefined,
                mxJldw: undefined,
                mxJzl: undefined,
                mxpmh: undefined,
                mxpmh: undefined,
                rERPck: undefined,
            },
            selection: [],
            // 表格列配置

            // 表格搜索条件
            where: { zt: 0, ysdh: undefined, yhm: undefined, ghs: undefined, extra: undefined },
            // 当前编辑数据
            current: null,
            // 是否显示编辑弹窗
            showEdit: false,

            zlztOptions: [
                { dm: '0', mc: '不合格品' },
                { dm: '1', mc: '待验品' },
                { dm: '2', mc: '合格品' }
            ],
            sflzOptions: [
                { dm: '0', mc: '红字' },
                { dm: '1', mc: '蓝字' }
            ],
            sfzcOptions: [
                { dm: '0', mc: '否' },
                { dm: '1', mc: '是' }
            ],
            loading: false,
        };
    },

    methods: {
        done(res) {
            // if (res.data.length > 0) 
            {
                this.$refs.table.setCurrentRow(res.data[0]);
            }
        },
        generateIntruction() {
            this.$emit('generateIntruction', null);
        },
        selectionChange(selection) {
            this.$emit('selection-change', selection);
        },
        currentChange(row) {
            this.$emit('current-change', row);
        },
        /* 表格数据源 */
        datasource({ where }) {
            return listrkd({
                ...where, lx: this.lx, extra2: this.defaultFilter,
                fields: this.createFields().toString() + ',lx'
            });
        },
        /* 刷新表格 */
        reload(where) {
            Object.assign(this.where, where);
            this.$refs.table.reload({ where: this.where });
        },
        /* 显示编辑 */
        openEdit(row) {
            this.form.mx = []
            if (row) {
                this.isUpdate = true
                Object.assign(this.form, row)
                let ysdh = [row.ysdh]
                listrkdmx({ 'ysdh': ysdh, fields: 'ysdh,mxbh,cpbh,cpmc,lpxx,cpgg1,rksl,bz,wzlb,pmh' }).then(res => {
                    res = res.map(v => {
                        this.$set(v, 'edit', false)
                        v.originalTitle = v.lpxx
                        v.originalBz = v.bz
                        v.originalSl = v.rksl
                        v.originalPMH = v.pmh
                        return v
                    })
                    this.form.mx = res
                }).catch(e => {
                    this.$message.error(e.message);
                });
            }
            else {
                this.isUpdate = false
                this.form.yhm = this.$store.state.user.info.username
                this.form.ysrq = this.$util.toDateString(new Date(), "yyyy-MM-dd")
            }
            this.showEdit = true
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
        handleSubmit() {
            let temp = this.form
            temp.mx = temp.mx.map(v => {
                this.$delete(v, 'edit')
                this.$delete(v, 'originalTitle')
                this.$delete(v, 'originalBz')
                this.$delete(v, 'originalSl')
                return v
            })
            const data = {
                ...temp,
                lx: this.lx,
                sfzc:this.cpkcxx_sfzc
            };
            if (this.isUpdate) {
                modifyOrdeleteRkd({ 'data': data, type: 2 }).then(res => {
                    this.$message({ type: 'success', message: res });
                    this.loading = false;
                    this.handleClose()
                    this.reload()
                    this.showEdit = false
                }).catch(e => {
                    this.loading = false;
                    this.$message.error(e.message);
                });
            }
            else {
                this.loading = true
                addCprkd(data)
                    .then((msg) => {
                        this.loading = false;
                        this.$message.success(msg)
                        this.handleClose()
                        this.reload()
                        this.showEdit = false
                    })
                    .catch((e) => {
                        this.loading = false;
                        this.$message.error(e.message);
                    });
            }

        },
        createCode() {
            createRkdCode(this.current).then(res => {
                this.$message({ type: 'success', message: res });
                this.loading = false;

                this.reload();
                this.showEdit = false
            }).catch(e => {
                this.loading = false;
                this.$message.error(e.message);
            });
        },
        handleAttributeAdd() {
            this.$refs['formmx'].validate((valid) => {
                if (!valid) {
                    return false;
                }
                let index = this.form.mx.findIndex(item => (item.cpbh === this.formmx.mxCpbh && item.lpxx === this.formmx.mxlpxx && item.pmh === this.formmx.mxpmh))
                if (index === 0) {
                    this.$message({
                        message: '明细中已经存在相同物料记录',
                        type: 'warning'
                    })
                    return false;
                }
                if (this.formmx.rERPck === '' || this.formmx.rERPck === undefined) {
                    this.$message({
                        message: '请输入ERP仓库,默认输入WMS',
                        type: 'warning'
                    })
                    return
                }
                this.form.mx.push({
                    'cpbh': this.formmx.mxCpbh, 'cpmc': this.formmx.mxCpmc, 'cpgg1': this.formmx.mxCpgg1,
                    'lpxx': this.formmx.mxlpxx, 'rksl': this.formmx.mxsl, 'bz': this.formmx.mxbz,
                    'jldw': this.formmx.mxJldw, 'jzl': this.formmx.mxJzl,'cpgg2': this.formmx.mxCpgg2,
                    'wzlb': this.formmx.wzlb,'pmh': this.formmx.mxpmh,'rERPck': this.formmx.rERPck,
                    'mxbh': '', 'wapsl': 0, 'yapsl': 0
                })
                this.form.mx = this.form.mx.map(v => {
                    this.$set(v, 'edit', false)
                    v.originalTitle = v.lpxx
                    v.originalBz = v.bz
                    v.originalSl = v.rksl
                    return v
                })
            })
        },
        /**
         * 修改单个明细行
         * @param {*} row
         */
        cancelEdit(row) {
            row.lpxx = row.originalTitle
            row.edit = false
            this.$message({
                message: 'The lpxx has been restored to the original value',
                type: 'warning'
            })
        },
         cancelEditPMH(row) {
            row.pmh = row.originalPMH
            row.edit = false
            this.$message({
                message: 'The pmh has been restored to the original value',
                type: 'warning'
            })
        },
        cancelEditBZ(row) {
            row.bz = row.originalBz
            row.edit = false
            this.$message({
                message: 'The remark has been restored to the original value',
                type: 'warning'
            })
        },
        cancelEditSL(row) {
            row.rksl = row.originalSl
            row.edit = false
            this.$message.warning('The QTY has been restored to the original value')
        },
        confirmEdit(row) {
            row.edit = false
            if (row.mxbh != null && row.mxbh != undefined && row.mxbh != '') {
                this.loading = true
                let temp = JSON.parse(JSON.stringify(row));
                this.$delete(temp, 'edit')
                this.$delete(temp, 'originalTitle')
                this.$delete(temp, 'originalBz')
                this.$delete(temp, 'originalSl')
                this.$delete(temp, 'originalPMH')
                modifyOrdeleteRkdMX({ type: 2, 'data': temp })
                    .then(() => {
                        row.originalTitle = row.lpxx
                        row.originalBz = row.bz
                        row.originalSl = row.rksl
                        row.originalPMH = row.pmh
                        this.loading = false
                    }).catch(e => {
                        this.loading = false
                        this.$message.error(e.message);
                        row.lpxx = row.originalTitle
                        row.bz = row.originalBz
                        row.rksl = row.originalSl
                        row.pmh = row.originalPMH
                    })
            }
            else {
                row.originalTitle = row.lpxx
                row.originalBz = row.bz
                row.originalSl = row.rksl
                row.originalPMH = row.pmh
            }
        },
        handleAttributeRemove(index, row) {
            this.$confirm('是否确认删除选中的数据项?', '警告', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {

                if (row.mxbh != null && row.mxbh != undefined && row.mxbh != '') {
                    this.loading = true
                    modifyOrdeleteRkdMX({ type: 3, 'data': { mxbh: row.mxbh, ysdh: row.ysdh } })
                        .then(() => {
                            this.form.mx.splice(index, 1)
                            this.loading = false
                        }).catch(e => {
                            this.loading = false
                            this.$message.error(e.message);
                        })
                }
                else {
                    this.form.mx.splice(index, 1)
                }
            }).catch(() =>
                this.$message.info('已取消删除')
            )
        },
        setMXcpxx(value) {
            if (value != null) {
                this.formmx.mxCpbh = value.cpbh
                this.formmx.mxCpmc = value.cpmc
                this.formmx.mxCpgg1 = value.cpgg1
                this.formmx.mxCpgg2 = value.cpgg2
                this.formmx.mxCpgg3 = value.cpgg3
                this.formmx.mxJldw = value.jldw
                this.formmx.mxJzl = value.jzl
                this.formmx.wzlb = value.wzlb
                this.formmx.rERPck = value.rERPck
            }
            else {
                this.formmx.mxCpbh = undefined
                this.formmx.mxCpmc = undefined
                this.formmx.mxCpgg1 = undefined
                this.formmx.mxCpgg2 = undefined
                this.formmx.mxCpgg3 = undefined
                this.formmx.mxJldw = undefined
                this.formmx.mxJzl = undefined
                this.formmx.wzlb = undefined
                this.formmx.rERPck = 'WMS'
            }
        },
        setFormGhs(value) {
            if (value != null) {
                this.form.ghs = value.mc
                this.whereForm.ghs = value.mc
            }
            else {
                this.form.ghs = undefined
                this.whereForm.ghs = undefined
            }
        },
        /**
         * 取消和关闭对话框会调用这个方法
         */
        handleClose() {
            this.form = { ...DEFAULT_FORM };
            // this.$refs.form.resetFields() //没有重新赋值的form可以用resetFields
            this.$refs.formmx.resetFields()
            this.form.mx = []
            // this.$refs.ghs.reSet()
            // this.$refs.cpxx.reSet()
        },

        getCellRender(field, row) {
            let temp = ''
            let color = ''
            if (field === 'zt') {
                temp = row.zt
                this.djztData.some((item) => {
                    if (item.dm === row.zt) {
                        if (row.zt === '0') {
                            color = '#00BFFF'
                        }
                        else {
                            color = '#FF69B4'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            else  if (field === 'ccqy') {
                temp = row.ccqy
                this.kqbsData.some((item) => {
                    if (item.dm === row.ccqy) {
                      if (row.ccqy === 'AW') {
                            color = '#00BFFF'
                        }
                        else if (row.ccqy === 'CH') {
                            color = '	#54FF9F'
                        }
                        else if (row.ccqy === 'ML') {
                            color = '#FF6A6A'
                        }
                        else if (row.ccqy === 'PK') {
                            color = '	#BA55D3'
                        }
                        else if (row.ccqy === 'TC') {
                            color = '#F0FFF0'
                        }

                        else {
                            color = 'red'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            else if (field === 'ERPgzzt') {
                this.ERPgzzt.some((item) => {
                    temp = row.ERPgzzt
                    if (item.dm === row.ERPgzzt) {
                        if (row.ERPgzzt === '1') {
                            color = '#00BFFF'
                        }
                        else if (row.ERPgzzt === '2') {
                            color = '#2E8B57'
                        }
                        else {
                            color = 'red'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            else if (field === 'zl') {
                this.zlztData.some((item) => {
                    temp = row.zl
                    if (item.dm === row.zl) {
                        if (row.zl === '0') {
                            color = '#DC143C'
                        }
                        else if (row.zl === '1') {
                            color = '#FFD700'
                        }
                        else {
                            color = '#2E8B57'
                        }
                        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            else if (field === 'djlx') {
                this.djlxData.some((item) => {
                    temp = row.djlx
                    if (item.dm === row.djlx) {
                        temp = '<span style="color:black;display:inline-block;padding:-10px 10px;border-radius: 1em 1em 1em 1em;">' + item.mc + '</span><br/>'
                        return true
                    }
                })
            }
            return temp
        },
        doFinish() {
            if (this.selection.length === 0) 
            {
                this.$message.warning('至少勾选一条单据')
                return
            }
            else if(this.selection.length > 1)
            {
                this.$message.warning('只能选择一条单据进行审核')
                return
            }
            if (this.selection[0].zt === '1') 
            {
                this.$message.warning('单据已经审核')
            }
            else 
            {
                const loading = this.$loading({ lock: true });
                let showMxap = false
                this.rkdMxxx.forEach((item) => {
                    if (item.ysdh === this.selection[0].ysdh) {
                        if (item.wapsl > 0) {
                            showMxap = true
                        }
                    }
                })
                if (showMxap) {
                    this.$prompt('还有明细未组盘，是否继续审核', '警告', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        inputPattern: /[\S]+/,
                        inputErrorMessage: '请输入审核原因',
                        type: 'warning'
                    }).then(({ value }) => {
                        console.log('运行到审核出库单')
                        finishRkd({ type: 5, 'data': { ...this.selection[0], 'rkck': this.selection[0].ckbh, 'remark': value } }).then(res => {
                            this.$message.success(res)
                            this.reload()
                            loading.close()
                        }).catch(e => {
                            loading.close()
                            this.$message.error(e.message);
                        })
                    }).catch(() => {
                        loading.close()
                        this.$message.info('已取消操作')
                    });
                }
                else {
                    this.$confirm('是否确认审核选中的单据?', '警告', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        finishRkd({ type: 5, 'data': { ...this.selection[0], 'rkck': this.selection[0].ckbh, 'remark': null } }).then(res => {
                            this.$message.success(res)
                            this.reload()
                            loading.close()
                        }).catch(e => {
                            loading.close()
                            this.$message.error(e.message);
                        })
                    }).catch(() => {
                        loading.close()
                        this.$message.info('已取消操作')
                    })
                }
            }
        },
        doUncheck() {
            if (this.current.zt === '0') {
                this.$message.warning('单据未审核')
            }
            else {
                const loading = this.$loading({ lock: true });
                this.$confirm('是否确认审核选中的单据?', '警告', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    finishRkd({ type: -5, 'data': { ...this.current, 'rkck': this.current.ckbh } }).then((res) => {
                        this.$message.success(res);
                        this.reload()
                        loading.close()
                    })
                }).catch(() => {
                    loading.close()
                    this.$message.info('已取消操作')
                })
            }
        },
        doDelete(row) {
            const loading = this.$loading({ lock: true });
            modifyOrdeleteRkd({ 'data': row, type: 3 }).then(res => {
                loading.close();
                this.$message({ type: 'success', message: res });
                this.reload();
            }).catch(e => {
                loading.close();
                this.$message.error(e.message);
            });
        },
        handleQueryClose() {
            this.whereForm = { ...DEFAULT_SEARCH_FORM };
            this.$refs.whereForm.resetFields()
            // this.$refs.ghs.reSet()
        },
        handleQuery() {
            var extra = ''
            var and = false
            if (!this.$clientUtil.isNull(this.whereForm.ysdh)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(ysdh = '" + this.whereForm.ysdh + "')"
                and = true
                this.$delete(this.whereForm, 'ysdh')
            }
            if (!this.$clientUtil.isNull(this.whereForm.ghs)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(ghs = '" + this.whereForm.ghs + "')"
                and = true
                this.$delete(this.whereForm, 'ghs')
            }
            if (!this.$clientUtil.isNull(this.whereForm.yhm)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(yhm = '" + this.whereForm.yhm + "')"
                and = true
                this.$delete(this.whereForm, 'yhm')
            }
            if (!this.$clientUtil.isNull(this.whereForm.bz)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(bz like '%" + this.whereForm.bz + "%')"
                and = true
                this.$delete(this.whereForm, 'bz')
            }
            if (!this.$clientUtil.isNull(this.whereForm.djbh)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(djbh like '%" + this.whereForm.djbh + "%')"
                and = true
                this.$delete(this.whereForm, 'djbh')
            }
            if (!this.$clientUtil.isNull(this.whereForm.ysrq)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(ysrq between '" + this.whereForm.ysrq[0] + "' and '"
                    + this.whereForm.ysrq[1] + "')"
                and = true
                this.$delete(this.whereForm, 'ysrq')
            }
            if (!this.$clientUtil.isNull(this.whereForm.shsj)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(shsj between '" + this.whereForm.shsj[0] + "' and '"
                    + this.whereForm.shsj[1] + "')"
                and = true
                this.$delete(this.whereForm, 'shsj')
            }
            if (!this.$clientUtil.isNull(this.whereForm.cpbh)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('cpbh', this.whereForm.cpbh)
                and = true
                this.$delete(this.whereForm, 'cpbh')
            }
            if (!this.$clientUtil.isNull(this.whereForm.cpmc)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('cpmc', this.whereForm.cpmc)
                and = true
                this.$delete(this.whereForm, 'cpmc')
            }
            if (!this.$clientUtil.isNull(this.whereForm.cpgg1)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('cpgg1', this.whereForm.cpgg1)
                and = true
                this.$delete(this.whereForm, 'cpgg1')
            }
            if (!this.$clientUtil.isNull(this.whereForm.cpgg2)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('cpgg2', this.whereForm.cpgg2)
                and = true
                this.$delete(this.whereForm, 'cpgg2')
            }
            if (!this.$clientUtil.isNull(this.whereForm.lpxx)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('lpxx', this.whereForm.lpxx)
                and = true
                this.$delete(this.whereForm, 'lpxx')
            }
            if (!this.$clientUtil.isNull(this.whereForm.SLocation)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('SLocation', this.whereForm.SLocation)
                and = true
                this.$delete(this.whereForm, 'SLocation')
            }
            this.whereForm.extra = extra
            this.reload({ ...this.whereForm })
            this.showQuery = false
        },
        getExtra(field, value) {
            return "EXISTS(SELECT 2 FROM cpRkdMx_v m WHERE " + field
                + " LIKE '%" + value + "%'"
                + " AND m.ysdh = cprkd.ysdh" + ')'
        },
        showQueryDialog() {
            this.showQuery = true
            // this.whereForm.yhm = this.$store.state.user.info.username,
            this.whereForm.ysrq = [this.$util.toDateString(new Date(), "yyyy-MM-dd"), this.$util.toDateString(new Date(), "yyyy-MM-dd")]
            // this.whereForm.shsj = [this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm"),this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm")]
            this.whereForm.zt = '0'
        },
        doPrint() {
            if (this.rkdMxxx.length === 0) {
                this.$message.warning('无明细信息')
            }
            else {
                let htmlHeader = []
                let mxdjcolums = [
                    {
                        prop: 'id',
                        label: ' ',
                    },
                    {
                        prop: 'ysdh',
                        label: '入库单号',
                    },
                    {
                        prop: 'cpbh',
                        label: '料号',
                    },
                    {
                        prop: 'cpmc',
                        label: '品名',
                    },
                    {
                        prop: 'cpgg1',
                        label: '物料规格',
                    },
                    {
                        prop: 'jldw',
                        label: '计量单位',
                    },
                    {
                        prop: 'lpxx',
                        label: '批次号',
                    },
                    {
                        prop: 'rksl',
                        label: '数量',
                    },
                    {
                        prop: 'bz',
                        label: '备注',
                    },
                ]
                mxdjcolums.filter(item => {
                    htmlHeader.push({ 'field': item.prop, 'title': item.label, style: 'font-size:1px;', thStyle: 'font-size:1px;' })
                })
                let temp = JSON.parse(JSON.stringify(this.rkdMxxx));
                let sum = 0
                let count = 0
                temp.forEach((item, index) => {
                    count = index + 1
                    item.id = count
                    sum += (+item.rksl)
                })
                temp.push({ id: count + 1, ysdh: '合计', cpbh: '', cpmc: '', cpgg1: '', jldw: '', lpxx: '', rksl: sum, bz: '' })
                const html = makeTable(temp, [htmlHeader]);
                let head = '<div style="font-size:3px;">'
                head += '<p>生产厂商' + ': ' + this.current.ghs + '</p>'
                head += '<p>入库单号' + ': ' + this.current.ysdh + '</p>'
                head += '<p>入库日期' + ': ' + this.current.ysrq + '</p>'
                head += '<p>操作人' + ': ' + this.current.yhm + '</p>'
                head += '<p">审核时间' + ': ' + this.current.shsj + '</p>'
                head += '<p>备注' + ': ' + this.current.bz + '</p>'
                head += '</div>'
                printHtml({
                    loading: false,
                    // title:'title',
                    html: head + html,
                });
            }
        },
    }
}
</script>

<style>
.content4s tr.current-row>td {
    background-color: #00ff7f !important;
}
</style>

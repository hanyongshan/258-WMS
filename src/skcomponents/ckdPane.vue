<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table ref="table" :where="where" row-key="ysdh" :datasource="datasource" :columns="columns"
                :need-page="false" :selection.sync="selection" @update:selection="selectionChange"
                @update:current="currentChange" @done="done" :height="height.height1" highlight-current-row
                class="content5s" :current.sync="current" border size="mini" :cache-key="lx + 'ckdpane'">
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
                    <el-button @click="generateIntruction2" type="danger" icon="el-icon-magic-stick"
                        class="ele-btn-icon" v-if="hasGenPermission2" size="small"
                        :disabled="!generateIntructionEnable">
                        安排超发库位</el-button>
                    <!--  -->

                    <el-button @click="doPrint" type="success" icon="el-icon-printer" class="ele-btn-icon"
                        v-if="hasPrintPermission" size="small" :disabled="!generateIntructionEnable">打印</el-button>
                    <!--  <el-button @click="createCkd" type="success" icon="el-icon-printer" class="ele-btn-icon"
                        size="small" v-if="hasSplitPermission" :disabled="!generateIntructionEnable">生成单据
                    </el-button> -->

                    <slot name="ckdappend" />
                </template>
                <template slot="zxzt" slot-scope="{row}">
                    <span v-html="getCellRender('zxzt', row)"></span>
                </template>
                <template slot="zt" slot-scope="{row}">
                    <span v-html="getCellRender('zt', row)"></span>
                </template>
                <template slot="ccqy" slot-scope="{row}">
                    <span v-html="getCellRender('ccqy', row)"></span>
                </template>
                <template slot="zl" slot-scope="{row}">
                    <span v-html="getCellRender('zl', row)"></span>
                </template>
                <template slot="ERPgzzt" slot-scope="{row}">
                    <span v-html="getCellRender('ERPgzzt', row)"></span>
                </template>
                <template slot="yxdj" slot-scope="{row}">
                    <ele-dot size="11px" :ripple="row.yxdj != '0'" :type="['success', 'primary', 'danger'][row.yxdj]"
                        :text="['低', '中', '高'][row.yxdj]" />
                    <!-- <span v-html="getCellRender('yxdj', row)"></span> -->
                </template>
                <template slot="zc" slot-scope="{row}">
                    <ele-dot size="11px" :ripple="row.zc != '0'" :type="['success', 'danger'][row.zc]"
                        :text="['不暂存', '暂存'][row.zc]" />
                    <!-- <span v-html="getCellRender('yxdj', row)"></span> -->
                </template>
                <template slot="chaof" slot-scope="{row}">
                    <ele-dot size="11px" :ripple="row.chaof != '0'" :type="['success', 'danger'][row.chaof]"
                        :text="['非超发', '超发'][row.chaof]" />
                    <!-- <span v-html="getCellRender('yxdj', row)"></span> -->
                </template>
                <!-- 操作列 -->
                <template slot="action" slot-scope="{row}">
                    <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyPermission"
                        @click="openEdit(row)" :disabled="row.zt == 1">修改</el-link>
                    <el-popconfirm class="ele-action" title="确定要删除此单据吗？" @confirm="doDelete(row) " v-if="row.zt != 1">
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
                        <el-form-item label="出库日期" prop="shrq">
                            <el-date-picker v-model="form.shrq" suffix-icon="el-icon-date" type="date"
                                placeholder="选择日期" value-format="yyyy-MM-dd" :clearable="false"
                                style="width: 100%;"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="出库单号" prop="ckdh">
                            <el-input v-model="form.ckdh" :disabled="true" placeholder="自动编号" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="是否蓝字" prop="sflz">
                            <el-select v-model="form.sflz" style="width: 100%;">
                                <el-option v-for="state in sflzOptions" :key="state.dm" :value="state.dm"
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
                </el-row>
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="制单人" prop="yhm">
                            <el-input v-model="form.yhm" :disabled="true" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="6">
                        <el-form-item label="去向" prop="shdw">
                            <kh-select @change="setFormGhs" ref="shdw"></kh-select>
                        </el-form-item>
                    </el-col> -->
                    <!-- <el-col :span="6">
                        <el-form-item label="过账日期" prop="ERPgzsj">
                            <el-date-picker v-model="form.ERPgzsj" type="datetime" placeholder="选择日期" value-format="yyyy-MM-dd HH:mm:ss" style="width: 100%;"/>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="6">
                        <el-form-item label="过账日期" prop="ERPgzsj">
                            <el-date-picker v-model="form.ERPgzsj" type="datetime" placeholder="选择日期"
                                value-format="yyyy-MM-dd HH:mm:ss" style="width: 100%;" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="6">
                        <kh-select @change="setFormGhs" ref="shdw"></kh-select>
                    </el-col> -->
                    <el-col :span="6">
                        <el-form-item label="库管员" prop="llr">
                            <!-- <el-input v-model="form.llr" /> -->
                            <el-select v-model="form.llr" style="width: 100%;">
                                <el-option v-for="state in ryxxData" :key="state.dm" :value="state.mc"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="调入仓库" prop="rERPck">
                            <!-- <el-input v-model="form.rERPck" /> -->
                            <el-select v-model="form.rERPck" style="width: 100%;" :disabled="(lx === '27')?false:true">
                                <el-option v-for="state in ckxxData" :key="state.dm" :value="state.mc"
                                    :label="state.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="仓库名称" prop="ckbh">
                            <el-input v-model="form.ckbh" :disabled="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="优先等级" prop="yxdj">
                            <el-input v-model="form.yxdj" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备注" style="margin-left:0px" prop="bz">
                            <el-input v-model="form.bz" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-card :body-style="{ padding: '10px' }" header="明细" shadow="always">
                    <!-- <el-row>
                        <el-col :span="2">
                            <el-input v-model="ckbh" />
                        </el-col>
                        <el-col :span="2">
                            <el-button style="float: left;" type="danger" size="small"
                                @click="handleAttributeUpdate">全部修改
                            </el-button>
                        </el-col>
                        <el-col :span="2">
                            <el-button style="float: left;" type="warning" size="small"
                                @click="handleAttributeUpdate1">修改完成
                            </el-button>
                        </el-col>
                        <el-col :span="2">
                            <el-button style="float: left;" type="primary" size="small" @click="handleAttributeAdd">添加明细
                            </el-button>
                        </el-col>
                    </el-row> -->
                    <el-row align="middle" style="margin-bottom:12px;padding:8px;background:#f7f8fa;border-radius:4px;">
                        <!-- 搜索输入框 -->
                        <el-col :span="4">
                            <el-input v-model="ckbh" placeholder="输入仓库编码" size="small" clearable />
                        </el-col>
                        <!-- 按钮组统一收纳，间距可控 -->
                        <el-col :span="10">
                            <el-button-group size="small">
                                <el-button type="danger" @click="handleAttributeUpdate">全部修改</el-button>
                                <el-button type="warning" @click="handleAttributeUpdate1">修改完成</el-button>
                                <el-button type="primary" @click="handleAttributeAdd">添加明细</el-button>
                            </el-button-group>
                        </el-col>
                        <!-- 剩余空间留白，不挤压 -->
                        <el-col :span="10"></el-col>
                    </el-row>
                    <el-col :span="24">
                        <el-form-item label-width="0px" prop="mx">
                            <el-table v-model="form.mx" :data="form.mx" size="mini" highlight-current-row border
                                :height="height.height1">
                                <el-table-column prop="mxbh" label="编号" width="80"></el-table-column>
                                <el-table-column prop="cpbh" label="品号"></el-table-column>
                                <el-table-column prop="cpmc" label="品名"></el-table-column>
                                <el-table-column prop="cpgg1" label="规格"></el-table-column>
                                <el-table-column prop="cpgg2" label="型号"></el-table-column>
                                <!-- <el-table-column prop="jldw" label="计量单位"></el-table-column> -->
                                <el-table-column prop="lpxx" label="批号"></el-table-column>
                                <!-- <el-table-column prop="cERPck" label="ERP仓库"></el-table-column> -->
                                <el-table-column prop="cERPck" label="ERP仓库" width="80">
                                    <template slot-scope="scope">
                                        <template v-if="scope.row.edit">
                                            <el-input v-model="scope.row.cERPck" class="edit-input" size="mini"/>
                                            <el-button class="cancel-btn" size="mini" type="warning"
                                                @click="cancelEditCERPck(scope.row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ scope.row.cERPck }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="pmh" label="序列号"></el-table-column>
                                <el-table-column prop="shsl" label="请领数量">
                                    <template slot-scope="scope">
                                        <template v-if="scope.row.edit">
                                            <el-input v-model="scope.row.shsl" class="edit-input" size="mini"
                                                oninput="value=value.replace(/[^0-9.]/g,'')" />
                                            <el-button class="cancel-btn" size="mini" icon="el-icon-refresh"
                                                type="warning" @click="cancelEditSL(scope.row)">取消</el-button>
                                        </template>
                                        <span v-else>{{ scope.row.shsl }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column prop="bz" label="备注"></el-table-column>
                                <el-table-column prop="限定出库托盘" label="限定出库托盘" width="60"></el-table-column>
                                <el-table-column label="操作" width="150">
                                    <template slot-scope="scope">
                                        <el-button type="danger" icon="el-icon-minus" size="mini" circle v-if="true"
                                            @click="handleAttributeRemove(scope.$index, scope.row)" />
                                        <el-button v-if="scope.row.edit" type="success" size="mini"
                                            icon="el-icon-circle-check-outline" @click="confirmEdit(scope.row)">确认
                                        </el-button>
                                        <el-button v-else-if="hasMxModifyPermission" type="primary" size="mini"
                                            icon="el-icon-edit" @click="scope.row.edit = !scope.row.edit">修改</el-button>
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
        <!--查询界面-->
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
                        <el-form-item label="出库单号" prop="ckdh">
                            <el-input v-model="whereForm.ckdh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="ERP单据编号" prop="djbh">
                            <el-input v-model="whereForm.djbh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="生产订单号" prop="ddbh">
                            <el-input v-model="whereForm.ddbh" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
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
                    <!-- <el-col :span="12">
                        <el-form-item label="管理中心:" prop="bgzx" v-if="(lx == '0070' || lx == '10070' || lx == '0018')">
                            <el-select multiple clearable v-model="whereForm.bgzx" class="ele-block" placeholder="请选择">
                                <el-option v-for="item in bgzxdata" :key="item.dm" :value="item.dm" :label="item.mc" />
                            </el-select>
                        </el-form-item>
                    </el-col> -->
                </el-row>

                <el-row>
                    <el-col :span="24">
                        <el-form-item label="出库日期" prop="shrq">
                            <el-date-picker v-model="whereForm.shrq" suffix-icon="el-icon-date" type="daterange"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
                                value-format="yyyy-MM-dd" :clearable="true" :picker-options="pickerOptions2" style="width: 100%;">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="审核时间" prop="shsj">
                            <el-date-picker v-model="whereForm.shsj" suffix-icon="el-icon-date" type="datetimerange"
                                range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"
                                value-format="yyyy-MM-dd HH:mm" :clearable="true" style="width: 100%;"></el-date-picker>
                        </el-form-item>
                    </el-col> 
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="物料编号" prop="cpbh">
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
                        <el-form-item label="物料名称" prop="cpmc">
                            <el-input v-model="whereForm.cpmc" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <!-- <el-row>
                    <el-col :span="12">
                        <el-form-item label="批号" prop="lpxx">
                            <el-input v-model="whereForm.lpxx" :clearable="true" />
                        </el-form-item>
                    </el-col>
                </el-row> -->

            </el-form>
            <div slot="footer" class>
                <el-button type="primary" @click="handleQuery" :loading="loading">确 定</el-button>
                <el-button @click="showQuery = false">取 消</el-button>
                <el-button @click="handleQueryClose">重置</el-button>
            </div>
        </el-dialog>
        <!--出库时选择库存信息-->
        <el-dialog title="选择出库物资" :visible.sync="showKcxx" width="1200px" @closed="handleKcxxClose"
            :close-on-click-modal="false">
            <el-form :model="kcxxForm" class="ele-form-search" size="small" @keyup.enter.native="handlLoadKcxx">
                <el-row :gutter="2">
                    <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.cpbh" placeholder="请输品号" clearable size="small" />
                        </el-form-item>
                    </el-col>
                    <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.lpxx" placeholder="请输入批号" clearable size="small" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.gydw" placeholder="请输入工厂" clearable size="small" />
                        </el-form-item>
                    </el-col> -->
                    <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.cpmc" placeholder="请输入品名" clearable size="small" />
                        </el-form-item>
                    </el-col>
                    <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.bz" placeholder="请输入库存备注" clearable size="small" />
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :md="4">
                        <el-form-item>
                            <el-input v-model="kcxxForm.tpbh" placeholder="请输入托盘编号" clearable size="small" />
                        </el-form-item>
                    </el-col> -->
                    <el-col :md="4">
                        <el-form-item>
                            <el-button type="primary" @click="handlLoadKcxx" icon="el-icon-search" class="ele-btn-icon"
                                size="small">查询</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-table ref="kcxxtable" :data="kcxxTableData" border style="width: 100%;" size="small"
                @selection-change="selectChange" :cell-style="{ padding: '8px 0px 8px 0px' }" height="500px">
                <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column>
                <el-table-column type="index" align="center" label="序号" width="60"></el-table-column>
                <el-table-column label="品号" prop="cpbh" align="center"></el-table-column>
                <el-table-column label="品名" prop="cpmc" align="center"></el-table-column>
                <el-table-column label="规格" prop="cpgg1" align="center"></el-table-column>
                <el-table-column label="型号" prop="cpgg2" align="center"></el-table-column>
                <el-table-column label="批号" prop="lpxx" align="center"></el-table-column>
                <el-table-column label="ERP仓库" prop="ERPck" align="center"></el-table-column>
                <!-- <el-table-column label="供应商编码" prop="gydw" align="center"></el-table-column> -->
                <el-table-column label="序列号" prop="pmh" align="center"></el-table-column>
                <el-table-column label="托盘号" prop="tpbh" align="center"></el-table-column>
                <el-table-column label="库存备注" prop="bz" width="150" align="center"></el-table-column>
                <el-table-column label="可出总数量" prop="kyl" align="center"></el-table-column>
                <el-table-column align="center" label="实际出库数量" min-width="120" prop="shsl">
                    <!--关键代码-->
                    <template slot-scope="scope">
                        <el-input v-if="scope.row.isSelected" v-model="scope.row.shsl" @focus="focusEvent(scope.row)"
                            @blur="blurEvent(scope.row)" v-focus>
                        </el-input>
                        <p @click="cellClick(scope.row)" v-else>{{ scope.row.shsl }}</p>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination style="margin-top:20px" :current-page="page.page" :page-size="page.limit" :total="total"
                :background="true" @size-change="d => (page.limit = d) && handlLoadKcxx()"
                @current-change="d => (page.page = d) && handlLoadKcxx()" :page-sizes="[20, 40, 80, 200]"
                layout="total,sizes, prev, pager, next, jumper" class="ele-pagination-circle" />
            <div slot="footer" class>
                <el-button type="primary" @click="handlAddKCXX" :loading="loading">确 定</el-button>
                <el-button @click="showKcxx = false">关 闭</el-button>
            </div>
        </el-dialog>

        <ele-modal title="条码预览" :visible.sync="showQRcode" width="760px" height="calc(60vh - 261px)"
            :close-on-click-modal="false" :lock-scroll="false" :append-to-body="true" top="3%">
            <el-scrollbar>
                <div ref="printRef" class="code-group" style="height:70vh;">
                    <div v-for="(qrCode, index) in qrCodeArr" :key="index">
                        <div :ref="'printRef' + index">
                            <div class="code-group-body" style="align-items:center; display: -webkit-flex;">

                                <ele-qr-code-svg :value="qrCode.code" :size="size" :level="level" :margin="margin"
                                    class="code-group-one" />
                                <span style="bottom: 30px;margin-left: 5px;">{{ qrCode.code }}</span>
                            </div>
                            <div class="code-group-body2">
                                <p style="font-size: 0.1px;width: 200px;height: 40px;">品牌：{{ qrCode.cpgg3 }}</p>
                                <p style="font-size: 0.1px;margin-left: 180px;margin-top: -40px;height: 40px;">数量：{{
                                    qrCode.sl
                                    }}</p>
                                <p style="font-size: 0.1px;width: 200px;height: 40px;">规格：{{ qrCode.cpgg2 }}</p>
                                <p style="font-size: 0.1px;width: 200px;height: 40px;">批号：{{ qrCode.lpxx }}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </el-scrollbar>
            <div slot="footer" class>
                <el-button type="primary" @click="print">打印</el-button>
                <el-button @click="closeQRcodeDialog">取 消</el-button>
            </div>
        </ele-modal>
    </div>
</template>

<script>
import { listckd, addCpckd, listckdmx, finishCkd, modifyOrdeleteCkd, modifyOrdeleteCkdMX, splitCpckd, getBgzx } from '@/api/cpckgl/cpckgl';
import khSelect from './kh-select.vue';
import { listDmMc } from '@/api/common/simpleData';
import { printHtml, makeTable } from 'ele-admin/packages/utils/printer';
import { getSysKcxx, getSysKcxxZC } from '@/api/common/simpleData';
import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
import { printPage } from 'ele-admin';
import crkkSelect from '@/skcomponents/crkk-select.vue';

const DEFAULT_FORM = {
    ckdh: undefined,
    shrq: undefined,
    llr: undefined,
    zl: '2',
    sflz: '1',
    ckbh: 'LTCK',
    shdw: undefined,
    bz: undefined,
    yhm: undefined,
    rERPck : undefined,
    yxdj:undefined,
    ERPgzsj:undefined,
    mx: []
};
const DEFAULT_SEARCH_FORM = {
    zt: '0',
    ckdh: undefined,
    djbh: undefined,
    yhm: undefined,
    shdw: undefined,
    bz: undefined,
    shrq: undefined,
    shsj: undefined,
    cpbh: undefined,
    cpgg1: undefined,
    cpgg2: undefined,
    cpmc: undefined,
    lpxx: undefined,
    bgzx: undefined
};
const DEFAULT_KCXX_FORM = {
    cpbh: undefined,
    cpmc: undefined,
    cpgg1: undefined,
    lpxx: undefined,
};
export default {
    name: 'ckdPane',
    components: { khSelect, EleQrCodeSvg, crkkSelect },
    props: {
        height: [String, Number, Object],
        generateIntructionEnable: [Boolean],
        ckdMxxx: Array, //入库单明细数据
        lx: [String],
        hasAddPermission: Boolean,
        hasGenPermission: Boolean,
        hasGenPermission2: Boolean,
        hasFinishPermission: Boolean,
        hasUncheckPermission: Boolean,
        hasQueryPermission: Boolean,
        hasPrintPermission: Boolean,
        hasModifyPermission: Boolean,
        hasDeletePermission: Boolean,
        hasSplitPermission: Boolean,
        hasMxModifyPermission: Boolean,
        defaultFilter: String,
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
                        prop: 'ckdh',
                        label: '出库单号',
                        showOverflowTooltip: true,
                        width: 110
                    },
                    {
                        prop: 'shrq',
                        label: '出库日期',
                        showOverflowTooltip: true,
                        sortable: true,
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
                        prop: 'shdw',
                        label: '去向',
                        showOverflowTooltip: true
                    },
                    ,
                    {
                        prop: 'jhrq',
                        label: '交货日期',
                        showOverflowTooltip: true,
                        width: 100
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
                        label: 'ERP过账状态',
                        slot: 'erpTransferDirect',
                        width: 110
                    },
                    {
                        prop: 'zt',
                        label: '状态',
                        slot: 'zt',
                    },
                    {
                        prop: 'llr',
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
                ];
            }
        },
    },
    created() {
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ZLZTZHD.SHZT' }).then(response => {
            this.djztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'zxzt' }).then(response => {
            this.zxztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'xzt' }).then(response => {
            this.xztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'kwjbxx.kqbs' }).then(response => {
            this.kqbsData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'ZL' }).then(response => {
            this.zlztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'erpTransferDirect' }).then(response => {
            this.ERPgzztData = response
        });
        listDmMc({ 'table': 'USUN_DM_MC_DZB', 'sbm': 'gzzx' }).then(response => {
            this.bgzxdata = response
        });
        listDmMc({ 'table': 'ryxx_v', 'sbm': '3' }).then(response => {
            this.ryxxData = response
        });
        listDmMc({ 'table': 'ckxx_ERP', 'sbm': '3' }).then(response => {
            this.ckxxData = response
        });

        //根据用户来查询当前的保管仓库

    },
    data() {
        return {
            randomKey: Math.random(),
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
            kcxxSelection: [],
            kcxxTableData: [],
            bgzxdata: [],
            bgzx: [],
            ckbh:'',
            kcxxColumns: [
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
                    prop: 'jldw',
                    label: '计量单位',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'lpxx',
                    label: '批次',
                    showOverflowTooltip: true,
                    sortable: true,
                },
                {
                    prop: 'gydw',
                    label: '供应单位',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'kyl',
                    label: '可出总量',
                    showOverflowTooltip: true,
                },
                {
                    prop: 'shsl',
                    label: '实际出库数量',
                    showOverflowTooltip: true,
                    slot: "shsl",
                },
            ],
            showKcxx: false,
            showQuery: false,
            showQRcode: false,
            qrCodeArr: [
            ],
            //质量状态
            zlztData: [],
            //单据状态映射：
            djztData: [],

            zxztData: [],

            kqbsData: [],

            xztData: [],

            ryxxData: [],

            ckxxData: [],

            ERPgzztData: [],
            //是否修改记录
            isUpdate: false,
            form: {
                ...DEFAULT_FORM
            },
            whereForm: {
                ...DEFAULT_SEARCH_FORM
            },
            kcxxForm: {
                ...DEFAULT_KCXX_FORM
            },
            //主表seleection
            selection: [],
            // 表格列配置

            // 表格搜索条件
            where: { zt: 0, ckdh: undefined, yhm: undefined, shdw: undefined, extra: undefined },
            // 当前编辑数据
            current: null,
            // 是否显示编辑弹窗
            showEdit: false,

            priority: undefined,

            zlztOptions: [
                { dm: '0', mc: '不合格品' },
                { dm: '1', mc: '待验品' },
                { dm: '2', mc: '合格品' }
            ],
            sflzOptions: [
                { dm: '0', mc: '红字' },
                { dm: '1', mc: '蓝字' }
            ],
            loading: false,
            tableData: [],
            kcxzcurrpage: 1,
            page: { page: 1, limit: 20 },
            total: 1,
        };
    },
    directives: {
        focus: {
            inserted: function (el) {
                el.querySelector('input').focus()
            }
        }
    },
    watch: {
        kcxxForm: {
            handler: function () {
                this.kcxzcurrpage = 1
                this.page.page = 1
            },
        }
    },
    methods: {
        done(res) {
            if (res.data.length > 0) {
                this.$refs.table.setCurrentRow(res.data[0]);
                this.tableData = res.data
            }
            else //为空的话明细界面就刷新不了了
            {
                this.$refs.table.setCurrentRow(null);
            }

        },
        getUserBgzx() {

        },
        createCkd() {
            splitCpckd({ list: this.selection })
                .then((msg) => {
                    this.loading = false;
                    this.$message.success(msg)
                    this.handleClose()
                    this.reload()
                })
                .catch((e) => {
                    this.loading = false;
                    this.$message.error(e.message);
                });
        },
        showQRcodeDialog() {
            if (this.ckdMxxx.length === 0) {
                this.$message.warning('无明细信息')
            }
            let temp = JSON.parse(JSON.stringify(this.ckdMxxx));
            temp.forEach((item, index) => {
                this.qrCodeArr.push({ id: item.Bar_code, cpgg3: item.cpgg3, cpgg2: item.cpgg2, code: item.Bar_code, sl: item.Quant, lpxx: item.Lotno })
            })
            this.showQRcode = true

        },
        closeQRcodeDialog() {
            this.showQRcode = false
        },
        print() {
            // console.log(this.$refs.printRef0[0].innerHTML)
            //获取后台数据。

            let pages = [];
            this.qrCodeArr.forEach((item, index) => {
                pages.push(this.$refs[`printRef${index}`][0].innerHTML)
            })
            printPage({
                pages,
                style: '<style> .code-group-body {text-align: left;position: relative;padding: 0px 115px 0 -150px;min-height:50px;background-color:red;}.code-group-body>p {margin: 0px 0 3px 100px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body1 {margin-top:0px;font-size: 1px;font-family: 幼圆;color: #333;  }.code-group-body>.code-group-one,.code-group-body>span {position: absolute;left: 0px;top: 0px;}.code-group-body>span {top: 10px;left: 50px;} </style>',
                loading: false
            });
        },
        getckdxx(row) {
            let temp = undefined
            this.tableData.some((item) => {
                if (item.ckdh === row.ckdh) {
                    temp = item
                    return true
                }
            })
            return temp
        },
        generateIntruction() {
            this.$emit('generateIntruction', null);
        },
        generateIntruction2() {
            this.$emit('generateIntruction2', null);
        },
        selectionChange(selection) {
            this.$emit('selection-change', selection);
        },
        currentChange(row) {
            this.$emit('current-change', row);
        },
        /* 表格数据源 */
        datasource({ where }) {
            return listckd({
                ...where, cklx: this.lx, extra2: this.defaultFilter,//默认的条件
                fields: this.createFields().toString() + ',cklx'
            });
        },
        /* 刷新表格 */
        reload(where) {
            Object.assign(this.where, where);
            this.$refs.table.reload({ where: this.where });
        },
        /* 显示编辑 */
        openEdit(row) {
            if (row) {
                this.isUpdate = true
                this.ckbh = ''
                Object.assign(this.form, row);
                let ckdh = [row.ckdh]
                listckdmx({ 'ckdh': ckdh, fields: 'ckdh,mxbh,cpbh,cpmc,lpxx,cpgg1,shsl,bz,cERPck', 'where': 'yapsl >=0' }).then(res => {
                    res = res.map(v => {
                        this.$set(v, 'edit', false)
                        v.originalSl = v.shsl
                        v.originalCERPck = v.cERPck
                        return v
                    })
                    this.form.mx = res
                }).catch(e => {
                    this.$message.error(e.message);
                });
            }
            else {
                this.isUpdate = false
                this.form.yhm = this.$store.state.user.info.username,
                    this.form.shrq = this.$util.toDateString(new Date(), "yyyy-MM-dd")
            }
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
        handleSubmit() {
            let temp = this.form
            // temp.cERPck = 'AW'
            temp.mx = temp.mx.map(v => {
                this.$delete(v, 'edit')
                this.$delete(v, 'originalSl')
                this.$delete(v, 'originalCERPck')
                this.$set(v, 'ghs', v.gydw)//字段转换
                this.$delete(v, 'gydw')
                return v
            })

            const data = {
                ...temp,
                cklx: this.lx
            };
            if (this.isUpdate) {
                modifyOrdeleteCkd({ 'data': data, type: 2 }).then(res => {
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
                addCpckd(data)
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
        handleAttributeAdd() {
            this.showKcxx = true
        },
        handleAttributeUpdate() {
            this.form.mx.some((item)=>{
                if(this.ckbh != null && this.ckbh != ''){
                    item.cERPck = this.ckbh
                }
                item.edit = true
            })
        },
        handleAttributeUpdate1()
        {
            this.form.mx.some((item)=>{
                this.confirmEdit(item)
            })
        },
        /**
         * 修改单个明细行
         * @param {*} row
         */
        cancelEditSL(row) {
            row.rksl = row.originalSl
            row.edit = false
            this.$message.warning('The QTY has been restored to the original value')
        },
        cancelEditCERPck(row) {
            row.cERPck = row.originalCERPck
            row.edit = false
            this.$message.warning('The cERPck has been restored to the original value')
        },
        confirmEdit(row) {
            row.edit = false
            if (row.mxbh != null || row.mxbh != undefined) {
                this.loading = true
                let temp = JSON.parse(JSON.stringify(row));
                this.$delete(temp, 'edit')
                this.$delete(temp, 'originalSl')
                this.$delete(temp, 'originalCERPck')
                modifyOrdeleteCkdMX({ type: 2, 'data': temp })
                    .then(() => {
                        row.originalSl = row.shsl
                        row.originalCERPck = row.cERPck
                        this.loading = false
                    }).catch(e => {
                        this.loading = false
                        this.$message.error(e.message);
                        row.shsl = row.originalSl
                        row.cERPck = row.originalCERPck
                    })
            }
            else {
                row.originalSl = row.shsl
                row.originalCERPck = row.cERPck
            }
        },
        handleAttributeRemove(index, row) {
            this.$confirm('是否确认删除选中的数据项?', '警告', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                if (row.mxbh != null && row.mxbh != undefined) {
                    this.loading = true
                    modifyOrdeleteCkdMX({ type: 3, 'data': { mxbh: row.mxbh, ckdh: row.ckdh } })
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
        setFormGhs(value) {
            if (value != null) {
                this.form.shdw = value.mc
                this.whereForm.shdw = value.mc
            }
            else {
                this.form.shdw = undefined
                this.whereForm.shdw = undefined
            }
        },
        /**
         * 取消和关闭对话框会调用这个方法
         */
        handleClose() {
            this.form = { ...DEFAULT_FORM };
            this.form.mx = []
            // this.$refs.shdw.reSet()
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
            else if (field === 'xzt') {
                temp = row.xzt
                this.xztData.some((item) => {
                    if (item.dm === row.xzt) {
                        if (row.xzt === 0) {
                            color = '#00BFFF'
                        }
                        else if (row.xzt === '1') {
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
            else if (field === 'ccqy') {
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
            else if (field === 'zxzt') {
                temp = row.zxzt
                this.zxztData.some((item) => {
                    if (item.dm === row.zxzt) {
                        if (row.zxzt === '0') {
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
            else if (field === 'ERPgzzt') {
                this.ERPgzztData.some((item) => {
                    temp = row.ERPgzzt
                    if (item.dm === row.ERPgzzt) {
                        if (row.ERPgzzt === '1') {
                            color = '#00BFFF'
                        }
                        else if (row.ERPgzzt === '2') {
                            color = '#2E8B57'
                        }
                        else if (row.ERPgzzt === '0') {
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
            // else if (field === 'yxdj') {
            //     let txt = ''
            //     if (row.yxdj === '2') {
            //         color = '#DC143C'
            //         txt = '高'
            //     }
            //     else if (row.yxdj === '1') {
            //         color = '#FFD700'
            //         txt = '中'
            //     }
            //     else {
            //         color = '#2E8B57'
            //         txt = '低'
            //     }
            //     temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + txt + '</span><br/>'
            // }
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
            else {
                const loading = this.$loading({ lock: true });
                let showMxap = false
                this.ckdMxxx.forEach((item) => {
                    if (item.ckdh === this.selection[0].ckdh) {
                        if (item.wapsl > 0) {
                            showMxap = true
                        }
                    }
                })
                if (showMxap) {
                    this.$prompt('还有明细未安排出库，是否继续审核', '警告', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        inputPattern: /[\S]+/,
                        inputErrorMessage: '请输入审核原因',
                        type: 'warning'
                    }).then(({ value }) => {
                        finishCkd({ type: 5, 'data': { ...this.selection[0], 'ckck': this.selection[0].ckbh, 'remark': value } }).then(res => {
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
                        finishCkd({ type: 5, 'data': { ...this.selection[0], 'ckck': this.selection[0].ckbh, 'remark': null } }).then(res => {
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
                    finishCkd({ type: -5, 'data': { ...this.current, 'ckck': this.current.ckbh } }).then((res) => {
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
            modifyOrdeleteCkd({ 'data': row, type: 3 }).then(res => {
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
            // this.$refs.shdw.reSet()
        },
        handleQuery() {
            var extra = ''
            var and = false
            if (!this.$clientUtil.isNull(this.whereForm.ckdh)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(ckdh = '" + this.whereForm.ckdh + "')"
                and = true
                this.$delete(this.whereForm, 'ckdh')
            }
            // if (this.whereForm.zt != undefined) {
            //     extra += "(zt = " + this.whereForm.zt + ")"
            //     and = true
            //     this.$delete(this.whereForm, 'zt')
            // }
            if (!this.$clientUtil.isNull(this.whereForm.shdw)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(shdw = '" + this.whereForm.shdw + "')"
                and = true
                this.$delete(this.whereForm, 'shdw')
            }
            if (!this.$clientUtil.isNull(this.whereForm.yhm)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(yhm = '" + this.whereForm.yhm + "')"
                and = true
                this.$delete(this.whereForm, 'yhm')
            }
             if (!this.$clientUtil.isNull(this.whereForm.djbh)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(djbh = '" + this.whereForm.djbh + "')"
                and = true
                this.$delete(this.whereForm, 'djbh')
            }
             if (!this.$clientUtil.isNull(this.whereForm.ddbh)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(ddbh = '" + this.whereForm.ddbh + "')"
                and = true
                this.$delete(this.whereForm, 'ddbh')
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
            if (!this.$clientUtil.isNull(this.whereForm.shrq)) {
                if (and) {
                    extra += ' and '
                }
                extra += "(shrq between '" + this.whereForm.shrq[0] + "' and '"
                    + this.whereForm.shrq[1] + "')"
                and = true
                this.$delete(this.whereForm, 'shrq')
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
            if (!this.$clientUtil.isNull(this.whereForm.TLocation)) {
                if (and) {
                    extra += ' and '
                }
                extra += this.getExtra('TLocation', this.whereForm.TLocation)
                and = true
                this.$delete(this.whereForm, 'TLocation')
            }
            if (!this.$clientUtil.isNull(this.whereForm.bgzx)) {
                if (and) {
                    extra += ' and '
                }
                //重新
                //构造，语句，如果是保管中心那会特殊构造。
                extra += 'TLocation in ('
                //删除库存信息里的记录



                this.whereForm.bgzx.forEach((item, i) => {
                    if (i === this.whereForm.bgzx.length - 1) {
                        extra += '\'' + item + '\')'
                    }
                    else {
                        extra += '\'' + item + '\','
                    }
                });
                // extra += this.getExtra('bgzx', this.whereForm.bgzx)
                and = true
                this.$delete(this.whereForm, 'bgzx')
            }

            this.whereForm.extra = extra
            this.reload({ ...this.whereForm })
            this.showQuery = false
        },
        getExtra(field, value) {
            return "EXISTS(SELECT 2 FROM ckdmx_v m WHERE " + field
                + " LIKE '%" + value + "%'"
                + " AND m.ckdh = ckd.ckdh" + ')'
        },
        showQueryDialog() {
            this.showQuery = true
            // this.whereForm.yhm = this.$store.state.user.info.username,
            this.whereForm.shrq = [this.$util.toDateString(new Date(), "yyyy-MM-dd"), this.$util.toDateString(new Date(), "yyyy-MM-dd")]
            // this.whereForm.shsj = [this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm"),this.$util.toDateString(new Date(), "yyyy-MM-dd HH:mm")]
            this.whereForm.zt = '0'
            getBgzx().then(response => {
                this.whereForm.bgzx = response === '' ? [] : response.split(',')
            })
        },
        doPrint() {
            if (this.ckdMxxx.length === 0) {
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
                        prop: 'ckdh',
                        label: '出库单号',
                    },
                    {
                        prop: 'cpbh',
                        label: '物料编号',
                    },
                    {
                        prop: 'cpmc',
                        label: '物料名称',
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
                        prop: 'shsl',
                        label: '数量',
                    },
                ]
                mxdjcolums.filter(item => {
                    htmlHeader.push({ 'field': item.prop, 'title': item.label, style: 'font-size:1px;', thStyle: 'font-size:1px;' })
                })
                let temp = JSON.parse(JSON.stringify(this.ckdMxxx));
                let sum = 0
                let count = 0
                temp.forEach((item, index) => {
                    count = index + 1
                    item.id = count
                    sum += (+item.shsl)
                })
                temp.push({ id: count + 1, ckdh: '合计', cpbh: '', cpmc: '', cpgg1: '', jldw: '', lpxx: '', shsl: sum })
                const html = makeTable(temp, [htmlHeader]);
                let head = '<div style="font-size:3px;">'
                head += '<p>去向' + ': ' + this.current.shdw + '</p>'
                head += '<p>出库单号' + ': ' + this.current.ckdh + '</p>'
                head += '<p>出库日期' + ': ' + this.current.shrq + '</p>'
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
        //双击表格单元格处理
        handleKcxxClose() {
            this.kcxxForm = {
                ...DEFAULT_KCXX_FORM
            }
            this.kcxxTableData = []
        },
        handlAddKCXX() {
            var result = this.form.mx.some(item => {
                return this.kcxxSelection.some(oneselect => item.cpbh === oneselect.cpbh)
            })
            if (result) {
                this.$message({
                    message: '明细中已经存在相同物料记录',
                    type: 'warning'
                })
                return false;
            }
            let temp = JSON.parse(JSON.stringify(this.kcxxSelection));

            this.form.mx = this.form.mx.concat(temp)
            this.form.mx = this.form.mx.map(v => {
                this.$set(v, 'edit', false)
                this.$delete(v, 'kyl')
                this.$delete(v, 'shslisShow')
                this.$delete(v, 'isSelected')
                this.$delete(v, 'total')
                this.$delete(v, 'oldshsl')
                this.$delete(v, 'shdw')
                v.originalSl = v.shsl
                v.originalCERPck = v.cERPck
                v.cERPck = v.ERPck
                v.限定出库托盘 = v.tpbh
                this.$delete(v, 'tpbh')
                this.$delete(v, 'ERPck')
                return v
            })
            //删除库存信息里的记录
            this.kcxxSelection.forEach((item) => {
                this.kcxxTableData.forEach((item2, index) => {
                    if (item.cpbh === item2.cpbh && item.lpxx === item2.lpxx) {
                        this.kcxxTableData.splice(index, 1)
                    }
                }
                )
            })
            this.$refs.kcxxtable.clearSelection()
            // this.kcxxSelection = []
        },
        handlLoadKcxx() {
            const loading = this.$messageLoading('请求中..');           
            if (this.lx === '26') {
                getSysKcxxZC({ page: this.page.page, where: this.kcxxForm, limit: this.page.limit, order: 'cpbh' })
                    .then(res => {
                        if (res.list.length > 0) {
                            this.kcxxTableData = res.list
                            this.total = res.count
                            this.kcxxTableData = this.kcxxTableData.map(item => {
                                return { ...item, isSelected: false }
                            })
                            loading.close();
                        }
                        else //为空的话明细界面就刷新不了了
                        {
                            loading.close();
                            this.kcxxTableData = []
                        }
                    }).catch(e => {
                        loading.close();
                        this.$message.error(e.message);
                    });
            }
            else {
                getSysKcxx({ page: this.page.page, where: this.kcxxForm, limit: this.page.limit, order: 'cpbh' })
                    .then(res => {
                        if (res.list.length > 0) {
                            this.kcxxTableData = res.list
                            this.total = res.count
                            this.kcxxTableData = this.kcxxTableData.map(item => {
                                return { ...item, isSelected: false }
                            })
                            loading.close();
                        }
                        else //为空的话明细界面就刷新不了了
                        {
                            loading.close();
                            this.kcxxTableData = []
                        }
                    }).catch(e => {
                        loading.close();
                        this.$message.error(e.message);
                    });
            }

        },
        focusEvent(row) {
            row.oldshsl = row.shsl
        },

        blurEvent(row) {
            row.isSelected = !row.isSelected
            if (row.shsl !== row.oldshsl) {
                // 。。。此处代码省略（调用修改名称接口）
                this.$message({
                    message: '修改成功',
                    type: 'success',
                    duration: 1000
                })
            }
        },
        cellClick(row) {
            row.isSelected = !row.isSelected
        },
        selectChange(e) {
            this.kcxxSelection = e
        },
        getbgzxName(id) {
            let temp = this.bgzxdata.find((item, i) => {
                return item.dm === id
            });
            if (temp != null) {
                return temp.mc
            }
            else {
                return null
            }
        },
    }
}
</script>

<style>
.content5s tr.current-row>td {
    background-color: #00ff7f !important;
}
</style>

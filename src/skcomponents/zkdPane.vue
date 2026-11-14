<template>
  <div class="ele-body">
    <el-card shadow="never">
      <el-form :model="where" label-width="77px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
        <el-row :gutter="12">
          <el-col :md="4" :sm="12">
            <el-form-item label="转出库位">
              <el-input clearable v-model="where.zckw" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="转入库位">
              <el-input clearable v-model="where.zrkw" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="6">
            <el-form-item label="日期">
              <el-date-picker
                v-model="where.scsj"
                type="datetimerange"
                unlink-panels
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyy-MM-dd HH:mm:ss"
                class="ele-fluid"
              />
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <el-form-item label="状态:">
              <el-select v-model="where.zt" placeholder="单据状态" class="ele-fluid" clearable>
                <el-option label="就绪中" :value="0" />
                <el-option label="执行中" :value="1" />
                <el-option label="完成" :value="2" />
                <el-option label="全部" :value="100" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :md="4" :sm="12">
            <div class="ele-form-actions">
              <el-button type="primary" @click="reload" icon="el-icon-search" class="ele-btn-icon">查询</el-button>
              <el-button icon="el-icon-refresh-left" @click="reload">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 数据表格 -->
      <ele-pro-table
        ref="table"
        :where="where"
        row-key="ysdh"
        :datasource="datasource"
        :columns="columns"
        :need-page="false"
        :selection.sync="selection"
        @update:selection="selectionChange"
        @update:current="currentChange"
        @done="done"
        :height="height.height1"
        highlight-current-row
        class="content5s"
        :current.sync="current"
        border
        size="mini"
      >
        <!-- 表头工具栏 -->
        <template slot="toolbar">
          <el-button @click="openEdit" type="primary" icon="el-icon-plus" class="ele-btn-icon" v-if="hasAddPermission" size="small">添加</el-button>
          <el-button @click="doFinish(current)" type="warning" icon="el-icon-check" class="ele-btn-icon" v-if="hasFinishPermission" size="small" :disabled="!current || current.zt === '2'"
            >审核
          </el-button>
          <el-button @click="putIns" type="warning" icon="el-icon-close" class="ele-btn-icon" v-if="hasTransferPermission" size="small" :disabled="!current || current.zt === '2'">转入 </el-button>
          <slot name="ckdappend" />
        </template>
        <template slot="zt" slot-scope="{ row }">
          <span v-html="getCellRender('zt', row)"></span>
        </template>
        <!-- <template slot="zl" slot-scope="{ row }">
          <span v-html="getCellRender('zl', row)"></span>
        </template>
        <template slot="ERPgzzt" slot-scope="{ row }">
          <span v-html="getCellRender('ERPgzzt', row)"></span>
        </template>
        <template slot="zlx" slot-scope="{ row }">
          <span v-html="getCellRender('zlx', row)"></span>
        </template> -->
        <!-- 操作列 -->
        <template slot="action" slot-scope="{ row }">
          <el-link type="primary" :underline="false" icon="el-icon-edit" v-if="hasModifyPermission" @click="openEdit2(row)" :disabled="row.zt == 2">修改</el-link>
          <el-popconfirm class="ele-action" title="确定要删除此单据吗？" @confirm="doDelete(row)">
            <el-link type="danger" slot="reference" :underline="false" v-if="hasDeletePermission" icon="el-icon-delete" :disabled="row.zt == 2">删除</el-link>
          </el-popconfirm>
        </template>
      </ele-pro-table>
    </el-card>

    <!-- 增加转库记录-->
    <el-dialog title="增加转库记录" :visible.sync="showEdit" width="1400px" @closed="handleClose" :close-on-click-modal="false">
      <el-form ref="form" :model="form" label-width="100px" label-position="center" :rules="rules" custom-class="ele-dialog-form">
        <el-row>
          <el-col :sm="5">
            <el-form-item label="转出区域:" prop="zcqy">
              <el-select clearable class="ele-block" v-model="form.zcqy" placeholder="请选择区域">
                <el-option v-for="item in zcqystatusList" :key="item.status" :label="item.name" :value="item.status" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="3" style="margin-left: -5%">
            <el-form-item prop="zcqy">
              <el-button type="primary" @click="handleAttributeAdd()" size="small">出库库位</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item prop="zckw" style="margin-left: -30%">
              <el-input v-model="form.zckw" placeholder="请输入出库库位" clearable :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item prop="zctp" label="转出托盘:">
              <el-input v-model="form.zctp" placeholder="请输入转出托盘" clearable :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item prop="zcsl" label="可转出数量:">
              <el-input v-model="form.zcsl" placeholder="请输入可转出数量" clearable :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="5">
            <el-form-item label="转入区域:" prop="zrqy">
              <el-select clearable class="ele-block" v-model="form.zrqy" placeholder="请选择区域">
                <el-option v-for="item in zrqystatusList" :key="item.status" :label="item.name" :value="item.status" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="3" style="margin-left: -5%">
            <el-form-item prop="zcqy">
              <el-button type="primary" @click="openEdit1()" size="small" :disabled="form.zckw === undefined">入库库位 </el-button>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item prop="zrkw" style="margin-left: -30%">
              <el-input v-model="form.zrkw" placeholder="请输入转入库位" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item prop="zrtp" label="转入托盘:">
              <el-input v-model="form.zrtp" placeholder="请输入转入托盘" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item prop="zrsl" label="可转入数量:">
              <el-input v-model="form.zrsl" placeholder="请输入可转入数量" clearable :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="7">
            <el-form-item prop="bz" label="备注:">
              <el-input v-model="form.bz" placeholder="请输入备注" clearable />
            </el-form-item>
          </el-col>
        </el-row>

        <el-card :body-style="{ padding: '10px' }" header="明细" shadow="always">
          <el-col :span="24">
            <el-form-item label-width="0px" prop="mx">
              <el-table ref="table1" v-model="form.mx" :data="form.mx" row-key="jlh" size="mini" highlight-current-row border :height="height.height1">
                <!-- <el-table-column prop="jlh" label="记录号" width="80"></el-table-column> -->
                <el-table-column type="index" align="center" label="序号" width="60"></el-table-column>
                <el-table-column prop="cpbh" label="品号"></el-table-column>
                <el-table-column prop="cpmc" label="品名"></el-table-column>
                <el-table-column prop="cpgg1" label="规格"></el-table-column>
                <el-table-column prop="tpbh" label="托盘号"></el-table-column>
                <el-table-column prop="lpxx" label="批号"></el-table-column>
                <el-table-column prop="pmh" label="序列号"></el-table-column>
                <el-table-column prop="zlzt" label="质量状态">
                  <template slot-scope="{ row }">
                    <span v-html="getCellRender('zlzt', row)"></span>
                  </template>
                </el-table-column>
                <el-table-column prop="ykcs" label="原库存数"></el-table-column>
                <el-table-column prop="zcsl" label="转移数量">
                  <template slot-scope="scope">
                    <template v-if="scope.row.edit">
                      <el-input v-model="scope.row.zcsl" class="edit-input" size="mini" oninput="value=value.replace(/[^0-9.]/g,'')" @change="zcslChange" />
                      <el-button class="cancel-btn" size="mini" icon="el-icon-refresh" type="warning" @click="cancelEditSL(scope.row)">取消</el-button>
                    </template>
                    <span v-else>{{ scope.row.zcsl }}</span>
                  </template>
                </el-table-column>
                <!-- <el-table-column prop="jldw" label="计量单位"></el-table-column> -->
                <el-table-column prop="rksj" label="入库时间"></el-table-column>
                <el-table-column label="操作" width="210">
                  <template slot-scope="scope">
                    <el-button type="danger" icon="el-icon-minus" size="mini" circle @click="handleAttributeRemove(scope.$index, scope.row)" />
                    <el-button v-if="scope.row.edit" type="success" size="mini" icon="el-icon-circle-check-outline" @click="confirmEdit(scope.row)">确认 </el-button>
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="scope.row.edit = !scope.row.edit"> 修改</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
        </el-card>
      </el-form>
      <div slot="footer" class>
        <el-button type="primary" @click="transferAll" :loading="loading">全转移</el-button>
        <el-button type="primary" @click="clearAll" :loading="loading">全清零</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="loading">确 定</el-button>
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 修改入库库位-->
    <el-dialog title="修改入库库位" :visible.sync="showEdit2" width="400px" @closed="handleClose" :close-on-click-modal="false">
      <el-form :model="form" label-position="center" :rules="rules" custom-class="ele-dialog-form">
        <el-row>
          <el-col :span="12">
            <el-form-item prop="zcqy">
              <el-button type="primary" @click="openEdit1()">入库库位</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="zrkw">
              <el-input v-model="form.zrkw" placeholder="请输入转入库位" clearable style="width: 150px; margin-left: -15%" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div style="margin-left: 60%; margin-top: 20px">
        <el-button type="primary" @click="handlModifyKWXX" :loading="loading" size="small">确 定</el-button>
        <el-button @click="showEdit2 = false" size="small">关 闭</el-button>
      </div>
    </el-dialog>
    <!--出库时选择库存信息-->
    <el-dialog title="增加转库记录" :visible.sync="showKcxx" width="1500px" @closed="handleKcxxClose" :close-on-click-modal="false">
      <el-form :model="kcxxForm" class="ele-form-search" size="small" @keyup.enter.native="handlLoadKcxx" label-width="80px">
        <el-row :gutter="24">
          <el-col :sm="5">
            <el-form-item label="质量状态:" prop="zlzt">
              <el-select v-model="kcxxForm.zlzt" placeholder="请选择质量状态" class="ele-block" clearable>
                <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item label="品号:">
              <el-input v-model="kcxxForm.cpbh" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item label="品名:">
              <el-input v-model="kcxxForm.cpmc" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item label="规格:">
              <el-input v-model="kcxxForm.cpgg1" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :sm="5">
            <el-form-item label="批号:">
              <el-input v-model="kcxxForm.lpxx" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item label="托盘编号:">
              <el-input v-model="kcxxForm.tpbh" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item label="库位号:">
              <el-input v-model="kcxxForm.kwbh" placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :md="5">
            <el-form-item>
              <el-button type="primary" @click="handlLoadKcxx" icon="el-icon-search" class="ele-btn-icon" size="small"> 查询</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-table
        ref="kcxxtable"
        :data="kcxxTableData"
        border
        style="width: 100%"
        size="small"
        class="content6s"
        @selection-change="selectChange"
        :cell-style="{ padding: '8px 0px 8px 0px' }"
        height="500px"
        @row-dblclick="dataRow"
      >
        <!-- <el-table-column type="selection" header-align="center" align="center" width="50"></el-table-column> -->
        <el-table-column type="index" align="center" label="序号" width="60"></el-table-column>
        <!-- <el-table-column label="记录号" prop="jlh" align="center"></el-table-column> -->
        <el-table-column label="排号" prop="pai" align="center"></el-table-column>
        <el-table-column label="库位号" prop="kwbh" align="center"></el-table-column>
        <el-table-column label="托盘编号" prop="tpbh" align="center"></el-table-column>
        <el-table-column label="品号" prop="cpbh" align="center"></el-table-column>
        <el-table-column label="品名" prop="cpmc" align="center"></el-table-column>
        <el-table-column label="规格" prop="cpgg1" align="center"></el-table-column>
        <el-table-column label="序列号" prop="pmh" width="110" align="center"></el-table-column>
        <el-table-column label="批号" prop="lpxx" width="110" align="center"></el-table-column>
        <el-table-column label="质量状态" prop="zlzt" align="center">
          <template slot-scope="{ row }">
            <span v-html="getCellRender('zlzt', row)"></span>
          </template>
        </el-table-column>
        <!-- <el-table-column label="原库存数" prop="ykcs" align="center"></el-table-column> -->
        <el-table-column label="重量(KG)" prop="sl" align="center"></el-table-column>
        <!-- <el-table-column label="计量单位" prop="jldw" align="center"></el-table-column>
        <el-table-column label="件装量" prop="bzl" align="center"></el-table-column>
        <el-table-column label="供应单位" prop="gydw" align="center"></el-table-column> -->
        <el-table-column label="备注" prop="bz" align="center"></el-table-column>
      </el-table>
      <el-pagination
        style="margin-top: 20px"
        :current-page="page.page"
        :page-size="page.limit"
        :total="total"
        :background="true"
        @size-change="(d) => (page.limit = d) && handlLoadKcxx()"
        @current-change="(d) => (page.page = d) && handlLoadKcxx()"
        :page-sizes="[20, 40, 80, 200]"
        layout="total,sizes, prev, pager, next, jumper"
        class="ele-pagination-circle"
      />
      <div slot="footer" class>
        <!-- <el-button type="primary" @click="handlAddKCXX" :loading="loading">确 定</el-button> -->
        <el-button @click="showKcxx = false">关 闭</el-button>
      </div>
    </el-dialog>
    <!-- 库位信息 -->
    <el-dialog title="增加转库记录" :visible.sync="showkwxx" width="700px" @closed="handleKwxxClose" :close-on-click-modal="false">
      <el-form :model="kwxxForm" class="ele-form-search" size="small">
        <el-row>
          <el-col :sm="10">
            <!-- <el-form-item label="库位编号:"> -->
            <el-input v-model="kwxxForm.kwbh" placeholder="请输入库位编号" clearable />
            <!-- </el-form-item> -->
          </el-col>
          <el-col :sm="10">
            <!-- <el-form-item label="巷道号:"> -->
            <el-input v-model="kwxxForm.hdh" placeholder="请输入巷道号" clearable />
            <!-- </el-form-item> -->
          </el-col>
          <el-col :sm="2">
            <el-form-item>
              <el-button type="primary" @click="handlLoadKwxx" icon="el-icon-search" class="ele-btn-icon" size="small"> 查询</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-table
        ref="kwxxtable"
        :data="kwxxTableData"
        border
        style="width: 100%"
        size="small"
        class="content6s"
        @selection-change="selectChange"
        :cell-style="{ padding: '8px 0px 8px 0px' }"
        height="500px"
        @row-dblclick="dataRow1"
      >
        <el-table-column type="index" align="center" label="序号" width="60"></el-table-column>
        <el-table-column label="转入库位" prop="kwbh" align="center"></el-table-column>
        <el-table-column label="转入托盘" prop="tpbh" align="center"></el-table-column>
        <el-table-column label="库存数量" prop="zsl" align="center"></el-table-column>
      </el-table>
      <el-pagination
        style="margin-top: 20px"
        :current-page="page.page"
        :page-size="page.limit"
        :total="total"
        :background="true"
        @size-change="(d) => (page.limit = d) && handlLoadKwxx()"
        @current-change="(d) => (page.page = d) && handlLoadKwxx()"
        :page-sizes="[20, 40, 80, 200]"
        layout="total,sizes, prev, pager, next, jumper"
        class="ele-pagination-circle"
      />
      <div slot="footer" class>
        <!-- <el-button type="primary" @click="handlAddKCXX" :loading="loading">确 定</el-button> -->
        <el-button @click="showkwxx = false">关 闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import khSelect from './kh-select.vue';
  import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
  import { listOperatekc, listWarehouse, transferAdd, transferRemove, transferPut, transferFinish, transferUpdate } from '@/api/transfer/other';
  import { listTransfer } from '@/api/transfer/other';

  const DEFAULT_FORM = {
    zcqy: undefined,
    zckw: undefined,
    zctp: undefined,
    zcsl: undefined,
    zrqy: undefined,
    zckw: undefined,
    zrkw: undefined,
    zrtp: undefined,
    zrsl: undefined,
    mx: []
  };
  const DEFAULT_KCXX_FORM = {
    cpbh: undefined,
    cpmc: undefined,
    cpgg1: undefined,
    lpxx: undefined
  };
  export default {
    name: 'ckdPane',
    components: { khSelect, EleQrCodeSvg },
    props: {
      height: [String, Number, Object],
      hasAddPermission: Boolean,
      hasFinishPermission: Boolean,
      hasTransferPermission: Boolean,
      hasModifyPermission: Boolean,
      hasDeletePermission: Boolean,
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
              prop: 'zlbh',
              label: '指令号',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'zt',
              label: '状态',
              align: 'center',
              showOverflowTooltip: true,
              slot: 'zt'
            },
            {
              prop: 'czr',
              label: '操作人',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'zckw',
              label: '转出库位',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'zctp',
              label: '转出托盘',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'zrkw',
              label: '转入库位',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'zrtp',
              label: '转入托盘',
              align: 'center',
              showOverflowTooltip: true
            },
            {
              prop: 'scsj',
              label: '生成时间',
              showOverflowTooltip: true,
              formatter: (row, column, cellValue) => {
                return this.$util.toDateString(cellValue);
              }
            },
            {
              prop: 'wcsj',
              label: '完成时间',
              showOverflowTooltip: true,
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
          ];
        }
      }
    },
    created() {},
    data() {
      return {
        kcxxSelection: [],
        kcxxTableData: [],
        kwxxTableData: [],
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
            sortable: true
          },
          {
            prop: 'cpmc',
            label: '物料名称',
            showOverflowTooltip: true
          },
          {
            prop: 'cpgg1',
            label: '物料规格',
            showOverflowTooltip: true
          },
          {
            prop: 'jldw',
            label: '计量单位',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批次',
            showOverflowTooltip: true,
            sortable: true
          },
          {
            prop: 'gydw',
            label: '供应单位',
            showOverflowTooltip: true
          },
          {
            prop: 'kyl',
            label: '可出总量',
            showOverflowTooltip: true
          },
          {
            prop: 'shsl',
            label: '实际出库数量',
            showOverflowTooltip: true,
            slot: 'shsl'
          }
        ],
        showKcxx: false,
        showQRcode: false,
        zcqystatusList: [
          {
            status: 0,
            name: '高架区'
          }
          // },
          // {
          //   status: 1,
          //   name: '待检区'
          // },
          // {
          //   status: 2,
          //   name: '借料区'
          // },
          // {
          //   status: 3,
          //   name: '备货区'
          // }
        ],

        zrqystatusList: [
          {
            status: 0,
            name: '高架区'
          }
          // },
          // {
          //   status: 1,
          //   name: '待检区'
          // },
          // {
          //   status: 2,
          //   name: '借料区'
          // },
          // {
          //   status: 3,
          //   name: '备货区'
          // }
        ],
        statusList: [
          {
            status: '1',
            name: '待验品'
          },
          {
            status: '2',
            name: '合格品'
          },
          {
            status: '3',
            name: '不良品'
          }
        ],
        form: {
          ...DEFAULT_FORM
        },
        kcxxForm: {
          ...DEFAULT_KCXX_FORM
        },
        kwxxForm: {
          kwbh: undefined,
          hdh: undefined
        },
        //主表seleection
        selection: [],
        // 表格列配置

        // 表格搜索条件
        where: {
          zt: undefined,
          zlbh: undefined,
          yhm: undefined,
          shdw: undefined
        },
        // 当前编辑数据
        current: null,
        current1: null,
        // 是否显示编辑弹窗
        showEdit: false,
        showEdit2: false,
        showkwxx: false,
        rules: {
          zlx: [
            {
              required: true,
              message: '请选择操作方',
              trigger: 'blur'
            }
          ],
          zrkw: [{ required: true, message: '请输入转入库位', trigger: 'blur' }]
        },
        loading: false,
        tableData: [],
        kcxzcurrpage: 1,
        page: { page: 1, limit: 20 },
        total: 1
      };
    },
    directives: {
      focus: {
        inserted: function (el) {
          el.querySelector('input').focus();
        }
      }
    },
    watch: {
      kcxxForm: {
        handler: function () {
          this.kcxzcurrpage = 1;
          this.page.page = 1;
        }
      }
    },
    watch: {
      showKcxx: {
        handler: function () {
          if (this.showKcxx) {
            this.handlLoadKcxx();
          }
        }
      }
    },
    methods: {
      done(res) {
        if (res.data.length > 0) {
          this.$refs.table.setCurrentRow(res.data[0]);
          this.tableData = res.data;
        } //为空的话明细界面就刷新不了了
        else {
          this.$refs.table.setCurrentRow(null);
        }
      },
      closeQRcodeDialog() {
        this.showQRcode = false;
      },
      /* 弹窗关闭回调 */
      onClosed() {
        this.current = {};
        this.kwxxwhere = {};
        this.$refs.kwxxtable.reload({ page: 1 });
      },
      selectionChange(selection) {
        this.$emit('selection-change', selection);
      },
      currentChange(row) {
        this.$emit('current-change', row);
      },
      /* 表格数据源 */
      datasource() {
        return listTransfer({
          where: this.where,
          fields: this.createFields().toString()
        });
      },
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({ where: this.where });
      },

      zcslChange() {
        var num = 0;
        this.form.mx.forEach((value, index) => {
          if (value.zcsl) {
            num += Number(value.zcsl);
          }
        });
        this.form.zrsl = num;
      },
      /*显示修改入库库位编辑界面*/
      openEdit2() {
        this.showEdit2 = true;
      },
      /*显示入库库位编辑界面*/
      openEdit1() {
        this.showkwxx = true;
      },
      /* 显示增加记录编辑界面 */
      openEdit() {
        this.showEdit = true;
      },
      handlModifyKWXX() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            transferUpdate({
              zrkw: this.form.zrkw,
              zlbh: this.current.zlbh
            })
              .then((data) => {
                this.$message.success(data.message);
                this.reload();
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
              });
            this.showEdit2 = false;
          } else {
            return false;
          }
        });
      },
      createFields() {
        let arry = [];
        this.columns.filter((item) => {
          if (item.prop != null) {
            arry.push(item.prop);
          }
        });
        return arry;
      },
      //全转移
      transferAll() {
        var sl = 0;
        this.form.mx = this.form.mx.map((v) => {
          sl = sl + (v.sl * 10) / 10;
          v.zcsl = v.sl;
          //响应式数据，只是为了触发表格刷新，没有其他作用
          this.$set(v, 'a', '1');
          return v;
        });
        this.form.zrsl = sl;
      },
      //全清零
      clearAll() {
        this.form.zrsl = 0;
        this.form.mx = this.form.mx.map((v) => {
          // v.zcsl = ""
          this.$delete(v, 'zcsl');
          //响应式数据，只是为了触发表格刷新，没有其他作用
          this.$delete(v, 'a');
          return v;
        });
      },
      handleSubmit() {
        if (this.form.zrkw === undefined) {
          this.$message.error('请选择转入库位');
          return;
        }
        if (this.form.zrsl === 0) {
          this.$message.error('转入数量不能为0，请修改转入数量');
          return;
        }
        if (this.form.zrkw === this.form.zckw) {
          this.$message.error('转入库位不能与转出库位一致');
          return;
        }
        let temp = this.form;

        temp.mx = temp.mx.map((v) => {
          this.$delete(v, 'edit');
          this.$delete(v, 'originalSl');
          this.$set(v, 'ghs', v.gydw);
          this.$delete(v, 'gydw');
          this.$set(v, 'zysl', v.zcsl);
          return v;
        });
        temp.mx = temp.mx.filter((item) => {
          return item.zysl != undefined && item.zysl != '0';
        });
        const data = {
          ...temp
        };
        transferAdd(data)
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

      handleAttributeAdd() {
        this.showKcxx = true;
      },
      /**
       * 修改单个明细行
       * @param {*} row
       */
      cancelEditSL(row) {
        row.rksl = row.originalSl;
        row.edit = false;
        this.$message.warning('The QTY has been restored to the original value');
      },
      confirmEdit(row) {
        console.log(row);
        row.edit = false;
        row.originalSl = row.shsl;
      },
      handleAttributeRemove(index, row) {
        this.$confirm('是否确认删除选中的数据项?', '警告', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.form.mx.splice(index, 1);
            if (this.form.mx.length === 0) {
              this.form = { ...DEFAULT_FORM };
            }
          })
          .catch(() => this.$message.info('已取消删除'));
      },
      /**
       * 取消和关闭对话框会调用这个方法
       */
      handleClose() {
        this.form = { ...DEFAULT_FORM };
        this.form.mx = [];
        // this.kcxxTableData = []
        // this.$refs.shdw.reSet()
      },

      getCellRender(field, row) {
        let temp = '';
        let color = '';
        let label = '';
        let value = undefined;
        if (field === 'zt') {
          value = row.zt;
        } else if (field === 'zlzt') {
          value = row.zlzt;
        }

        if (field === 'zt') {
          if (value === '0') {
            color = 'white';
            label = '就绪';
          } else if (value === '1') {
            color = '#DDAA00';
            label = '执行中';
          } else if (value === '2') {
            color = 'green';
            label = '完成';
          } else if (value === '3') {
            color = 'red';
            label = '满入';
          } else if (value === '4') {
            color = 'red';
            label = '空出';
          }
        }
        if (field === 'zlzt') {
          if (value === '0') {
            color = 'red';
            label = '不合格';
          } else if (value === '1') {
            color = 'yellow';
            label = '待验品';
          } else if (value === '2') {
            color = 'green';
            label = '合格品';
          }
        }

        temp = '<span style="color:black;display:inline-block;background-color:' + color + ';padding:0px 10px;border-radius: 1em 1em 1em 1em;">' + label + '</span><br/>';
        return temp;
      },
      doFinish(row) {
        this.$confirm('确定要审核选中的转库单吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({
              lock: true
            });
            transferFinish({
              zlbh: row.zlbh
            })
              .then((data) => {
                loading.close();
                this.$message.success(data.msg);
                this.reload();
              })
              .catch((e) => {
                this.authLoading = false;
                this.$message.error(e.message);
                loading.close();
              });
          })
          .catch(() => {});
      },
      //删除
      doDelete(row) {
        const loading = this.$loading({ lock: true });
        transferRemove({ zlbh: row.zlbh })
          .then((res) => {
            loading.close();
            this.$message(res.message);
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      //转入
      putIns() {
        //  this.current.entrance = this.entrance;
        transferPut(this.current)
          .then((data) => {
            this.loading = false;
            this.$message.success(data.message);
            this.reload();
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },
      //双击表格单元格处理
      handleKcxxClose() {
        this.kcxxForm = {
          ...DEFAULT_KCXX_FORM
        };
        this.kcxxTableData = [];
      },
      handleKwxxClose() {
        this.kwxxForm = {
          kwbh: undefined,
          hdh: undefined
        };
        this.kwxxTableData = [];
      },
      dataRow(row) {
        var list = [];
        var sl = 0;
        this.kcxxTableData.forEach((value) => {
          if (value.tpbh == row.tpbh) {
            sl = sl + (value.sl * 10) / 10;
            list.push(value);
          }
        });
        this.form.zckw = row.kwbh;
        this.form.zctp = row.tpbh;
        this.form.zcsl = sl;
        this.form.zrtp = row.tpbh;
        this.form.zrsl = 0;
        let temp = JSON.parse(JSON.stringify(list));
        this.form.mx = this.form.mx.concat(temp);
        this.form.mx = this.form.mx.map((v) => {
          this.$set(v, 'edit', false);
          this.$delete(v, 'kyl');
          this.$delete(v, 'shslisShow');
          this.$delete(v, 'isSelected');
          this.$delete(v, 'total');
          this.$delete(v, 'oldshsl');
          v.originalSl = v.shsl;
          v.ghs = v.gydw;
          v.ykcs = v.sl;
          // v.zcsl = "0"
          return v;
        });
        this.showKcxx = false;
      },
      dataRow1(row) {
        this.form.zrkw = row.kwbh;
        if (row.tpbh != '') {
          this.form.zrtp = row.tpbh;
        } else {
          this.form.zrtp = this.form.zctp;
        }

        this.showkwxx = false;
      },
      handlLoadKcxx() {
        const loading = this.$messageLoading('请求中..');
        //  this.$loading({ lock: true });
        listOperatekc({
          page: this.page.page,
          where: this.kcxxForm,
          limit: this.page.limit,
          order: 'cpbh',
          fields: this.createFields().toString()
        })
          .then((res) => {
            if (res.list.length > 0) {
              this.kcxxTableData = res.list;
              this.total = res.count;
              this.kcxxTableData = this.kcxxTableData.map((item) => {
                return { ...item, isSelected: false };
              });
              loading.close();
            } //为空的话明细界面就刷新不了了
            else {
              this.kcxxTableData = [];
              loading.close();
            }
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      handlLoadKwxx() {
        const loading = this.$messageLoading('请求中..');
        //  this.$loading({ lock: true });
        listWarehouse({
          page: this.page.page,
          where: this.kwxxForm,
          limit: this.page.limit
        })
          .then((res) => {
            if (res.list.length > 0) {
              this.kwxxTableData = res.list;
              this.total = res.count;
              this.kwxxTableData = this.kwxxTableData.map((item) => {
                return { ...item };
              });

              loading.close();
            } //为空的话明细界面就刷新不了了
            else {
              this.kwxxTableData = [];
              loading.close();
            }
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      selectChange(e) {
        this.kcxxSelection = e;
      }
    }
  };
</script>

<style scoped></style>
<style>
  .content5s tr.current-row > td {
    background-color: #00ff7f !important;
  }

  .content6s tr:hover > td {
    background-color: #00ff7f !important;
  }
</style>

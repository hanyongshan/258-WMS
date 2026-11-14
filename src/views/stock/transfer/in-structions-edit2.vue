<!-- 用户编辑弹窗 -->
<template slot="toolbar">
  <el-dialog
    width="1500px"
    top="3%"
    :visible="visible"
    :lock-scroll="false"
    @opened="onOpen"
    :destroy-on-close="false"
    :append-to-body="true"
    custom-class="ele-dialog-form"
    title="增加转库记录"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px" @keyup.enter.native="save">
      <!-- 选择弹窗 -->

      <div style="padding-bottom: 15px">
        <!-- 搜索表单 -->
        <el-form :model="where" label-width="77px" class="ele-form-search">
          <el-row :gutter="15">
            <!-- <el-col :sm="5">
              <el-form-item label="物料分类:" prop="wzlb">
                <el-select clearable class="ele-block" v-model="where.wzlb" placeholder="请选择物料状态">
                  <el-option v-for="item in cateList" :key="item.menuid" :label="item.title" :value="item.menuid" />
                </el-select>
              </el-form-item>

            </el-col>-->
            <el-col :sm="5">
              <el-form-item label="质量状态:" prop="zlzt">
                <el-select v-model="where.zlzt" placeholder="请选择质量状态" class="ele-block" clearable>
                  <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
                  <!-- <el-option label="合格品" :value="2" />
                  <el-option label="不良品" :value="0" />-->
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <el-form-item label="产品编号:">
                <el-input v-model="where.cpbh" placeholder="请输入" clearable />
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <el-form-item label="产品名称:">
                <el-input v-model="where.cpmc" placeholder="请输入" clearable />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="15">
            <el-col :sm="5">
              <el-form-item label="产品规格:">
                <el-input v-model="where.cpgg1" placeholder="请输入" clearable />
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <el-form-item label="托盘编号:">
                <el-input v-model="where.tpbh" placeholder="请输入" clearable />
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <el-form-item label="库位号:">
                <el-input v-model="where.kwbh" placeholder="请输入" clearable />
              </el-form-item>
            </el-col>
            <el-col :sm="5">
              <div class="ele-form-actions">
                <el-button type="primary" @click="reload">搜索</el-button>
                <el-button icon="el-icon-refresh-left" @click="reset">重置</el-button>
              </div>
            </el-col>
          </el-row>
        </el-form>

        <!-- 数据表格 -->
        <ele-pro-table
          ref="table"
          :datasource="datasource"
          :columns="columns"
          :where="where"
          height="calc(72.8vh - 261px)"
          :current.sync="current"
          :selection.sync="selection"
          highlight-current-row
          :toolkit="null"
          @row-dblclick="dataRow"
        >
          <template slot="zlzt" slot-scope="{ row }">
            <el-tag v-if="row.zlzt === '0'" type="danger" size="small" effect="dark">不良品</el-tag>
            <el-tag v-else-if="row.zlzt === '1'" type="warning" size="small" effect="dark">待验品</el-tag>
            <el-tag v-else-if="row.zlzt === '2'" type="success" size="small" effect="dark">合格品</el-tag>
            <el-tag v-else type="info" size="small" effect="dark">其他</el-tag>
          </template>
        </ele-pro-table>
      </div>
    </el-form>

    <!--    <div slot="footer">
      <el-button @click="updateVisible(false)">取消 </el-button>
      <el-button type="primary" :loading="loading" @click="changeFather">保存
      </el-button>
    </div>-->
  </el-dialog>
</template>

<script>
  import { listOperatekc } from '@/api/transfer/other';
  // import {
  //   listGoodsbasecate
  // } from '@/api/transfer/other';
  export default {
    name: 'StructionsEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    data() {
      return {
        form: Object.assign({}, { rq: new Date(), djbz: '' }),
        // 是否显示选择弹窗
        showChoose: false,
        // 选择后的数据
        chooseData: null,
        // 表格数据接口
        url: '/operatekc/getlist',

        // 表格列配置
        columns: [
          // {
          //   columnKey: 'selection',
          //   type: 'selection',
          //   width: 45,
          //   align: 'center'
          // },
          // {
          //   prop: "jlh",
          //   label: "记录号",
          //   sortable: "custom",
          //   showOverflowTooltip: true,
          //   minWidth: 70,
          //   align: 'center'
          // },
          {
            prop: 'pai',
            label: '排号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 70,
            align: 'center'
          },
          {
            prop: 'kwbh',
            label: '库位号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'cpbh',
            label: '物料编码',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'cpmc',
            label: '产品名称',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 170
          },
          {
            prop: 'cpgg1',
            label: '产品规格',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'lpxx',
            label: '批号',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'zlzt',
            label: '质量状态',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90,
            slot: 'zlzt'
          },
          {
            prop: 'sl',
            label: '原库存数',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'jldw',
            label: '计量单位',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'bzl',
            label: '件装量',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          },
          {
            prop: 'bz',
            label: '备注',
            sortable: 'custom',
            showOverflowTooltip: true,
            minWidth: 90
          }
        ],
        // 当前编辑数据
        current: null,
        // 表格搜索条件
        where: {
          zlzt: this.zlzt
        },
        // 表单数据

        // 表单验证规则
        rules: {
          sl: [
            {
              required: true,
              message: '请输入数量',
              trigger: 'blur'
            }
          ],

          tpbh: [
            {
              required: true,
              message: '请输入托盘号',
              trigger: 'blur'
            }
          ]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,

        selection: [],

        cateList: [],

        zcqystatusList: [
          { status: 0, name: '高架区' },
          { status: 1, name: '待检区' },
          { status: 2, name: '借料区' },
          { status: 3, name: '备货区' }
        ],

        zrqystatusList: [
          { status: 0, name: '高架区' },
          { status: 1, name: '待检区' },
          { status: 2, name: '借料区' },
          { status: 3, name: '备货区' }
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
        ]
      };
    },
    watch: {
      data() {
        if (this.data) {
          this.form = Object.assign(
            {},
            {
              cpbh: this.data.cpbh,
              cpmc: this.data.cpmc,
              lpxx: this.data.lpxx,
              wapsl: this.data.wapsl,
              jldw: this.data.jldw,
              kwbh: this.data.kwbh,
              ysdh: this.data.ysdh,
              mxbh: this.data.mxbh,
              sl: this.data.sl,
              tpbh: this.data.tpbh,
              zlzt: '2'
            }
          );
          this.isUpdate = true;
          this.chooseData = null;
        }
      }
    },
    mounted() {
      // this.querycateList(); // 查询角色列表
    },
    methods: {
      datasource({ page, limit, where, order }) {
        return listOperatekc({ ...where, ...order, page, limit });
      },
      changeFather() {
        this.$emit('listenTochildEvent', '我是子组件的参数');
      },
      /* 保存编辑 */
      /* 刷新表格 */
      reload() {
        this.$refs.table.reload({
          page: 1,
          where: this.where
        });
      },
      save() {},
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      /* 基础物料分类查询 */
      // querycateList() {

      //   listGoodsbasecate({
      //     page: 1
      //   })
      //     .then((data) => {
      //       this.cateList = data.data;
      //     })
      //     .catch((e) => {
      //       this.authLoading = false;
      //       this.$message.error(e.message);
      //       // loading.close();
      //     });
      // },

      dataRow() {
        if (!this.current) {
          return this.$message.error('请选择数据');
        }
        this.chooseData = this.current;
        this.showChoose = false;
        this.$emit('listenTochildEvent', this.chooseData);
        this.updateVisible(false);
        // this.$emit('done');
      },
      /* 弹窗关闭回调 */
      onOpen() {
        this.current = {};
        this.where = {};
        // this.reload({
        //   page: 1
        // });
      },
      set() {
        this.chooseData = null;
        this.form.kwbh = null;
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

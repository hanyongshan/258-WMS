<!-- 用户编辑弹窗 -->
<template slot="toolbar">
  <el-dialog
    width="1610px"
    top="3%"
    :visible="visible"
    :lock-scroll="false"
    @opened="onOpen"
    :destroy-on-close="false"
    custom-class="ele-dialog-form"
    title="增加转库记录"
    @update:visible="updateVisible"
    @close="close"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="90px" @keyup.enter.native="save">
      <el-card shadow="never" header="单据信息" body-style="padding: 22px 22px 0 22px;">
        <el-row :gutter="15">
          <el-col :sm="4">
            <el-form-item label="转出区域:" style="width: 100%;" prop="zcqy">
              <el-select clearable class="ele-block" v-model="form.zcqy" placeholder="请选择区域">
                <el-option
                  v-for="item in zcqystatusList"
                  :key="item.status"
                  :label="item.name"
                  :value="item.status"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :sm="4" style="margin-left: -80px;">
            <el-form-item prop="zcqy">
              <el-button type="primary" @click="arrangeEdit()" size="small">出库库位</el-button>
            </el-form-item>
          </el-col>
          <el-col :sm="2">
            <el-form-item prop="zckw" style="margin-left: -160px;">
              <el-input v-model="form.zckw" placeholder="请输入出库库位" clearable :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item prop="zctp" label="转出托盘:">
              <el-input v-model="form.zctp" placeholder="请输入转出托盘" clearable :disabled="true" />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
            <el-form-item prop="zcsl" label="可转出数量:">
              <el-input v-model="form.zcsl" placeholder="请输入可转出数量" clearable :disabled="true" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="15">
          <el-col :sm="4">
            <el-form-item label="转入区域:" style="width: 100%;" prop="zrqy">
              <el-select clearable class="ele-block" v-model="form.zrqy" placeholder="请选择区域">
                <el-option
                  v-for="item in zrqystatusList"
                  :key="item.status"
                  :label="item.name"
                  :value="item.status"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :sm="4" style="margin-left: -80px;">
            <el-form-item prop="zcqy">
              <el-button
                type="primary"
                @click="openEdit()"
                size="small"
                :disabled="form.zckw === undefined"
              >入库库位</el-button>
            </el-form-item>
          </el-col>
          <el-col :sm="2">
            <el-form-item prop="zrkw" style="margin-left: -160px;">
              <el-input v-model="form.zrkw" placeholder="请输入出库库位" clearable />
            </el-form-item>
          </el-col>
          <el-col :sm="5">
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
        <el-row :gutter="15">
          <el-col :sm="10">
            <el-form-item prop="bz" label="备注:">
              <el-input v-model="form.bz" placeholder="请输入备注" clearable />
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <!-- 选择弹窗 -->
      <el-card
        shadow="never"
        header="单据明细信息"
        style="margin-top: -20px; height: 500px;"
        body-style="padding: 22px 22px 0 22px;"
        :visible.sync="showChoose"
        width="720px"
      >
        <div style="padding-bottom: 15px;">
          <!-- 搜索表单 -->
          <!-- 数据表格 -->
          <el-table
            :data="list"
            border
            style="width: 100%;"
            row-key="jlh"
            height="calc(60vh - 261px)"
          >
            <el-table-column type="index" width="45" align="center" />
            <el-table-column align="center" width="120" prop="cpbh" label="产品编号"></el-table-column>
            <el-table-column align="center" width="200" prop="cpmc" label="产品名称"></el-table-column>
            <el-table-column align="center" width="240" prop="cpgg1" label="规格"></el-table-column>
            <el-table-column align="center" width="120" prop="lpxx" label="批号"></el-table-column>

            <el-table-column align="center" label="质量状态" prop="zlzt" size="small" width="100">
              <template slot-scope="scope">
                <el-tag
                  :type="
                    scope.row.zlzt === '0'
                      ? 'danger'
                      : scope.row.zlzt === '1'
                        ? 'warning'
                        : 'success'
                  "
                  effect="dark"
                >
                  {{
                    scope.row.zlzt === '0'
                      ? '不合格品'
                      : scope.row.zlzt === '1'
                        ? '待验品'
                        : '合格品'
                  }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column align="center" width="100" prop="ykcs" label="原库存数"></el-table-column>

            <el-table-column label="转移数量" width="160" align="center">
              <template slot-scope="{ row, $index }">
                <el-input-number
                  :precision="2"
                  :maxlength="20"
                  :min="0"
                  :max="999999999"
                  slot="reference"
                  v-if="$index === editIndex"
                  v-model="editRow.zysl"
                  size="small"
                />
                <span v-else>{{ row.zysl }}</span>
              </template>
            </el-table-column>

            <el-table-column align="center" width="100" prop="jldw" label="计量单位"></el-table-column>
            <el-table-column align="center" width="200" prop="rksj" label="入库时间"></el-table-column>

            <el-table-column label="操作" width="130px" align="center" :resizable="false">
              <template slot-scope="{ row, $index }">
                <div v-if="$index === editIndex">
                  <el-link
                    @click="onSave(row, $index)"
                    icon="el-icon-check"
                    type="success"
                    :underline="false"
                  >保存</el-link>
                  <el-link
                    @click="onCancel(row, $index)"
                    icon="el-icon-close"
                    type="warning"
                    :underline="false"
                  >取消</el-link>
                </div>
                <div v-else>
                  <el-link
                    @click="onEdit(row, $index)"
                    icon="el-icon-edit"
                    type="primary"
                    :underline="false"
                  >修改</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-card>
    </el-form>

    <div slot="footer">
      <el-button-group>
        <el-button type="success" @click="getSummaries3()">全转移</el-button>
        <el-button type="danger" @click="getSummaries4()">全清零</el-button>
        <el-button type="warning" @click="updateVisible(false)">取消</el-button>
        <el-button
          type="primary"
          :loading="loading"
          @click="save"
          :disabled="form.zrsl === undefined || form.zrsl === 0"
        >保存</el-button>
      </el-button-group>
    </div>
    <in-structions-edit2
      :visible.sync="showArrangeEdit"
      :msg="myMsg"
      v-on:listenTochildEvent="showMessageFromChild"
      :data="current"
      @done="reload"
    />
    <tray-in-edit
      :data="current"
      :lx="this.where.lx"
      :visible.sync="showEdit"
      @done="reload"
      v-on:listenTochildEvent2="showMessageFromChild2"
    />
  </el-dialog>
</template>

<script>
import InStructionsEdit2 from './in-structions-edit2';
import TrayInEdit from './tray-in-edit';
import { transferAdd, listTransferKcdata } from '@/api/transfer/other';
export default {
  name: 'StructionsEdit',
  components: { InStructionsEdit2, TrayInEdit },
  props: {
    // 弹窗是否打开
    visible: Boolean,
    // 修改回显的数据
    data: Object
  },
  data() {
    return {
      form: Object.assign(
        {},
        {
          zrtp: undefined,
          zrkw: undefined,
          zcqy: 0,
          zrqy: 0
        }
      ),

      list: [],
      // 是否显示选择弹窗
      showChoose: false,

      showEdit: false,
      // 选择后的数据
      chooseData: null,

      myMsg: '我是父组件参数',

      // 表格列配置
      columns: [
        {
          columnKey: 'selection',
          type: 'selection',
          width: 45,
          align: 'center'
        },
        {
          prop: 'jlh',
          label: '记录号',
          sortable: 'custom',
          showOverflowTooltip: true,
          minWidth: 70,
          align: 'center'
        },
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

      editIndex: null,
      // 是否是修改
      isUpdate: false,

      selection: [],

      cateList: [],

      zcqystatusList: [
        {
          status: 0,
          name: '高架区'
        },
        {
          status: 1,
          name: '待检区'
        },
        {
          status: 2,
          name: '借料区'
        },
        {
          status: 3,
          name: '备货区'
        }
      ],

      zrqystatusList: [
        {
          status: 0,
          name: '高架区'
        },
        {
          status: 1,
          name: '待检区'
        },
        {
          status: 2,
          name: '借料区'
        },
        {
          status: 3,
          name: '备货区'
        }
      ],

      showArrangeEdit: false,

      editRow: {},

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
        this.tableData = [];
      }
    }
  },
  mounted() {
    // this.querycateList(); // 查询角色列表
  },
  methods: {
    /* 保存编辑 */
    /* 刷新表格 */
    arrangeEdit() {
      this.showArrangeEdit = true;
    },
    reload() {
      this.$refs.table.reload({
        page: 1,
        where: this.where
      });
    },
    close() {
      this.$refs.form.form = ''
    },
    save() {
      this.$confirm('确定创建转库单吗?', '提示', {
        type: 'warning'
      })
        .then(() => {
          const loading = this.$loading({
            lock: true
          });

          transferAdd(
            Object.assign({}, this.form, {
              list: this.list
            })
          )
            .then((data) => {
              this.$message({
                type: 'success',
                message: data.message
              });
              loading.close();
              this.updateVisible(false);
              this.$emit('done');
            })
            .catch((e) => {
              this.authLoading = false;
              this.$message.error(e.message);
              loading.close();
            });
        })
        .catch(() => { });
    },
    /* 基础物料分类查询 */
    // querycateList() {
    //   this.$http.post('/goodsbasecate/getlist', {
    //     page: 1
    //   }).then(res => {
    //     if (res.data.state === 1) {
    //       this.cateList = res.data.data;
    //     } else {
    //       this.$message.error(res.data.msg);
    //     }
    //   }).catch(e => {
    //     this.$message.error(e.message);
    //   });
    // },
    /* 修改行 */
    onEdit(row, index) {
      this.editIndex = index;
      this.editRow = Object.assign({}, row);
    },
    /* 保存编辑 */

    onSave(row, index) {
      if (!this.editRow.zysl) {
        return this.$message.error('请输入数量');
      }
      if (this.editRow.zysl > this.editRow.ykcs) {
        return this.$message.error('输入数量不能大于原库存数！');
      }

      //this.list[index] = Object.assign({}, this.editRow, {__is_add: false});
      this.list[index] = this.editRow;
      this.editIndex = null;
      this.editRow = {};
      this.getSummaries2();
      // 如果需要请求接口保存可以在这里写
    },

    /* 取消编辑 */
    onCancel(row, index) {
      if (row.__is_add) {
        this.list.splice(index, 1);
      }
      this.editIndex = null;
      this.editRow = {};
    },
    showMessageFromChild(data) {
      //这里传递过来的记录号，在后台查询所有的信息。返回。
      listTransferKcdata({
        kwbh: data.kwbh,
        tpbh: data.tpbh
      })
        .then((data) => {
          this.list = data.data;
          this.form.zckw = data.zckw;
          this.form.zctp = data.zctp;
          this.form.zcsl = Number(data.kzsl);
          this.form.zrtp = data.zrtp;
          this.form.zrsl = data.zrsl;
        })
        .catch((e) => {
          this.authLoading = false;
          this.$message.error(e.message);
        });
    },
    showMessageFromChild2(data) {
      //这里传递过来的记录号，在后台查询所有的信息。返回。
      //先判断一下总数量，如果总数量等于0的话，那么直接复制库位编码即可，如果是大于0的话，那么托盘编号也需要赋值
      if (data.zsl == 0) {
        this.form.zrkw = data.kwbh;
      } else {
        this.form.zrkw = data.kwbh;
        this.form.zrtp = data.tpbh;
      }
      this.$forceUpdate();
    },
    dataRow() {
      if (!this.current) {
        return this.$message.error('请选择数据');
      }
      this.chooseData = this.current;
      this.showChoose = false;
    },
    /* 弹窗关闭回调 */
    onOpen() {
      this.current = {};
      this.where = {};
    },
    getSummaries2() {
      let sum = 0;
      this.list.forEach((item) => {
        //遍历prodAllPrice这个字段，并累加
        sum += Number(item.zysl);
      });
      //返回
      this.sum = sum;
      this.form.zrsl = this.sum;
      this.$forceUpdate();
    },
    getSummaries3() {
      let sum = 0;
      this.list.forEach((item) => {
        //遍历prodAllPrice这个字段，并累加
        //全转移还需要，给转移数量赋值。
        sum += Number(item.ykcs);
        item.zysl = Number(item.ykcs);
      });
      //返回
      this.sum = sum;
      this.form.zrsl = this.sum;

      this.$forceUpdate();
    },
    getSummaries4() {
      this.form.zrsl = 0;
      this.list.forEach((item) => {
        //全转移还需要，给转移数量赋值。
        item.zysl = 0;
      });
      this.$forceUpdate();
    },
    /* 显示编辑 */
    openEdit() {
      this.showEdit = true;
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

<template>
  <div>
    <splitpanes class="default-theme" horizontal @resize="updatePaneSize" :style="{ height: heiht + 'px' }">
      <pane :size="paneSize1">
        <div class="demo-icon-header ele-bg-white">
          <ckd-pane
            @selection-change="selectionChangeCkd"
            @current-change="currentChangeCkd"
            @generateIntruction="generateIntruction"
            :generateIntructionEnable="hasmx"
            :ckdMxxx="ckdMxxx"
            :hasAddPermission="hasAddPermission"
            :hasGenPermission="hasGenPermission"
            :hasGenPermission2="hasGenPermission2"
            @generateIntruction2="generateIntruction2"
            :hasFinishPermission="hasFinishPermission"
            :hasUncheckPermission="hasUncheckPermission"
            :hasQueryPermission="hasQueryPermission"
            :hasPrintPermission="hasPrintPermission"
            :hasModifyPermission="hasModifyPermission"
            :hasDeletePermission="hasDeletePermission"
            :hasMxModifyPermission="hasMxModifyPermission"
            :hasSplitPermission="hasSplitPermission"
            :lx="djlx"
            ref="ckd"
            :height="ckdStyle"
            style="margin-top: -20px; margin-left: -15px; margin-right: -15px"
            :columns="ckdcolumns"
            :defaultFilter="defaultFilter"
          >
            <template slot="ckdappend">
              <slot name="ckdappend" />
            </template>
          </ckd-pane>
        </div>
      </pane>
      <pane :size="paneSize2">
        <div class="demo-icon-header ele-bg-white">
          <el-tabs v-model="activeName" @tab-click="handleClick" style="margin-top: 0px; margin-left: 5px; margin-right: -15px">
            <el-tab-pane label="物资汇总" name="first" :key="'first'">
              <ckd-mx-pane
                ref="ckdmx"
                :height="ckdStyle"
                style="margin-top: -30px; margin-left: -19px; margin-right: -15px"
                :hasMxModifyPermission="hasMxModifyPermission"
                @mxselection-change="selectionChangeCkdmx"
                @mxdata-change="mxdataChanged"
                :columns="ckdmxcolumns"
                @current-change="currentChangeCkdMX"
                :lx="djlx"
              >
              </ckd-mx-pane>
            </el-tab-pane>
            <el-tab-pane label="库位操作指令" name="second" :key="'second'" v-if="hasZlPane">
              <ckzl-pane
                ref="ckzl"
                :height="ckdStyle"
                style="margin-top: -30px; margin-left: -19px; margin-right: -15px"
                :hasDelInstPermission="hasDelInstPermission"
                :hasExecInstPermission="hasExecInstPermission"
                :hasManualInstPermission="hasManualInstPermission"
                :hasModifyInstPermission="hasModifyInstPermission"
                :columns="ckdzlcolumns"
                :lx="djlx"
              ></ckzl-pane>
            </el-tab-pane>
          </el-tabs>
        </div>
      </pane>
    </splitpanes>

    <el-dialog title="安排库位" :visible.sync="showEdit" width="1500px" @closed="handleClose" :close-on-click-modal="false">
      <ele-pro-table
        :datasource="kcxxData"
        :columns="kcxxColumns"
        sub-title="待出库项"
        :need-page="false"
        :toolkit="[]"
        highlight-current-row
        @cell-dblclick="tableCellDbEdit"
        height="250px"
        :selection.sync="kcxxselection"
      >
      </ele-pro-table>
      <div slot="footer" class>
        <!-- <el-button type="primary" @click="handleSubmit">确 定</el-button> -->
        <el-button @click="showEdit = false">取 消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="安排超发库位" :visible.sync="showEdit2" width="1400px" @closed="handleClose2" :close-on-click-modal="false">
      <ele-pro-table
        :datasource="kcxxData2"
        :columns="kcxxColumns"
        sub-title="待出库项"
        :need-page="false"
        :toolkit="[]"
        highlight-current-row
        @cell-dblclick="tableCellDbEdit2"
        height="250px"
        :selection.sync="kcxxselection"
      >
      </ele-pro-table>
      <div slot="footer" class>
        <!-- <el-button type="primary" @click="handleSubmit">确 定</el-button> -->
        <el-button @click="showEdit2 = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { Splitpanes, Pane } from 'splitpanes';
  import ckdPane from '@/skcomponents/ckdPane.vue';
  import ckdMxPane from '@/skcomponents/ckdMxPane.vue';
  import ckzlPane from '@/skcomponents/ckzlPane.vue';
  import 'splitpanes/dist/splitpanes.css';
  import { listSqlData } from '@/api/common/simpleData';
  import { math } from '@/skutils/math.js';
  import { allocateRetrieveCells, allocateRetrieveCells2 } from '@/api/cpckgl/cpckgl';
  export default {
    name: 'split_ck_pane_page',
    components: { Splitpanes, Pane, ckdPane, ckdMxPane, ckzlPane },
    created() {
      let bgck = this.$getBgck();
      if (bgck != '') {
        let temp = bgck.split(',');
        this.defaultFilter += ' cERPck IN( ';
        temp.forEach((item, i) => {
          if (i === temp.length - 1) {
            this.defaultFilter += "'" + item + "')";
          } else {
            this.defaultFilter += "'" + item + "',";
          }
        });
      }
      if (this.$getJbjs() === 2) {
        //只能看到自己创建的单据
        if (this.defaultFilter.length > 0) {
          this.defaultFilter += ' AND yhm=' + "'" + this.$store.state.user.info.username + "'";
        } else {
          this.defaultFilter += ' yhm=' + "'" + this.$store.state.user.info.username + "'";
        }
      }
      // console.log(this.defaultFilter)
    },
    props: {
      djlx: [String],
      hasZlPane: {
        type: Boolean,
        default: true
      },
      ckdcolumns: Array,
      ckdmxcolumns: Array,
      ckdzlcolumns: Array,
      hasAddPermission: Boolean,
      hasGenPermission: Boolean,
      hasGenPermission2: Boolean,
      hasFinishPermission: Boolean,
      hasUncheckPermission: Boolean,
      hasQueryPermission: Boolean,
      hasPrintPermission: Boolean,
      hasModifyPermission: Boolean,
      hasDeletePermission: Boolean,
      hasDelInstPermission: Boolean,
      hasExecInstPermission: Boolean,
      hasManualInstPermission: Boolean,
      hasModifyInstPermission: Boolean,
      hasSplitPermission: Boolean,
      hasMxModifyPermission: Boolean
    },
    data() {
      return {
        rules: {
          tpbh: [
            {
              required: true,
              message: '请输入',
              trigger: 'blur'
            }
          ]
        },
        defaultFilter: '', //默认的查询条件，加单据权限或者保管区域权限
        hasmx: false,
        showEdit: false,
        showEdit2: false,
        activeName: 'first',
        isChildUpdate1: true,
        isChildUpdate2: false,
        paneSize1: 50,
        paneSize2: 50,
        heiht: 820,
        ckdStyle: { height1: 320 + 'px', height2: 310 + 'px' },
        ckdMxxx: [], //选中的出库单的明细
        ckdCurrent: undefined, //单选出库单当前行
        ckdSelection: [],
        ckdmxSelection: [], //出库单明细选中信息
        kcxxData: [],
        kcxxData2: [],
        kcxxselection: [],
        //手动安排库位库存显示界面
        kcxxColumns: [
          // {
          //   columnKey: 'selection',
          //   type: 'selection',
          //   width: 20,
          //   align: 'center'
          // },
          {
            columnKey: 'index',
            type: 'index',
            width: 50,
            align: 'center'
          },
          {
            prop: 'jlh',
            label: '库存记录号',
            showOverflowTooltip: true
          },
          {
            prop: 'ckmc',
            label: '仓库名称'
          },
          {
            prop: 'ERPck',
            label: 'ERP仓库'
          },
          {
            prop: 'gydw',
            label: '供应商编码'
          },
          {
            prop: 'cpbh',
            label: '产品编号',
            sortable: true,
            width: 150
          },
          {
            prop: 'cpmc',
            label: '产品名称',
            sortable: true,
            width: 150
          },
          {
            prop: 'cpgg1',
            label: '规格',
            sortable: true,
            width: 200
          },
          {
            prop: 'kwbh',
            label: '库位编号',
            sortable: true
          },
          {
            prop: 'tpbh',
            label: '托盘编号',
            showOverflowTooltip: true
          },
          {
            prop: 'lpxx',
            label: '批号',
            showOverflowTooltip: true
          },
          {
            prop: 'pmh',
            label: '序列号',
            showOverflowTooltip: true
          },
          // {
          //   prop: 'boxno',
          //   label: '箱号',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'gydw',
          //   label: '工厂',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'ywbq',
          //   label: '有无标签',
          //   showOverflowTooltip: true,
          // },
          // {
          //   prop: 'ywbg',
          //   label: '有无报告',
          //   showOverflowTooltip: true,
          // },
          {
            prop: 'sl',
            label: '可出数量',
            sortable: true
          },
          {
            prop: 'bz',
            label: '库存备注',
            width: 200
          },
          {
            prop: 'rksj',
            label: '入库时间',
            sortable: true,
            width: 200,
            formatter: (row, column, cellValue) => {
              return this.$util.toDateString(cellValue);
            }
          }
        ],
        //安排库位的当前明细行
        apckdqmx: undefined,
        //明细行的
        indexGen: 0
      };
    },
    methods: {
      updatePaneSize(e) {
        this.paneSize1 = Math.round(e[0]['size']);
        this.paneSize2 = Math.round(e[1]['size']);
        let temp1 = (this.heiht * this.paneSize1) / 100;
        let temp11 = temp1 - 120;
        this.ckdStyle.height1 = temp11 + 'px';
        let temp2 = (this.heiht * this.paneSize2) / 100;
        let temp22 = temp2 - 120;
        this.ckdStyle.height2 = temp22 + 'px';
      },
      handleClick(tab) {
        if (tab.name == 'first') {
          this.isChildUpdate1 = true;
          this.isChildUpdate2 = false;
          this.$refs.ckdmx.reload(); //重新加载明细
        } else if (tab.name == 'second') {
          this.isChildUpdate1 = false;
          this.isChildUpdate2 = true;
          this.$refs.ckzl.reload(); //重新加载明细
        }
      },
      selectionChangeCkd(selection) {
        this.ckdSelection = selection;
        let temp = [];
        let ckdxx = [];
        if (selection.length > 0) {
          selection.map((d) => {
            temp.push(d.ckdh);
            ckdxx.push({ ckdh: d.ckdh, sflz: d.sflz, 限定出库口: d.限定出库口 });
          });
          this.$refs.ckdmx.reload({ ckdh: temp });
          this.activeName = 'first';
          if (this.hasZlPane) {
            this.$refs.ckzl.setCkdxx(ckdxx); //设置入库指令的单据信息
          }
        } else {
          this.$refs.ckd.reload();
        }
      },
      /**
       * 出库单当前行发生变化，更新出库单明细信息
       */
      currentChangeCkd(row) {
        if (row === null) {
          this.$refs.ckdmx.reload(null);
          let ckdxx = [];
          if (this.hasZlPane) {
            this.$refs.ckzl.setCkdxx(ckdxx); //设置指令的单据信息
          }
        } else {
          this.ckdCurrent = row;
          let temp = [];
          let ckdxx = [];
          temp.push(row.ckdh);
          ckdxx.push({ ckdh: row.ckdh, sflz: row.sflz, 限定出库口: row.限定出库口 });
          this.$refs.ckdmx.reload({ ckdh: temp });
          this.activeName = 'first';
          if (this.hasZlPane) {
            this.$refs.ckzl.setCkdxx(ckdxx); //设置指令的单据信息
          }
        }
      },
      /**
       * 出库单明细当前行发生变化，更新出库指令信息
       */
      currentChangeCkdMX(row) {
        if (row === null) {
          this.$refs.ckzl.reload(null);
        } else {
          // this.ckdCurrent = row
          let temp = [];
          temp.push(row.mxbh);
          if (temp.length > 0) {
            if (this.hasZlPane) {
              this.$refs.ckzl.reload({ mxbh: temp });
            }
          }
        }
      },
      /**
       * 出库单明细的selecttion事件
       * @param {*} selection
       */
      selectionChangeCkdmx(selection) {
        this.ckdmxSelection = selection;
        let temp = [];
        selection.map((d) => {
          temp.push(d.mxbh);
        });
        if (temp.length > 0) {
          if (this.hasZlPane) {
            this.$refs.ckzl.reload({ mxbh: temp });
          }
        }
      },
      mxdataChanged(boolean) {
        this.hasmx = boolean;
        // this.$refs.ckd.setRkdMxxx()
        this.ckdMxxx = this.$refs.ckdmx.getTabledata(); //设置入库指令的单据信息
      },
      generateIntruction() {
        if (this.ckdSelection.length === 0) {
          this.$message.warning('至少勾选一条单据');
          return;
        } else if (this.ckdSelection.length > 1) {
          this.$message.warning('只能选择一条单据进行安排');
          return;
        }
        this.$confirm('是否在选定出库单的所有明细上自动安排出库库位？', '操作确认', {
          closeOnClickModal: false,
          distinguishCancelAndClose: true,
          confirmButtonText: '自动安排',
          cancelButtonText: '手动安排'
        })
          .then(() => {
            //自动安排,获取ckd表的selection
            if (this.ckdSelection.length > 0) {
              let data = [];
              this.ckdSelection.forEach((item) => {
                data.push({ pzbh: item.ckdh });
              });
              allocateRetrieveCells({ data: data })
                .then(() => {
                  this.$refs.ckd.reload();
                })
                .catch((e) => {
                  this.$message.error(e.message);
                });
            } else {
              // this.$message.warning('请先勾选需要自动安排的出库单据');
              let data = [];
              data.push({ pzbh: this.ckdCurrent.ckdh });
              allocateRetrieveCells({ data: data })
                .then(() => {
                  this.$refs.ckd.reload();
                })
                .catch((e) => {
                  this.$message.error(e.message);
                });
            }
          })
          .catch((action) => {
            if (action === 'cancel') {
              //手动安排，获取ckdmx的记录，不管是否勾选
              this.showEdit = true;
              this.manualChoose();
            } else {
              this.$message({
                type: 'info',
                message: '点击了关闭按钮'
              });
            }
          });
      },
      generateIntruction2() {
        this.showEdit2 = true;
        this.manualChoose2();
      },
      manualChoose() {
        this.$refs.ckdmx.getTabledata().some((item, index) => {
          this.apckdqmx = undefined;
          if (item.wapsl > 0 && index >= this.indexGen) {
            this.apckdqmx = item;
            this.indexGen = index;
            return true;
          }
        });
        if (this.apckdqmx === undefined) {
          this.handleClose();
          this.showEdit = false;
          return;
        }
        let ckdxx = this.$refs.ckd.getckdxx(this.apckdqmx);
        if (this.apckdqmx != undefined && ckdxx != undefined) {
          let table = 'cpkcxx_v';
          //暂存出库，查看cpkcxx_v2视图
          if (this.djlx === '26') {
            table = 'cpkcxx_v2';
          }
          this.$refs.ckdmx.setCurrentRow(this.apckdqmx);
          let sql = '';
          sql += 'select jlh,ckmc,kwbh,tpbh,lpxx,cpbh,cpmc,gydw,cpgg1,ywbg,sl,bz,rksj,pmh,ERPck from ' + table + " where cpbh='";
          sql += this.apckdqmx.cpbh;
          sql += "'";
          sql += ' AND ';
          if (this.apckdqmx.lpxx != null && this.apckdqmx.lpxx != undefined && this.apckdqmx.lpxx.length > 0) {
            sql += "lpxx='";
            sql += this.apckdqmx.lpxx;
            sql += "'";
            sql += ' AND ';
          }
          if (this.apckdqmx.pmh != null && this.apckdqmx.pmh != undefined && this.apckdqmx.pmh.length > 0) {
            sql += "pmh='";
            sql += this.apckdqmx.pmh;
            sql += "'";
            sql += ' AND ';
          }
          if (this.apckdqmx.cERPck != null && this.apckdqmx.cERPck != undefined && this.apckdqmx.cERPck.length > 0) {
            sql += "ERPck = '";
            sql += this.apckdqmx.cERPck;
            sql += "'";
            sql += ' AND ';
          }
          sql += 'zlzt=';
          sql += ckdxx.zl;
          sql += '';
          sql += ' AND ';
          sql += "ckmc='";
          sql += ckdxx.ckbh;
          sql += "'";
          sql +=
            " AND kwbh not in('wk-1','FJ001','FJ002','FJ003','FJ004','FJ005','2LHC001', '2LHC002', '2LHC003', '2LHC004','1LHC001', '1LHC002', '1LHC003', '1LHC004' )  ORDER BY CAST(rksj AS INT),ceng";
          // console.log(sql)
          listSqlData({ sql })
            .then((res) => {
              if (res.length === 0) {
                if (this.hasMore()) {
                  this.indexGen++;
                  this.manualChoose();
                }
              } else {
                this.kcxxData = res;
              }
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      manualChoose2() {
        this.$refs.ckdmx.getTabledata().some((item, index) => {
          this.apckdqmx = undefined;
          if (item.wapsl > 0 && index >= this.indexGen) {
            this.apckdqmx = item;
            this.indexGen = index;
            return true;
          }
        });
        if (this.apckdqmx === undefined) {
          this.handleClose2();
          this.showEdit2 = false;
          return;
        }
        let ckdxx = this.$refs.ckd.getckdxx(this.apckdqmx);
        if (this.apckdqmx != undefined && ckdxx != undefined) {
          this.$refs.ckdmx.setCurrentRow(this.apckdqmx);
          let sql = '';
          sql += "select jlh,ckmc,kwbh,tpbh,lpxx,ckdjbh,sl,bz,rksj from cpkcxx_v where cpbh='";
          sql += this.apckdqmx.cpbh;
          sql += "'";
          sql += ' AND ';
          if (this.apckdqmx.lpxx != null && this.apckdqmx.lpxx != undefined && this.apckdqmx.lpxx.length > 0) {
            sql += "lpxx='";
            sql += this.apckdqmx.lpxx;
            sql += "'";
            sql += ' AND ';
          }
          sql += 'zlzt=';
          sql += ckdxx.zl;
          sql += '';
          sql += ' AND ';
          sql += "ckmc='";
          sql += ckdxx.ckbh;
          sql += "'";
          //判断出库类型，如果是23，那么需要加不等于空的情况，单据号，
          // console.log(this.djlx);
          if (this.djlx === '23') {
            sql += ' AND ckdjbh is not null ';
          }
          sql += " AND KWBH='wk-1' ORDER BY CAST(rksj AS INT),ceng";
          listSqlData({ sql })
            .then((res) => {
              if (res.length === 0) {
                if (this.hasMore()) {
                  this.indexGen++;
                  this.manualChoose2();
                }
              } else {
                this.kcxxData2 = res;
              }
            })
            .catch((e) => {
              this.$message.error(e.message);
            });
        }
      },
      handleClose() {
        this.apckdqmx = undefined;
        this.indexGen = 0;
        this.reloadCkd();
      },
      //是否还有明细需要安排
      hasMore() {
        if (this.indexGen === this.$refs.ckdmx.getTabledata().length - 1) {
          return false;
        } else {
          return true;
        }
      },
      handleSubmit() {},
      // tableCellDbEdit(row) {
      //   // console.log(math.add(0.1, 0.2, 0.5))
      //   let para = {
      //     'jlh': row.jlh, 'ckmc': row.ckmc, 'kwbh': row.kwbh,
      //     'lpxx': row.lpxx, 'mxbh': this.apckdqmx.mxbh, 'pzbh': this.apckdqmx.ckdh
      //   }
      //   const loading = this.$messageLoading('请求中..');
      //   console.log('运行至，关闭界面5')
      //   if ((+this.apckdqmx.wapsl) > (+row.sl)) {
      //     console.log('运行至，关闭界面4')
      //     para.cksl = row.sl+''
      //     allocateRetrieveCells({ 'data': [para] }).then(() => {
      //       this.apckdqmx.yapsl = (+this.apckdqmx.yapsl) + (+row.sl)
      //       this.apckdqmx.wapsl = math.subtract(this.apckdqmx.wapsl, row.sl)
      //       //删除kcxx里的当前记录
      //       this.kcxxData.splice(this.kcxxData.indexOf(row), 1)
      //       loading.close();
      //     }).catch(e => {
      //       this.$message.error(e.message);
      //       loading.close();
      //     })
      //   }
      //   else {
      //     console.log('运行至，关闭界面3')
      //     //安排下一条明细
      //     para.cksl = this.apckdqmx.wapsl+''
      //     allocateRetrieveCells({ 'data': [para] }).then(() => {
      //       console.log('运行至，关闭界面1')
      //       this.apckdqmx.yapsl = (+this.apckdqmx.yapsl) + (+this.apckdqmx.wapsl)
      //       this.apckdqmx.wapsl = "0"
      //       this.indexGen++
      //       this.manualChoose()
      //       console.log('运行至，关闭界面2')
      //       loading.close();
      //     }).catch(e => {
      //       this.$message.error(e.message);
      //       loading.close();
      //     })
      //   }

      // },
      tableCellDbEdit2(row) {
        // console.log(math.add(0.1, 0.2, 0.5))
        console.log('运行至，关闭界面1111');
        let para = {
          jlh: row.jlh,
          ckmc: row.ckmc,
          kwbh: row.kwbh,
          lpxx: row.lpxx,
          mxbh: this.apckdqmx.mxbh,
          pzbh: this.apckdqmx.ckdh
        };
        const loading = this.$messageLoading('请求中..');
        if (+this.apckdqmx.wapsl > +row.sl) {
          para.cksl = row.sl;
          allocateRetrieveCells2({ data: [para] })
            .then(() => {
              this.apckdqmx.yapsl = +this.apckdqmx.yapsl + +row.sl;
              this.apckdqmx.wapsl = math.subtract(this.apckdqmx.wapsl, row.sl);
              //删除kcxx里的当前记录
              this.kcxxData.splice(this.kcxxData.indexOf(row), 1);
              loading.close();
            })
            .catch((e) => {
              this.$message.error(e.message);
              loading.close();
            });
        } else {
          //安排下一条明细
          para.cksl = this.apckdqmx.wapsl;
          allocateRetrieveCells2({ data: [para] })
            .then(() => {
              this.apckdqmx.yapsl = +this.apckdqmx.yapsl + +this.apckdqmx.wapsl;
              this.apckdqmx.wapsl = '0';
              this.indexGen++;
              this.manualChoose2();
              loading.close();
            })
            .catch((e) => {
              this.$message.error(e.message);
              loading.close();
            });
        }
      },
      handleClose2() {
        this.apckdqmx = undefined;
        this.indexGen = 0;
        this.reloadCkd();
      },
      //是否还有明细需要安排
      hasMore() {
        if (this.indexGen === this.$refs.ckdmx.getTabledata().length - 1) {
          return false;
        } else {
          return true;
        }
      },
      tableCellDbEdit(row) {
        // console.log(math.add(0.1, 0.2, 0.5))
        let para = {
          jlh: row.jlh,
          ckmc: row.ckmc,
          kwbh: row.kwbh,
          lpxx: row.lpxx,
          mxbh: this.apckdqmx.mxbh,
          pzbh: this.apckdqmx.ckdh
        };
        const loading = this.$messageLoading('请求中..');
        if (+this.apckdqmx.wapsl > +row.sl) {
          para.cksl = row.sl + '';
          allocateRetrieveCells({ data: [para] })
            .then(() => {
              this.apckdqmx.yapsl = +this.apckdqmx.yapsl + +row.sl;
              this.apckdqmx.wapsl = math.subtract(this.apckdqmx.wapsl, row.sl);
              //删除kcxx里的当前记录
              this.kcxxData.splice(this.kcxxData.indexOf(row), 1);
              loading.close();
            })
            .catch((e) => {
              this.$message.error(e.message);
              loading.close();
            });
        } else {
          //安排下一条明细
          para.cksl = this.apckdqmx.wapsl + '';
          allocateRetrieveCells({ data: [para] })
            .then(() => {
              this.apckdqmx.yapsl = +this.apckdqmx.yapsl + +this.apckdqmx.wapsl;
              this.apckdqmx.wapsl = '0';
              this.indexGen++;
              this.manualChoose();
              loading.close();
            })
            .catch((e) => {
              this.$message.error(e.message);
              loading.close();
            });
        }
      },
      reloadCkd() {
        this.$refs.ckd.reload();
      }
    }
  };
</script>
<style lang="scss">
  .splitpanes {
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  }

  .splitpanes--vertical > .splitpanes__splitter {
    min-width: 3px;
    background: linear-gradient(90deg, #ccc, #111);
  }

  .splitpanes--horizontal > .splitpanes__splitter {
    min-height: 3px;
    background: linear-gradient(45deg, #ccc, #111);
    //  background-image: linear-gradient(to bottom right, red , yellow);
  }
</style>

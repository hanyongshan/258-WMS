<template>
  <div>
    <el-card shadow="never" style="margin-top: 5px">
      <div>
        <el-form ref="queryForm" :model="queryParams" :inline="true">
          <el-form-item>
            <el-select v-model="queryParams.ckmc" placeholder="仓库名称">
              <el-option v-for="item in ckmcOptions" :key="item.dm" :value="item.dm" :label="item.mc" />
            </el-select>
          </el-form-item>
          <span style="position: relative; top: 8px; right: 5px">请选择排号</span>
          <el-form-item>
            <el-select v-model="queryParams.pai" placeholder="排号">
              <el-option v-for="item in paiOptions" :key="item.dm" :value="item.dm" :label="item.mc" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" v-permission="'inventory:echarts:getlist'" @click="handleQuery">搜索</el-button>
            <el-button type="warning" icon="el-icon-circle-check" v-permission="'inventory:echarts:lock'" @click="handleLockUnlock">锁定/解锁</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div></div>
      <div id="myChart" style="margin-top: -10px; margin-left: 0px; margin-right: 5px"></div>
      <div class="ele-admin-header-tool">
        <div class="ele-admin-header-tool-item">
          <img :src="'./svg/wh.svg'" style="height: 35px; width: 35px; vertical-align: middle" />
          <span style="vertical-align: middle">空库位</span>
          <img :src="'./svg/yhktp.svg'" style="height: 35px; width: 35px; vertical-align: middle" />
          <span style="vertical-align: middle">空托盘</span>
          <img :src="'./svg/yh.svg'" style="height: 35px; width: 35px; vertical-align: middle" />
          <span style="vertical-align: middle">有货</span>
          <img :src="'./svg/lock.svg'" style="height: 35px; width: 35px; vertical-align: middle" />
          <span style="vertical-align: middle">锁定</span>
          <img :src="'./svg/warning.svg'" style="height: 30px; width: 30px; vertical-align: middle" />
          <span style="vertical-align: middle"> 托盘数量与账目不符 </span>
          <img :src="'./svg/set.svg'" style="height: 35px; width: 35px; vertical-align: middle" />
          <span style="vertical-align: middle"> 选中</span>
        </div>
      </div>
    </el-card>
    <!--点击单个库位查看详情-->
    <kwzt-detail :visible.sync="showInfo" :data="current" />
    <!--锁定解锁库位弹窗-->
    <el-dialog title="属性" :visible.sync="dialogFormVisible" @closed="handleClose" customClass="customWidtho">
      <el-form :model="form" size="mini" label-width="80px" class="ele-form-detail" ref="form">
        <el-form-item label="锁定人" prop="sdr" v-if="form.sdr != ''">
          <el-input v-model="form.sdr" v-if="form.sdr != ''"></el-input>
        </el-form-item>
        <!--存放托盘物资类别：M实物；T空盘-->
        <!-- <el-form-item label="物资类别" v-if="!multiple">
          <el-select v-model="form.wzlb" placeholder="请选择" v-if="!multiple">
            <el-option label="空库位" value="N" />
            <el-option label="实物" value="M" />
            <el-option label="空盘" value="T" />
          </el-select>
        </el-form-item>-->
        <el-form-item label="托盘个数" prop="cntPallets" v-if="!multiple">
          <el-input v-model="form.cntPallets" v-if="!multiple" maxlength="2" style="width: 120px"></el-input>
        </el-form-item>

        <el-form-item label="状态">
          <el-radio-group v-model="form.kwstatus">
            <el-radio-group v-model="form.kwstatus">
              <el-radio :label="0">正常</el-radio>
              <el-radio :label="-1">人工锁</el-radio>
              <el-radio :label="1" :disabled="true">系统锁</el-radio>
            </el-radio-group>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="锁定备注">
          <el-input style="width: 350px" :rows="4" clearable type="textarea" :maxlength="200" v-model="form.kwxl" placeholder="请输入锁定备注" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSave">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import { listCkDmMc, listKwxxZt, lockKwZt, listKwxxKc } from '@/api/inventory/echarts';
  import KwztDetail from './components/kwzt-detail.vue';
  export default {
    name: 'HelloASRS',
    components: {
      KwztDetail
    },
    data() {
      return {
        msg: 'Welcome to my App',
        dialogFormVisible: false,
        xData: [],
        yData: [],
        data: [],
        multiple: false,
        form: {
          sdr: undefined,
          wzlb: undefined,
          cntPallets: undefined,
          kwstatus: undefined,
          kwxl: undefined
        },
        queryParams: {
          qysx: undefined,
          ckmc: undefined,
          pai: undefined
        },
        ckmcOptions: [],
        paiOptions: [],
        qysxOptions: [],
        showInfo: false,
        current: {
          kwbh: '',
          cntPallets: undefined,
          kwxl: undefined,
          kcxx: []
        }
      };
    },
    mounted() {},
    async created() {
      window.openDetail = this.click;
      this.handleQuery();
      await this.loadCKOptions();
      await this.loadPaiOptions();
    },
    methods: {
      resetChart() {
        // let myChart = this.$echarts.init(document.getElementById('myChart'))
        let myChart = this.$echarts.getInstanceByDom(document.getElementById('myChart'));
        if (myChart) {
          myChart.clear();
        }
      },
      init() {
        // let myChart = this.$echarts.init(document.getElementById('myChart'))
        let myChart = this.$echarts.getInstanceByDom(document.getElementById('myChart'));
        if (myChart == undefined) {
          myChart = this.$echarts.init(document.getElementById('myChart'));
        }
        let that = this;
        const options = [
          {
            grid: {
              left: 0,
              right: 0,
              top: 0,
              bottom: 0
            },
            xAxis: {
              offset: -1,
              show: true,
              name: '排号',
              type: 'category',
              data: this.xData,
              splitLine: {
                show: true
              }
            },
            yAxis: {
              show: true,
              name: '层号',
              type: 'category',
              data: this.yData,
              axisLine: {
                show: true
              },
              axisTick: {
                show: true,
                interval: 100
              },
              splitLine: {
                show: true
              },
              splitArea: {
                show: true,
                areaStyle: {
                  color: '#ffffff'
                }
              }
            },
            tooltip: {
              trigger: 'item',
              position: 'bottom',
              showContent: true,
              enterable: true, //鼠标是否可进入提示框浮层中属性默认为 false，如果不设置为true的话，无法操作提示框里的 button
              formatter: function (param) {
                // let goToUrl = '#/pms/test?form.cpbh="ddd"'
                // return `<span>${param.data[2]}</span>
                //           <br>
                //           <span>列${param.data[0]}</span>
                //           <br>
                //           <span>层${param.data[1]}</span>
                //           <br>
                //         <a onclick="openDetail()">查看详情</a>`
                //  param.data[2] + ': ' + param.data[0] +': '+ param.data[1]
                return (
                  param.data[2] +
                  '<div style="pointer-events: all;line-height: 24px; border-radius: 2px; background: #fff; color: #736AF2;padding: 0 6px; margin-top: 5px; text-align: center;" onclick="openDetail(\'' +
                  param.data[2] +
                  '\')">查看详情</div>'
                );
              }
            },
            series: [
              {
                name: '库位状态概览',
                type: 'scatter',
                data: this.data,
                symbol: function (params) {
                  switch (params[4]) {
                    case 1:
                      return 'image://./svg/yh.svg';
                    case 2:
                      return 'image://./svg/yhktp.svg';
                    case 3:
                      return 'image://./svg/wh.svg';
                    case 4:
                      return 'image://./svg/yhs.svg';
                    case 5:
                      return 'image://./svg/yhktps.svg';
                    case 6:
                      return 'image://./svg/whs.svg';
                    case 7:
                      return 'image://./svg/yhx.svg';
                    case 8:
                      return 'image://./svg/yhktpx.svg';
                    case 9:
                      return 'image://./svg/whx.svg';
                    case 10:
                      return 'image://./svg/yhsx.svg';
                    case 11:
                      return 'image:///svg/yhktpsx.svg';
                    case 12:
                      return 'image://./svg/whsx.svg';
                    default:
                      return 'image://' + './svg/set.svg';
                  }
                },
                symbolKeepAspect: true,
                universalTransition: true,
                symbolSize: [40, 45],
                itemStyle: {
                  shadowColor: 'black'
                }
              }
            ]
          }
        ];
        let optionIndex = 0;
        myChart.setOption(options[optionIndex]);
        myChart.off('click');
        myChart.on('click', function (param) {
          //1:x 2:y 3:kwbh 4:库位类型：有货锁定 无货锁定 空托盘 空库位 有空托盘锁定 5:参数4的备份
          let temp = myChart.getOption();
          let tempdata = temp.series[0].data;
          tempdata = tempdata.forEach((v) => {
            if (v[0] == param.data[0] && v[1] == param.data[1] && v[7] > 0) {
              that.$message.error('系统锁定的库位不能被选中');
              return;
            }
            if (v[0] == param.data[0] && v[1] == param.data[1] && v[4] != 100 && v[7] <= 0) {
              //系统自动锁定的库位不能被选中
              v[4] = 100;
            } else if (v[0] == param.data[0] && v[1] == param.data[1] && v[4] == 100) {
              v[4] = v[3];
            }
            temp.series[0].data = tempdata;
          });
          myChart.setOption(temp);
        });
        window.addEventListener('resize', function () {
          myChart.resize();
        });
      },
      loadCKOptions() {
        listCkDmMc({
          table: 'ckxx'
        })
          .then((res) => {
            this.ckmcOptions = res.data;
            this.queryParams.ckmc = this.ckmcOptions[0].dm;
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },
      loadPaiOptions() {
        listCkDmMc({
          table: 'kwjbxx',
          sbm: 'pai'
        })
          .then((res) => {
            this.paiOptions = res.data;
            this.queryParams.pai = this.paiOptions[0].dm;
            this.handleQuery();
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },
      handleQuery() {
        listKwxxZt({
          ckmc: this.queryParams.ckmc,
          qysx: this.queryParams.qysx,
          pai: this.queryParams.pai
        })
          .then((res) => {
            this.xData = res.x;
            this.yData = res.y;
            this.data = res.content;
            this.loading = false;
            this.resetChart();
            this.init();
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },
      handleLockUnlock() {
        let myChart = this.$echarts.getInstanceByDom(document.getElementById('myChart'));
        let temp = myChart.getOption();
        let para = [];
        let hasUnlock = false;
        temp.series[0].data.forEach((v) => {
          if (v[4] == 100) {
            para.push(v);
          }
          if (v[7] == 0) {
            //第8位存的是是否锁定
            hasUnlock = true;
          }
        });
        if (para.length == 1) {
          this.form.sdr = para[0][5];
          this.form.kwxl = para[0][6];
          this.form.cntPallets = para[0][9];
          this.form.kwstatus = para[0][10];
          this.form.wzlb = para[0][11];
        } else {
          this.multiple = true;
          this.form.sdr = '';
          this.form.kwxl = '人工锁定多个库位';
          this.form.cntPallets = undefined;
          if (hasUnlock) {
            this.form.kwstatus = 0;
          } else {
            this.form.kwstatus = -1; //系统自动锁定的库位不能被选中
          }
          this.form.wzlb = undefined;
        }

        this.dialogFormVisible = true;
      },
      click(data) {
        this.showInfo = true;
        listKwxxKc({ kwbh: data, ckmc: this.queryParams.ckmc })
          .then((res) => {
            if (res.kcxx == null) {
              this.current = res;
              this.current.kcxx = [];
              return;
            }
            let list = Array.from(res.kcxx);
            let newList = [];
            list.forEach((item) => {
              let newRow = {};
              let list2 = Array.from(item);
              list2.forEach((item1, i) => {
                if (i == 0) {
                  newRow.cpbh = item1;
                } else if (i == 1) {
                  newRow.cpmc = item1;
                } else if (i == 2) {
                  newRow.cpgg1 = item1;
                } else if (i == 3) {
                  newRow.sl = item1;
                } else if (i == 4) {
                  newRow.tpbh = item1;
                } else if (i == 5) {
                  newRow.lpxx = item1;
                } else if (i == 6) {
                  newRow.kcbz = item1;
                } else if (i == 7) {
                  newRow.rksj = item1;
                }
              });
              newList.push(newRow);
            });
            this.current = res;
            this.current.kcxx = newList;
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },

      handleClose() {
        this.form = {
          sdr: undefined,
          wzlb: undefined,
          cntPallets: undefined,
          kwstatus: undefined,
          kwxl: undefined
        };
        if (this.$refs['form']) {
          this.$refs['form'].resetFields();
        }
      },
      handleSave() {
        let myChart = this.$echarts.getInstanceByDom(document.getElementById('myChart'));
        let temp = myChart.getOption();
        let para = [];
        let pai = '';
        let ckmc = '';
        temp.series[0].data.forEach((v) => {
          if (v[4] == 100) {
            para.push(v[2]);
          }
          pai = v[12];
          ckmc = v[13];
        });
        if (this.multiple) {
          this.form.cntPallets = -1;
        }
        if (para.length == 0) {
          para.push('all');
        }
        let reqPara = {
          kwbhs: para,
          pai: pai,
          ckmc: ckmc,
          sfsd: this.form.kwstatus,
          sdr: this.$store.state.user.info.username,
          sdbz: this.form.kwxl,
          tpgs: this.form.cntPallets
        };
        lockKwZt(reqPara)
          .then((res) => {
            this.$message.success(res);
            this.handleQuery();
            this.handleClose();
            this.dialogFormVisible = false;
            this.multiple = false;
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      }
    }
  };
</script>
<style>
  h2 {
    text-align: center;
    padding: 30px;
    font-size: 18px;
  }
  #myChart {
    width: 100%;
    height: 750px;
    border: 1px solid #00005f;
    margin: 0 auto;
    /* background-Color: #100C2A; */
  }
  .customWidtho {
    width: 28%;
  }
</style>

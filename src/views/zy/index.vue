<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="8">
        <div class="grid-content bg-purple">
          <el-card style="width: 100%; height: 278px; margin-right: 1%">
            <div slot="header">
              <span class="important-font">快速入口</span>
            </div>
            <el-button style="margin-left: 20px" type="primary" @click="tzzdzp">自动组盘</el-button>
            <el-button style="margin-left: 90px" type="primary" @click="tzsdrk">手动组盘</el-button>
            <el-button style="margin-left: 100px" type="primary" @click="tzck">出库作业</el-button>
            <el-button style="margin-left: 20px" type="primary" @click="tzktpck">空托出库</el-button>
            <el-button style="margin-top: 80px; margin-left: 90px" type="primary" @click="tzkc">库位状态</el-button>
            <el-button style="margin-left: 100px" type="primary" @click="tzyhgl">用户管理</el-button>
          </el-card>
          <!-- 首页表格 -->
          <el-card shadow="hover" class="tableInfo">
            <div slot="header">
              <span class="important-font">库存信息</span>
            </div>
            <div>
              <ele-pro-table
                ref="table"
                row-key="cpbh"
                :columns="tableData"
                :datasource="datasource"
                default-expand-all
                :need-page="false"
                :toolbar="false"
                @done="onDone"
                :parse-data="parseData"
              ></ele-pro-table>
            </div>
          </el-card>
        </div>
      </el-col>

      <el-col :span="16">
        <!-- 六个订单信息 -->
        <div class="num">
          <el-card shadow="hover" v-for="item in countData" :key="item.index" :body-style="{ display: 'flex', padding: 0 }" class="OrderCard">
            <i class="icon" :class="'el-icon-' + item.icon" :style="{ background: item.color }"></i>
            <div>
              <p class="secondary-font" Align="center" style="font-size: 30px; margin-top: 10px; margin-right: 40px">{{ item.name }}</p>
              <p class="important-font" Align="center" style="font-size: 30px; margin-top: 10px; margin-right: 40px">{{ item.value }}</p>
            </div>
          </el-card>
        </div>
        <!-- 折线图 -->
        <el-card>
          <div class="chartLine_wrap">
            <div style="height: 280px" id="myChart"></div>
          </div>
        </el-card>

        <el-card>
          <div class="echart" style="height: 218px">
            <div :style="myChartStyle" id="mychartBin"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
  import * as echarts from 'echarts';
  import { listSqlData } from '@/api/common/simpleData';
  import { infoAllBufferApi, SelectData, SelectinitData } from '@/api/zy/zy';
  import { data } from 'ele-admin/lib/ele-pro-table';
  export default {
    name: 'Index',
    data() {
      return {
        value: '',
        tableData: [
          {
            columnKey: 'index',
            type: 'index',
            width: 45,
            align: 'center',
            showOverflowTooltip: true,
            fixed: 'left'
          },
          {
            prop: 'cpbh',
            label: '物料编号',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'sl',
            label: '数量',
            showOverflowTooltip: true
          }
        ],

        countData: [
          {
            name: '库存总数',
            value: 1200,
            icon: 'litikunor',
            color: 'Purple'
          },
          {
            name: '入库完成指令',
            value: 1200,
            icon: 'navicon-rkyw',
            color: '#ffb980'
          },
          {
            name: '出库完成指令',
            value: 1200,
            icon: 'chukuoff',
            color: '#5ab1ef'
          },
          {
            name: '待完成指令',
            value: 1200,
            icon: 'weiwancheng',
            color: 'Purple'
          },
          {
            name: '待完成出库单',
            value: 1200,
            icon: 'weiwancheng',
            color: '#ffb980'
          },
          {
            name: '待完成入库单',
            value: 1200,
            icon: 'weiwancheng',
            color: '#5ab1ef'
          }
        ],

        wcsj: ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06', '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12'],
        rksl: ['100', '210', '360', '440', '300', '1000', '2000', '800', '390', '700', '2208', '330'],
        cksl: ['400', '320', '250', '130', '200', '900', '200', '400', '690', '800', '208', '130'],

        pieData: [
          {
            value: '100',
            name: '空库位'
          },
          {
            value: '200',
            name: '空盘数'
          },
          {
            value: '300',
            name: '实盘数'
          }
        ],
        myChartStyle: { float: 'righy', width: '100%', height: '260px' } //图表样式
      };
    },
    mounted() {
      this.searchData();
      this.materielinfoAllBuffer();
      this.initDate(); //数据初始化
      this.initEcharts();
    },
    // watch: {
    //   pieData: {
    //       handler: function() {
    //         this.initEcharts(); //折线图
    //       },

    //     }
    //   },
    methods: {
      datasource() {
        let sql = 'select TOP 10 SUM(sl) as sl, cpbh from cpkcxx group by cpbh ORDER BY sl DESC';
        return listSqlData({ sql });
      },

      tzzdzp() {
        this.$router.push('../cprk/zdzprk/index');
      },
      tzsdrk() {
        this.$router.push('../cprk/cprk/index');
      },
      tzck() {
        this.$router.push('../cpck/cpck/index');
      },
      tzkc() {
        this.$router.push('../bbgl/echarts/index');
      },
      tzyhgl() {
        this.$router.push('../system/user');
      },
      tzktpck() {
        this.$router.push('../ktpcrk/palletout/index');
      },

      materielinfoAllBuffer() {
        infoAllBufferApi(data)
          .then((res) => {
            var sl = res.data; //展示数据在卡片
            sl.forEach((item, index) => {
              this.countData[index].value = item.zsl;
            });
          })
          .catch((err) => {
            console.log('err:', err);
          });
      },

      /* 数据转为树形结构 */
      parseData(data) {
        return this.$util.toTreeData({
          data: data,
          idField: 'cpbh'
          // parentIdField: 'gsdl'
        });
      },
      /* 表格渲染完成回调 */
      onDone({ data }) {
        // if (!this.menuList.length)
        // {
        //   this.menuList = data;
        // }
        this.menuList = data;
      },

      //折线图
      searchData() {
        SelectData(data)
          .then((res) => {
            let crdata = res.data;
            let wcsj = [];
            let rksl = [];
            let cksl = [];
            crdata.forEach((item) => {
              wcsj.push(item.wcsj);
              rksl.push(item.rksl);
              cksl.push(item.cksl);
            });
            this.wcsj = wcsj;
            this.rksl = rksl;
            this.cksl = cksl;
            this.drawLine(); //折线图
          })
          .catch((err) => {
            console.log('err:', err);
          });
        //this.drawLine() //折线图
      },

      drawLine() {
        // 基于准备好的dom，初始化echarts实例
        let myChart = this.$echarts.init(document.getElementById('myChart'));
        // 绘制图表
        myChart.setOption({
          title: {
            text: '出入库统计（月）',
            top: '30',
            left: '32',
            textStyle: {
              fontSize: 16, //字体大小
              color: '#333', //字体颜色
              fontWeight: '500'
            }
          },
          tooltip: {
            //触发类型：坐标轴触发
            trigger: 'axis', //触发类型  'item'图形触发：散点图，饼图等无类目轴的图表中使用； 'axis'坐标轴触发；'none'：什么都不触发。
            axisPointer: {
              type: 'line', //默认为line，line直线，cross十字准星，shadow阴影
              lineStyle: {
                type: 'dashed',
                color: '#808BA9'
              }
            },
            backgroundColor: '#fff', //也可以通过设置rgba调节背景颜色与透明度
            color: '#333',
            borderWidth: '1',
            borderColor: '#D9E1F8',
            textStyle: {
              color: '#333',
              fontSize: '12',
              lineHeight: '17'
            }
            // formatter: function(arg) {
            //   // 自定义提示
            //   return (
            //     arg[0].name +
            //     "<br>" +
            //     '<span style="margin:0 5px 2px 0;display:inline-block;width:6px;height:6px;border-radius:5px;background-color:' +
            //     arg[0].color +
            //     ';"></span>' +
            //     arg[0].seriesName +
            //     '<span style="margin-left:10px;">' +
            //     arg[0].data +
            //     "</span>" +
            //     "<br>" +
            //     '<span style="margin:0 5px 2px 0;display:inline-block;width:6px;height:6px;border-radius:5px;background-color:' +
            //     arg[1].color +
            //     ';"></span>' +
            //     arg[1].seriesName +
            //     '<span style="margin-left:10px;">' +
            //     arg[1].data +
            //     "</span>" +
            //     "<br>" +
            //     '<span style="margin:0 5px 2px 0;display:inline-block;width:6px;height:6px;border-radius:5px;background-color:' +
            //     arg[2].color +
            //     ';"></span>' +
            //     arg[2].seriesName +
            //     '<span style="margin-left:10px;">' +
            //     arg[2].data +
            //     "</span>"
            //   );
            // },
          },
          legend: {
            icon: 'circle',
            itemHeight: 300, //修改icon图形大小
            textStyle: {
              fontSize: 14,
              color: '#333'
            },
            x: 'left', //可设定图例在左、右、居中
            y: 'top', //可设定图例在上、下、居中
            padding: [81, 0, 0, 32] //可设定图例[距上方距离，距右方距离，距下方距离，距左方距离]
          },
          grid: {
            top: '140',
            left: '17',
            right: '17',
            bottom: '30',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            data: this.wcsj,
            //使坐标轴刻度与标签对齐
            axisTick: {
              alignWithLabel: true
            },
            axisLine: {
              // 改变x轴颜色
              lineStyle: {
                // color: "#D9E1F8",
                color: '#666',
                width: '1'
              }
            },
            axisLabel: {
              // 改变x轴字体颜色和大小
              formatter(val) {
                return '{a|' + `${val}` + '}';
              },
              rich: {
                a: {
                  height: 70, // 设置字体行高
                  color: '#666',
                  fontSize: 14
                }
              }
            }
          },
          yAxis: {
            type: 'value',
            axisLine: {
              show: false //y轴线消失
            },
            axisTick: {
              show: false //y轴坐标点消失
            },
            boundaryGap: [0, 0], //有负数设置这个
            splitLine: {
              show: true,
              lineStyle: {
                type: 'dashed',
                color: '#D9E1F8'
              }
            },
            axisLabel: {
              textStyle: {
                fontSize: 14,
                color: '#92A5E3'
              }
            }
          },
          series: [
            {
              name: '出库',
              type: 'line', //bar:柱状 line:折线图
              data: this.cksl,
              color: '#00C5AB',
              // symbol: "circle", //折线点设置为实心点
              symbolSize: 8 //折线点的大小
            },
            {
              name: '入库',
              type: 'line',
              data: this.rksl,
              color: '#3F53FF',
              symbolSize: 8 //折线点的大小
            }
          ]
        });
      },

      initDate() {
        SelectinitData(data)
          .then((res) => {
            var KwData = res.data;
            KwData.forEach((item, index) => {
              this.pieData[index].value = item.sl;
            });
            this.initEcharts();
          })
          .catch((err) => {
            console.log('err:', err);
          });
      },
      initEcharts() {
        // 饼图
        const option = {
          legend: {
            // 图例
            data: this.pieData,
            right: '10%',
            top: '10%',
            orient: 'vertical'
          },
          title: {
            // 设置饼图标题，位置设为顶部居中
            text: '库位状态',
            top: '0%',
            left: 'center'
          },
          series: [
            {
              type: 'pie',
              label: {
                show: true,
                formatter: '{b} : {c} ({d}%)' // b代表名称，c代表对应值，d代表百分比
              },
              radius: '50%', //饼图半径
              data: this.pieData
            }
          ]
        };
        // console.log(this.seriesData);
        // const optionFree = {
        //   xAxis: {},
        //   yAxis: {},
        //   series: [
        //     {
        //       data: this.seriesData,
        //       type: "line",
        //       smooth: true
        //     }
        //   ]
        // };
        this.mychartBin = echarts.init(document.getElementById('mychartBin'));
        this.mychartBin.setOption(option);
        //随着屏幕大小调节图表
        window.addEventListener('resize', () => {
          this.mychartBin.resize();
        });
      }
    }
  };
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="less" scoped>
  .el-card__body {
    padding: 10px;
  }
  .userCard {
    height: 180px;
    display: flex;
    border-bottom: 2px solid #dcdfe6;
    border-radius: 2px;
  }
  .userInfo {
    width: auto;
    padding: 6% 0 0 6%;
  }
  .important-font {
    font-weight: 900;
    font-size: 25px;
  }
  .secondary-font {
    color: #909399;
  }
  .login-info {
    height: 40px;
    text-align: left;
    color: #909399;
  }
  .tableInfo {
    margin: 20px 0 0 0;
  }
  .OrderCard {
    margin: 0 0 30px 30px;
    border: #dcdfe6 1px solid;
    border-radius: 10px;
    i {
      width: 30%;
      line-height: 120px;
      font-size: 30px;
      color: #fff;
    }
    div {
      width: 300px;
    }
  }
  .el-card {
    border: none;
  }
  .num {
    display: flex;
    flex-wrap: wrap;
  }
  .graph {
    margin: 15px 0 0 0;
  }
  .el-calendar {
    height: 265px;
  }
</style>

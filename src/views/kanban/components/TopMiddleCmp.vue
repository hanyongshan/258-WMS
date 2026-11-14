<template>
  <div class="top-middle-cmp">
    <div class="chart-name">
      日出入托盘数
      <dv-decoration-3 style="width: 200px; height: 20px" />
    </div>
    <dv-charts style="width: 1050px; height: 510px; margin-left: -100px; bottom: 30px" :option="option" />
  </div>
</template>

<script>
  import { listSqlData } from '@/api/common/simpleData';
  export default {
    name: 'TopMiddleCmp',
    data() {
      return {
        option: {}
      };
    },
    mounted() {
      this.getData();
      // this.setData();
    },
    methods: {
      getData() {
        let sql = 'select count(distinct zlbh) count,rq  from v_report_crkzyzl where rq >= CONVERT(VARCHAR(10),GETDATE()-90,120) group by rq order by rq';
        listSqlData({ sql })
          .then((res) => {
            let rq = [];
            let sl = [];
            res.map((item) => {
              rq.push(item.rq);
              sl.push(+item.count);
            });
            this.option = {
              legend: {
                data: ['日托盘数'],
                textStyle: {
                  fill: '#fff'
                }
              },
              xAxis: {
                data: rq,
                boundaryGap: false,
                axisLine: {
                  style: {
                    stroke: '#999'
                  }
                },
                axisLabel: {
                  style: {
                    fill: '#999'
                  }
                },
                axisTick: {
                  show: false
                }
              },
              yAxis: {
                data: 'value',
                splitLine: {
                  show: false
                },
                axisLine: {
                  style: {
                    stroke: '#999'
                  }
                },
                axisLabel: {
                  style: {
                    fill: '#999'
                  },
                  formatter({ value }) {
                    return value.toFixed(2);
                  }
                },
                axisTick: {
                  show: false
                },
                min: 0,
                max: 500,
                interval: 25
              },
              series: [
                {
                  data: sl,
                  type: 'line',
                  name: '日托盘数',
                  smooth: true,
                  lineArea: {
                    show: true,
                    gradient: ['rgba(55, 162, 218, 0.6)', 'rgba(55, 162, 218, 0)']
                  },
                  linePoint: {
                    radius: 4,
                    style: {
                      fill: '#00db95'
                    }
                  }
                }
              ]
            };
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      }
    }
  };
</script>

<style lang="less">
  .top-middle-cmp {
    position: relative;
    padding: 0 50px;
    box-sizing: border-box;

    .chart-name {
      position: absolute;
      right: 70px;
      text-align: right;
      font-size: 14px;
      top: -20px;
    }
  }
</style>

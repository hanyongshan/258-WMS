<template>
  <div>
    <div>
      <ele-pro-table ref="table" :columns="columns" :datasource="datasource" :need-page="false" highlight-current-row :toolkit="null" :toolbar="false" size="mini"></ele-pro-table>
    </div>
    <div id="myChart" style="height: 600px; width: 100%; margin-bottom: 0px"></div>
  </div>
</template>

<script>
  import * as echarts from 'echarts';
  import $ from 'jquery';
  import ss from './pl.svg';
  export default {
    data() {
      return {
        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 30,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            prop: 'mc',
            label: '设备名称',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'status',
            label: '状态',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'fork',
            label: '货叉位置',
            showOverflowTooltip: true,
            minWidth: 80
          },
          {
            prop: 'error',
            label: '报警信息',
            showOverflowTooltip: true,
            minWidth: 80
          }
        ],
        datasource: [
          { dm: 'hdh', mc: '巷道号' },
          { dm: 'pai', mc: '排号' },
          { dm: 'lie', mc: '列号' },
          { dm: 'ceng', mc: '层号' }
        ],
        timer: undefined
      };
    },
    created() {
      window.openDetail = this.click;
      // this.$nextTick(() => {
      //   this.init()
      // })
    },
    mounted() {
      this.changeTiming();
    },
    destroyed() {
      clearInterval(this.timer);
    },
    methods: {
      changeTiming() {
        this.timer = setInterval(() => {
          setTimeout(() => {
            this.init();
          }, 0);
        }, 500);
      },
      async getDeviceInfo() {
        //获取接口
      },
      async init() {
        var devices = new Map()
          .set('1001', { availAhead: false, availBack: false, moving: true, online: true, message: '我是1001' })
          .set('1002', { availAhead: true, availBack: false, moving: true, online: false, message: '我是1002' })
          .set('1003', { availAhead: true, availBack: false, moving: true, online: false, message: '我是1003' })
          .set('1004', { availAhead: false, availBack: false, moving: false, online: true, message: '我是1004' })
          .set('1005', { availAhead: true, availBack: false, moving: true, online: false, message: '我是1005' })
          .set('1006', { availAhead: true, availBack: false, moving: true, online: true, message: '我是1006' });
        let myChart = echarts.getInstanceByDom(document.getElementById('myChart'));
        if (myChart == undefined) {
          myChart = echarts.init(document.getElementById('myChart'));
        }
        let option;
        $.get(ss, function (svg) {
          // console.log(svg, 'svg')
          echarts.registerMap('ASRS-STATUS', { svg: svg });
          const takenSeatNames = ['1001', '1002', '1003', '1004', '1005', '1006'];
          option = {
            tooltip: {},
            geo: {
              map: 'ASRS-STATUS',
              roam: true,
              // selectedMode: 'multiple',
              layoutCenter: ['50%', '50%'],
              layoutSize: '100%',
              tooltip: {
                show: true
              },
              itemStyle: {
                color: '#fff',
                borderWidth: 1
              },
              emphasis: {
                itemStyle: {
                  color: undefined,
                  // borderColor: 'green',
                  borderWidth: 2
                },
                label: {
                  show: false
                }
              },
              select: {
                disabled: true,
                itemStyle: {
                  // color: 'green'
                },
                label: {
                  show: false,
                  textBorderColor: '#fff',
                  textBorderWidth: 2
                }
              },
              regions: makeTakenRegions(takenSeatNames)
            },
            series: [
              {
                name: 'Route111',
                type: 'lines',
                coordinateSystem: 'geo',
                geoIndex: 0,
                emphasis: {
                  label: {
                    show: false
                  }
                },
                polyline: true,
                lineStyle: {
                  color: '#c46e54',
                  width: 5,
                  opacity: 0, //图片轨迹
                  type: 'solid'
                },
                effect: {
                  show: true,
                  period: 100,
                  color: '#a10000',
                  // constantSpeed: 80,
                  trailLength: 0,
                  symbolSize: [40, 72],
                  loop: true,
                  symbol:
                    'path://M87.1667 3.8333L80.5.5h-60l-6.6667 3.3333L.5 70.5v130l10 10h80l10 -10v-130zM15.5 190.5l15 -20h40l15 20zm75 -65l-15 5v35l15 15zm-80 0l15 5v35l-15 15zm65 0l15 -5v-40l-15 20zm-50 0l-15 -5v-40l15 20zm 65,-55 -15,25 c -15,-5 -35,-5 -50,0 l -15,-25 c 25,-15 55,-15 80,0 z'
                },
                data: [
                  {
                    coords: [
                      [390, 200],
                      [890.1, 200]
                    ]
                  }
                ]
              }
            ]
          };
          function makeTakenRegions(takenSeatNames) {
            var regions = [];
            for (var i = 0; i < takenSeatNames.length; i++) {
              let aa =
                takenSeatNames[i] +
                '<div style="pointer-events: all;line-height: 24px; border-radius: 2px; background: #fff; color: #736AF2;padding: 0 6px; margin-top: 5px; text-align: center;">' +
                devices.get(takenSeatNames[i]).message +
                '</div>';
              regions.push({
                name: takenSeatNames[i] + '_A',
                silent: true,
                itemStyle: {
                  borderWidth: devices.get(takenSeatNames[i]).availAhead ? 1 : 0,
                  color: 'yellow',
                  borderColor: 'blue',
                  opacity: devices.get(takenSeatNames[i]).availAhead ? 1 : 0 //图形透明度。支持从 0 到 1 的数字，为 0 时不绘制该图形。
                },
                tooltip: {
                  show: false
                },
                emphasis: {
                  itemStyle: {
                    borderColor: '#aaa',
                    borderWidth: devices.get(takenSeatNames[i]).availAhead ? 1 : 0 //托盘以及箭头鼠标移到该区域时 不显示框框
                  }
                }
              });
              regions.push({
                name: takenSeatNames[i] + '_B',
                silent: true,
                itemStyle: {
                  borderWidth: devices.get(takenSeatNames[i]).availBack ? 1 : 0,
                  color: '#fff',
                  borderColor: 'blue',
                  opacity: devices.get(takenSeatNames[i]).availBack ? 1 : 0 //图形透明度。支持从 0 到 1 的数字，为 0 时不绘制该图形。
                },
                tooltip: {
                  show: false
                },
                emphasis: {
                  itemStyle: {
                    borderColor: '#aaa',
                    borderWidth: devices.get(takenSeatNames[i]).availBack ? 1 : 0 //托盘以及箭头鼠标移到该区域时 不显示框框
                  }
                }
              });
              regions.push({
                name: takenSeatNames[i] + '_MOVE',
                silent: true,
                itemStyle: {
                  borderWidth: devices.get(takenSeatNames[i]).moving ? 1 : 0,
                  color: '#fff',
                  borderColor: 'blue',
                  opacity: devices.get(takenSeatNames[i]).moving ? 1 : 0 //图形透明度。支持从 0 到 1 的数字，为 0 时不绘制该图形。
                },
                tooltip: {
                  show: false
                },
                emphasis: {
                  itemStyle: {
                    borderColor: '#aaa',
                    borderWidth: devices.get(takenSeatNames[i]).moving ? 1 : 0 //托盘以及箭头鼠标移到该区域时 不显示框框
                  }
                }
              });
              regions.push({
                name: takenSeatNames[i],
                silent: true,
                itemStyle: {
                  // color: '#bf0e08',
                  // borderCap: 'square',
                  borderWidth: 4,
                  color: '#fff',
                  borderColor: devices.get(takenSeatNames[i]).online ? 'green' : 'orange'
                },
                tooltip: {
                  show: true,
                  formatter: function () {
                    return aa;
                  }
                },
                emphasis: {
                  itemStyle: {
                    borderColor: '#aaa',
                    borderWidth: 2 //托盘以及箭头鼠标移到该区域时 0不显示框框
                  }
                },
                select: {
                  itemStyle: {
                    color: '#bf0e08'
                  }
                }
              });
            }
            return regions;
          }
          myChart.setOption(option);
        });
        // option && myChart.setOption(option);
      }
    }
  };
</script>

<style scoped></style>

<template>
  <div id="index" ref="appRef">
    <div class="bg">
      <dv-loading v-if="loading">Loading...</dv-loading>
      <div v-else class="host-body">
        <div class="d-flex jc-center">
          <dv-decoration-10 class="dv-dec-10" />
          <div class="d-flex jc-center">
            <dv-decoration-8 class="dv-dec-8" :color="decorationColor" />
            <div class="title">
              <div class="title-text" @click="fullScreen">穗柯智能</div>

              <dv-decoration-6 class="dv-dec-6" :reverse="true" :color="['#50e3c2', '#67a1e5']" />
            </div>
            <dv-decoration-8 class="dv-dec-8" :reverse="true" :color="decorationColor" />
          </div>
          <dv-decoration-10 class="dv-dec-10-s" />
        </div>

        <!-- 第二行 -->
        <div class="d-flex jc-between px-2">
          <div class="d-flex aside-width">
            <div class="react-left ml-4 react-l-s">
              <span class="react-left"></span>
              <span class="text"></span>
            </div>
            <div class="react-left ml-3">
              <span class="text"></span>
            </div>
          </div>
          <div class="d-flex aside-width">
            <div class="react-right mr-3 react-l-s">
              <span class="text"></span>
            </div>
            <div class="react-right mr-4 react-l-s">
              <span class="react-after"></span>
              <span class="text">{{ dateYear }} {{ dateWeek }} {{ dateDay }}</span>
            </div>
          </div>
        </div>

        <div class="body-box">
          <!-- 第三行数据 -->
          <div class="content-box">
            <div>
              <dv-border-box-12>
                <centerLeft1 />
              </dv-border-box-12>
            </div>

            <!-- 中间 -->
            <div>
              <center />
            </div>
            <!-- 中间 -->
            <div>
              <dv-border-box-13>
                <centerRight1 />
              </dv-border-box-13>
            </div>
          </div>

          <!-- 第四行数据 -->
          <div class="bototm-box">
            <dv-border-box-13>
              <bottomLeft />
            </dv-border-box-13>
            <dv-border-box-12>
              <bottomRight />
            </dv-border-box-12>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import drawMixin from '@/utils/drawMixin';
  import { formatTime } from '@/utils/index.js';
  import centerLeft1 from './centerLeft1';
  // import centerLeft2 from './centerLeft2'
  import centerRight1 from './centerRight1';
  // import centerRight2 from './centerRight2'
  import center from './center';
  import bottomLeft from './bottomLeft';
  import bottomRight from './bottomRight';

  import 'vue-awesome/icons/chart-bar.js';
  import 'vue-awesome/icons/chart-area.js';
  import 'vue-awesome/icons/chart-pie.js';
  import 'vue-awesome/icons/chart-line.js';
  import 'vue-awesome/icons/align-left.js';

  import screenfull from 'screenfull';
  export default {
    mixins: [drawMixin],
    data() {
      return {
        timing: null,
        loading: true,
        dateDay: null,
        dateYear: null,
        dateWeek: null,
        weekday: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
        decorationColor: ['#568aea', '#000000'],
        isFullscreen: false //	定义一个判断当前是否为全屏的变量
      };
    },
    components: {
      centerLeft1,
      // centerLeft2,
      centerRight1,
      // centerRight2,
      center,
      bottomLeft,
      bottomRight
    },
    mounted() {
      this.timeFn();
      this.cancelLoading();
      this.init();
    },
    beforeDestroy() {
      clearInterval(this.timing);
    },

    methods: {
      timeFn() {
        this.timing = setInterval(() => {
          this.dateDay = formatTime(new Date(), 'HH: mm: ss');
          this.dateYear = formatTime(new Date(), 'yyyy-MM-dd');
          this.dateWeek = this.weekday[new Date().getDay()];
        }, 1000);
      },
      cancelLoading() {
        setTimeout(() => {
          this.loading = false;
        }, 500);
      },
      init() {
        if (screenfull.isEnabled) {
          screenfull.on('change', this.fullChange);
        }
      },
      //切换
      fullScreen() {
        // if (!screenfull.isEnabled) {
        //   return false
        // }
        // console.log(document.fullscreenEnabled)
        let element = document.getElementById('index'); //指定全屏区域元素
        screenfull.request(element);
        // screenfull.toggle();//会报错，但是不影响使用
        //全屏
      },
      fullChange() {
        this.isFullscreen = screenfull.isFullscreen;
      }
    },
    destroy() {
      if (screenfull.isEnabled) {
        screenfull.off('change', this.fullChange);
      }
    }
  };
</script>
<style lang="less" scoped></style>
<style lang="scss" scoped>
  @import '@/assets/scss/index.scss';
  @import '@/assets/scss/style.scss';
</style>

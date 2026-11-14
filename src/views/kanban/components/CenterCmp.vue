<template>
  <div class="center-cmp">
    <div class="cc-details">
      <div>库位总数</div>
      <div class="card">9</div>
      <div class="card">9</div>
      <div class="card">9</div>
      <div class="card">9</div>
      <div class="card">9</div>
    </div>

    <div class="cc-main-container">
      <div class="ccmc-left">
        <div class="station-info">
          空置
          <span>1315</span>
        </div>
        <div class="station-info">
          满货
          <span>415</span>
        </div>
      </div>

      <dv-active-ring-chart class="ccmc-middle" :config="config" />

      <div class="ccmc-right">
        <div class="station-info"> <span>90</span>锁定 </div>
        <div class="station-info"> <span>317</span>异常 </div>
      </div>

      <LabelTag :config="labelConfig" />
    </div>
  </div>
</template>

<script>
  import LabelTag from './LabelTag';

  export default {
    name: 'CenterCmp',
    components: {
      LabelTag
    },
    data() {
      return {
        config: {
          data: [
            {
              name: '空置',
              value: 1315
            },
            {
              name: '满货',
              value: 415
            },
            {
              name: '锁定',
              value: 90
            },
            {
              name: '异常',
              value: 317
            }
          ],
          color: ['#00baff', '#3de7c9', '#fff', '#ffc530', '#469f4b'],
          lineWidth: 30,
          radius: '50%',
          activeRadius: '52%'
        },

        labelConfig: {
          data: ['空置', '满货', '锁定', '异常']
        }
      };
    }
  };
</script>

<style lang="less">
  .center-cmp {
    width: 100%;
    height: 100%;
    margin: 0px;
    padding: 0px;
    display: flex;
    flex-direction: column;

    .cc-header {
      height: 70px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 30px;
    }

    .cc-details {
      height: 120px;
      display: flex;
      justify-content: center;
      font-size: 32px;
      align-items: center;

      .card {
        background-color: rgba(4, 49, 128, 0.6);
        color: #08e5ff;
        height: 70px;
        width: 60px;
        font-size: 45px;
        font-weight: bold;
        line-height: 70px;
        text-align: center;
        margin: 10px;
      }
    }

    .cc-main-container {
      position: relative;
      flex: 1;
      display: flex;

      .ccmc-middle {
        width: 80%;
        height: 240px;

        .active-ring-name {
          font-size: 20px !important;
        }
      }

      .ccmc-left,
      .ccmc-right {
        width: 25%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        font-size: 20px;

        span {
          font-size: 30px;
          font-weight: bold;
        }

        .station-info {
          height: 80px;
          display: flex;
          align-items: center;
        }
      }

      .ccmc-left {
        align-items: flex-end;

        span {
          margin-left: 0px;
        }
      }

      .ccmc-right {
        align-items: flex-start;

        span {
          margin-right: 0px;
        }
      }
    }

    .label-tag {
      position: absolute;
      width: 500px;
      height: 30px;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
</style>

<template>
  <div id="centerRight1">
    <div class="bg-color-black">
      <div class="d-flex pt-2 pl-2">
        <span>
          <icon name="chart-line" class="text-icon"></icon>
        </span>
        <div class="d-flex">
          <span class="fs-xl text mx-2">当前出入库指令</span>
        </div>
      </div>
      <div class="d-flex jc-center body-box">
        <dv-scroll-board class="dv-scr-board" :config="config" />
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        config: {
          header: ['任务类型', '库位号', '托盘号', '生成时间'],
          data: [
            ['出库', '010101', 'T00001', '2022-04-05 11:30:00'],
            ['出库', '010101', 'T00001', '2022-04-05 11:30:00'],
            ['出库', '010101', 'T00001', '2022-04-05 11:30:00'],
            ['出库', '010101', 'T00001', '2022-04-05 11:30:00'],
            ['出库', '010101', 'T00001', '2022-04-05 11:30:00'],
            ['入库', '010102', 'T00001', '2022-04-05 11:30:00'],
            ['入库', '010102', 'T00001', '2022-04-05 11:30:00'],
            ['入库', '010102', 'T00001', '2022-04-05 11:30:00'],
            ['入库', '010102', 'T00001', '2022-04-05 11:30:00'],
            ['入库', '010102', 'T00001', '2022-04-05 11:30:00']
          ],
          rowNum: 7, //表格行数
          headerHeight: 35,
          headerBGC: '#0f1325', //表头
          oddRowBGC: '#0f1325', //奇数行
          evenRowBGC: '#171c33', //偶数行
          index: true,
          columnWidth: [60, 100, 100, 100, 200],
          align: ['center']
        }
      };
    }
  };
</script>

<style lang="scss" scoped>
  $box-height: 410px;
  $box-width: 600px;
  #centerRight1 {
    padding: 16px;
    padding-top: 20px;
    height: $box-height;
    width: $box-width;
    border-radius: 5px;
    .bg-color-black {
      height: $box-height - 30px;
      border-radius: 10px;
    }
    .text {
      color: #c3cbde;
    }
    .body-box {
      border-radius: 10px;
      overflow: hidden;
      .dv-scr-board {
        width: 560px;
        height: 340px;
      }
    }
  }
</style>

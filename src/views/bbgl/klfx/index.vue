<template>
  <div class="ele-body">
    <el-card shadow="never">
      <el-tabs v-model="activeName" @tab-click="handleClick" style="margin-top: 0px; margin-left: 5px; margin-right: -15px">
        <el-tab-pane label="库龄分析" name="second" :key="'second'">
          <kwkc-vue ref="kwkc" style="margin-top: -20px; margin-left: -10px; margin-right: -15px"></kwkc-vue>
        </el-tab-pane>
        <!-- <el-tab-pane label="库存汇总" name="first" :key="'first'">
        <kctj-vue ref="kctj" style="margin-top:-20px;margin-left: -10px;margin-right: -15px;"></kctj-vue>
      </el-tab-pane> -->
      </el-tabs>
    </el-card>
  </div>
</template>

<script>
  import kctjVue from './components/kctj.vue';
  import kwkcVue from './components/kwkc.vue';

  export default {
    name: 'DQKC',
    components: { kctjVue, kwkcVue },
    data() {
      return {
        activeName: 'second',
        isChildUpdate1: false,
        isChildUpdate2: true
      };
    },

    mounted() {},
    methods: {
      handleClick(tab) {
        if (tab.name == 'first') {
          this.isChildUpdate1 = true;
          this.isChildUpdate2 = false;
        } else if (tab.name == 'second') {
          this.isChildUpdate1 = false;
          this.isChildUpdate2 = true;
        }
      }
    }
  };
</script>

<style scoped></style>

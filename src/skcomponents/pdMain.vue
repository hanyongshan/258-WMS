<template>
  <div>
    <splitpanes
      class="default-theme"
      horizontal
      @resize="updatePaneSize"
      :style="{ height: heiht + 'px' }"
    >
      <pane :size="paneSize1">
        <div class="demo-icon-header ele-bg-white">
          <pdd-pane
            @selection-change="selectionChangePdd"
            @current-change="currentChangePdd"
            :hasAddPermission="hasAddPermission"
            :hasFinishPermission="hasFinishPermission"
            :hasDeletePermission="hasDeletePermission"
            :hasExportPermission="true"
            ref="pdd"
            :height="pddStyle"
            style="
              margin-top: -20px;
              margin-left: -15px;
              margin-right: -15px;
              margin-bottom: 0px;
            "
          >
            <template slot="ckdappend">
              <slot name="ckdappend" />
            </template>
          </pdd-pane>
        </div>
      </pane>
      <pane :size="paneSize2">
        <div class="demo-icon-header ele-bg-white">
          <el-tabs
            v-model="activeName"
            style="margin-top: 0px; margin-left: 5px; margin-right: -15px"
          >
            <el-tab-pane label="明细信息" name="first" :key="'first'">
              <pdd-mx-pane
                ref="pddmx"
                :height="pddStyle"
                style="
                  margin-top: -30px;
                  margin-left: -19px;
                  margin-right: -15px;
                "
              >
              </pdd-mx-pane>
            </el-tab-pane>
          </el-tabs>
        </div>
      </pane>
    </splitpanes>
  </div>
</template>

<script>
import { Splitpanes, Pane } from 'splitpanes';
import pddPane from '@/skcomponents/pddPane.vue';
import pddMxPane from '@/skcomponents/pddMxPane.vue';
import 'splitpanes/dist/splitpanes.css';
export default {
  name: 'split_ck_pane_page',
  components: { Splitpanes, Pane, pddPane, pddMxPane },

  props: {
    hasZlPane: {
      type: Boolean,
      default: true
    },
    hasAddPermission: Boolean,
    hasRecordPermission: Boolean,
    hasFinishPermission: Boolean,
    hasDeletePermission: Boolean
  },
  data() {
    return {
      activeName: 'first',
      isChildUpdate1: true,
      isChildUpdate2: false,
      paneSize1: 50,
      paneSize2: 50,
      heiht: 900,
      pddStyle: {
        height: 400 + 'px',
        overflowY: 'auto',
        overflowX: 'hidden',
        height1: 400 + 'px',
        height2: 350 + 'px'
      },
    };
  },
  methods: {
    updatePaneSize(e) {
      this.paneSize1 = Math.round(e[0]['size']);
      this.paneSize2 = Math.round(e[1]['size']);
      let temp1 = (this.heiht * this.paneSize1) / 100;
      let temp11 = temp1 - 120;
      this.pddStyle.height1 = temp11 + 'px';
      let temp2 = (this.heiht * this.paneSize2) / 100;
      let temp22 = temp2 - 120;
      this.pddStyle.height2 = temp22 + 'px';
    },
    selectionChangePdd(selection) {
      let temp = [];
      if (selection.length > 0) {
        selection.map((d) => {
          temp.push(d.dh);
        });
        this.$refs.pddmx.reload({ dh: temp });
      } else {
        this.$refs.pdd.reload();
      }
    },
    currentChangePdd(row) {
      if (row === null) {
        this.$refs.pddmx.reload({});
      } else {
        let temp = [];
        temp.push(row.dh);
        this.$refs.pddmx.reload({ dh: temp });
      }
    },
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
}
</style>

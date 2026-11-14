<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="1000px"
    title="检索"
    :lock-scroll="false"
    @update:visible="updateVisible"
    :visible="visible"
    :close-on-click-modal="false"
    v-dialog-resizable
    v-dialog-set-top
    v-dialog-movable="moveOut"
  >
    <el-form :model="where" label-width="100px" class="ele-form-search" @keyup.enter.native="reload" @submit.native.prevent>
      <el-row :gutter="15">
        <el-col :md="8" :sm="12">
          <el-form-item label="单据状态">
            <el-select v-model="where.zt" placeholder="单据状态" class="ele-fluid" :clearable="false">
              <el-option label="审核" :value="1" />
              <el-option label="未审核" :value="0" />
              <el-option label="全部" :value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <!-- <el-col :md="8" :sm="12">
          <el-form-item label="来源去向">
            <el-input clearable v-model="where.lyqx" placeholder="请输入" />
          </el-form-item>
        </el-col> -->
        <el-col :md="8" :sm="12">
          <el-form-item label="规格">
            <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="12">
          <el-form-item label="型号">
            <el-input clearable v-model="where.cpgg2" placeholder="请输入" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :md="8" :sm="12">
          <el-form-item label="品号">
            <el-input clearable v-model="where.cpbh" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="12">
          <el-form-item label="品名">
            <el-input clearable v-model="where.cpmc" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="12">
          <el-form-item label="汇总周期">
            <el-select v-model="where.hzzq" placeholder="汇总周期" class="ele-fluid" :clearable="false">
              <el-option label="按日" :value="0" />
              <el-option label="按月" :value="1" />
              <el-option label="按季" :value="2" />
              <el-option label="按年" :value="3" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :md="8" :sm="12">
          <el-form-item label="仅">
            <el-select v-model="where.sfrk" placeholder="入库记录" class="ele-fluid" clearable>
              <el-option label="入库记录" :value="1" />
              <el-option label="出库记录" :value="0" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="12">
          <el-form-item label="批号">
            <el-input clearable v-model="where.lpxx" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="8" :sm="12">
          <el-form-item label="单据类型">
            <djlx-select v-model="where.djlx"></djlx-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="15">
        <el-col :md="12">
          <el-form-item label="日期">
            <el-date-picker
              v-model="where.rq"
              value-format="yyyy-MM-dd"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              class="ele-fluid"
              :clearable="false"
            />
          </el-form-item>
        </el-col>
        <!-- <el-col :md="8" :sm="12">
          <el-form-item label="商品分类">
            <wzlb-tree-select v-model="where.wzlbtree" ref="wzlb"></wzlb-tree-select>
          </el-form-item>
        </el-col> -->
      </el-row>
    </el-form>
    <div slot="footer" class>
      <el-button type="primary" icon="el-icon-search" class="ele-btn-icon" @click="reload">查询</el-button>
      <el-button @click="reset">重置</el-button>
      <el-button @click="updateVisible(false)">取消</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import WzlbTreeSelect from '@/skcomponents/wzlb-tree-select';
  import DjlxSelect from '@/skcomponents/djlx-select.vue';
  export default {
    name: 'CPCRZZSEARCH',
    components: { WzlbTreeSelect, DjlxSelect },
    props: {
      // 弹窗是否打开
      visible: Boolean
    },
    data() {
      return {
        // visible: false,
        moveOut: true,
        where: { rq: undefined, zt: 2 },
        currpage: 1
      };
    },
    watch: {
      where: {
        handler: function () {
          this.currpage = 1;
        }
      }
    },
    created() {
      this.initrq();
    },
    methods: {
      /* 保存编辑 */
      /* 刷新表格 */
      reload() {
        this.$emit('search', this.where, this.currpage);
        this.updateVisible(false);
      },
      /* 重置搜索 */
      reset() {
        // this.$refs.wzlb.reset()
        this.where = {};
        this.initrq();
      },
      /* 更新visible */
      updateVisible(value) {
        // this.$refs.wzlb.reset()
        this.where = {};
        this.initrq();
        this.$emit('update:visible', value);
      },
      initrq() {
        this.where.rq = [this.$util.toDateString(new Date(), 'yyyy-MM-dd'), this.$util.toDateString(new Date(), 'yyyy-MM-dd')];
        this.where.zt = 2;
        this.where.hzzq = 0;
      }
    }
  };
</script>

<style scoped></style>

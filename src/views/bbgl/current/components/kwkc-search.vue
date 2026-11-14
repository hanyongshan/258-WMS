<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="800px"
    title="检索"
    :lock-scroll="false"
    @update:visible="updateVisible"
    :visible="visible"
    :close-on-click-modal="false"
    v-dialog-resizable
    v-dialog-set-top
    v-dialog-movable="moveOut"
  >
    <el-form
      :model="where"
      label-width="100px"
      class="ele-form-search"
      @keyup.enter.native="reload"
      @submit.native.prevent
    >

      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="状态:">
            <el-select v-model="where.zlzt" placeholder="质量状态" class="ele-fluid">
              <el-option label="不良品" :value="0" />
              <el-option label="待验品" :value="1" />
              <el-option label="合格品" :value="2" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="商品分类:">
            <wzlb-tree-select v-model="where.wzlbtree" ref="wzlb"></wzlb-tree-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="库位号:">
            <el-input clearable v-model="where.kwbh" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="托盘号:">
            <el-input clearable v-model="where.tpbh" placeholder="请输入" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="物料编号:">
            <el-input clearable v-model="where.cpbh" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="物料名称:">
            <el-input clearable v-model="where.cpmc" placeholder="请输入" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
      </el-row>
      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="供应商:">
            <el-input clearable v-model="where.gydw" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="批号:">
            <el-input clearable v-model="where.lpxx" placeholder="请输入" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="物料规格:">
            <el-input clearable v-model="where.cpgg1" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="物料图号:">
            <el-input clearable v-model="where.cpgg3" placeholder="请输入" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
        <el-col :md="24">
          <el-form-item label="日期:">
            <el-date-picker
              v-model="where.rksj"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetimerange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              class="ele-fluid"
              :clearable="false"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="12">
        <el-col :md="12" :sm="12">
          <el-form-item label="备注:">
            <el-input clearable v-model="where.bz" placeholder="请输入" />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="12">
          <el-form-item label="数量 > ">
            <el-input
              clearable
              v-model="where.sl"
              oninput="value=value.replace(/^(-|+)?[0-9.]/g,'')"
              placeholder="请输入"
            />
          </el-form-item>
        </el-col>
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

import WzlbTreeSelect from '@/skcomponents/wzlb-tree-select'
export default {
  name: "CPCRMXSEARCH",
  components: { WzlbTreeSelect },
  props: {
    // 弹窗是否打开
    visible: Boolean,
  },
  data() {
    return {
      // visible: false,
      moveOut: true,
      where: {sl:'0'},
      currpage : 1,
    };
  },
  watch: {
    where: {
        handler: function() {
           this.currpage = 1
        },

      }
  },
  created() {

  },
  methods: {
    /* 保存编辑 */
    /* 刷新表格 */
    reload() {
      this.$emit('search', this.where,this.currpage);
      this.updateVisible(false)
    },
    /* 重置搜索 */
    reset() {
      this.$refs.wzlb.reset()
      this.where = {sl:'0'};
    },
    /* 更新visible */
    updateVisible(value) {
      this.$refs.wzlb.reset()
      this.where = {sl:'0'}
      this.$emit("update:visible", value)
    },
  },
};
</script>

<style scoped>
</style>

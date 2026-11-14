<!-- 搜索表单 -->
<template>
  <el-form size="small" class="ele-form-search" @keyup.enter.native="search" @submit.native.prevent>
    <el-row :gutter="10">
      <el-col v-bind="styleResponsive ? { md: 8 } : { span: 8 }">
        <el-form-item>
          <el-date-picker
            v-model="where.kprq"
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
      <el-col v-bind="styleResponsive ? { md: 4 } : { span: 4 }">
        <el-form-item>
          <el-select v-model="where.zt" placeholder="单据状态" class="ele-fluid" :clearable="false">
            <el-option label="审核" :value="1" />
            <el-option label="未审核" :value="0" />
            <el-option label="全部" :value="2" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col v-bind="styleResponsive ? { md: 8 } : { span: 8 }">
        <el-form-item>
          <el-button size="small" type="primary" icon="el-icon-search" class="ele-btn-icon" @click="search"> 查询 </el-button>
          <el-button @click="reset">重置</el-button>
          <slot></slot>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
  export default {
    data() {
      // 默认表单数据
      const defaultWhere = {
        kprq: undefined,
        zt: 0
      };
      return {
        defaultWhere,
        // 表单数据
        where: { ...defaultWhere }
      };
    },
    computed: {
      // 是否开启响应式布局
      styleResponsive() {
        return this.$store.state.theme.styleResponsive;
      }
    },
    created() {
      this.initrq();
    },
    methods: {
      /* 搜索 */
      search() {
        this.$emit('search', this.where);
      },
      /*  重置 */
      reset() {
        this.where = { ...this.defaultWhere };
        this.search();
      },
      initrq() {
        this.where.kprq = [this.$util.toDateString(new Date(), 'yyyy-MM-dd'), this.$util.toDateString(new Date(), 'yyyy-MM-dd')];
      }
    }
  };
</script>

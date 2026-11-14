<template>
  <div class="ele-body">
    <el-card shadow="never" body-style="padding-bottom: 0;">
      <el-row :gutter="5">
        <el-col :lg="3" style="margin-bottom: 15px">
          <div>
            <ele-pro-table
              ref="table"
              :columns="columns"
              :datasource="datasource"
              :need-page="false"
              :selection.sync="selection"
              highlight-current-row
              @update:selection="selectionChange"
              :toolkit="null"
              :toolbar="false"
              cache-key="currentkctjTable"
            ></ele-pro-table>
          </div>
        </el-col>
        <el-col :lg="21" style="margin-bottom: 15px">
          <div v-if="selection.length > 0">
            <kctj-list :groupableFields="selection" />
          </div>
          <div v-else>
            <kctj-list />
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script>
  import KctjList from './kctj-list';
  export default {
    name: 'KCTJ',
    components: { KctjList },
    data() {
      return {
        selection: [],

        columns: [
          {
            columnKey: 'index',
            type: 'index',
            width: 30,
            align: 'center',
            showOverflowTooltip: true
          },
          {
            columnKey: 'selection',
            type: 'selection',
            width: 30,
            align: 'center'
          },
          {
            prop: 'mc',
            label: '汇总栏位',
            showOverflowTooltip: true,
            minWidth: 80
          }
        ],
        datasource: [
          { dm: 'cpbh', mc: '料号' },
          { dm: 'cpmc', mc: '品名' },
          //{ 'dm': 'cpgg1', 'mc': this.$t('table.cpgg1') },
          { dm: 'lpxx', mc: '批号' },
          { dm: 'zlzt', mc: '状态' },
          { dm: 'tpbh', mc: '托盘号' },
          { dm: 'hdh', mc: '巷道号' },
          { dm: 'pai', mc: '排号' },
          { dm: 'lie', mc: '列号' },
          { dm: 'ceng', mc: '层号' },
          { dm: 'kwbh', mc: '库位号' }
        ]
      };
    },

    methods: {
      selectionChange() {}
    }
  };
</script>

<style scoped></style>

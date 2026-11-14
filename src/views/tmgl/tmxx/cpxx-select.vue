<template>
    <div style="max-width: 650px">
        <ele-table-select ref="select" v-model="value3" :multiple="false" :clearable="true" placeholder="请选择"
            value-key="cpbh" label-key="cpbh" :table-config="tableConfig3" :popper-width="650" @change="updateValue">
            <!-- 表头工具栏 -->
            <template slot="toolbar">
                <div style="max-width: 200px">
                    <el-input clearable size="small" v-model="where.keywords" placeholder="输入关键字搜索"
                        prefix-icon="el-icon-search" @change="search" />
                </div>
            </template>
        </ele-table-select>
    </div>
</template>

<script>
import { listBaseData } from '@/api/common/simpleData';
export default {
    name: 'ExtensionTableSelect',
    props: {
        cpxxSelectdata: String,
    },
    data() {
        return {
            // 可搜索
            value3: '',
            // 可搜索表格配置
            tableConfig3: {
                datasource({ page, limit, where }) {
                    if (JSON.stringify(where) != '{}') {
                        return listBaseData({
                            ...where, page, limit
                        })
                    }
                    else {
                        return listBaseData({
                            keywords: '',
                            fields: "cpbh,cpmc,cpgg1,cpgg2,cpgg3,jldw,wzlb,jzl",
                            otherFields: ",ISNULL(cpmc,'') +' | '+ISNULL(cpgg1,'')+' | '+ISNULL(jldw,'') text",
                            table: 'cpxx',
                            key: 'cpbh', page, limit
                        })
                    }
                },
                columns: [
                    {
                        columnKey: 'index',
                        type: 'index',
                        width: 45,
                        align: 'center',
                        showOverflowTooltip: true
                    },
                    {
                        prop: 'cpbh',
                        label: '物料编号',
                        sortable: 'custom',
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'cpmc',
                        label: '物料名称',
                        sortable: 'custom',
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'cpgg1',
                        label: this.$t('table.cpgg1'),
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'jldw',
                        label: '计量单位',
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'jzl',
                        label: '件装量',
                        showOverflowTooltip: true,
                        minWidth: 110
                    }
                ],
                pageSize: 5,
                pageSizes: [5, 10, 15, 20],
                rowClickChecked: true,
                rowClickCheckedIntelligent: false,
                toolkit: ['reload']
            },
            // 搜索表单
            where: {
                keywords: '',
                fields: "cpbh,cpmc,cpgg1,cpgg2,cpgg3,jldw,wzlb,jzl",
                otherFields: ",ISNULL(cpmc,'') +' | '+ISNULL(cpgg1,'')+' | '+ISNULL(jldw,'') text",
                table: 'cpxx',
                key: 'cpbh'
            }
        };
    },
    watch: {
        cpxxSelectdata :{
            handler(value) {
                console.log(value)
                this.value3 = value;
            },
            immediate: true
        }
    },
    mounted () {     
    },
    methods: {
        // 搜索
        search() {
            this.$refs.select.reload({
                where: this.where,
                page: 1
            });
        },
        updateValue(value) {
            if (value == null) {
                this.$refs.select.current = null
            }
            this.$emit('change', this.$refs.select.current);
        },
        reSet() {
            this.value3 = '';
        }
    }
};
</script>

<style scoped>
.el-radio input[aria-hidden="true"] {
  display: none !important;
}
 
.el-radio:focus:not(.is-focus):not(:active):not(.is-disabled) .el-radio__inner {
  box-shadow: none !important;
}
</style>

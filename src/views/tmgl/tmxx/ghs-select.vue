<template>
    <div style="max-width: 100%">
        <ele-table-select ref="select" v-model="value3" :multiple="false" :clearable="true" placeholder="请选择"
            value-key="dm" label-key="mc" :table-config="tableConfig3" :popper-width="580" @change="updateValue">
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
    props: {
        ghsSelectdata: String,
    },
    name: 'ExtensionTableSelect',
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
                            fields: 'dm,mc,txdz', table: 'gysxx', key: 'dm', page, limit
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
                        prop: 'dm',
                        label: '代码',
                        sortable: 'custom',
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'mc',
                        label: '名称',
                        sortable: 'custom',
                        showOverflowTooltip: true,
                        minWidth: 110
                    },
                    {
                        prop: 'txdz',
                        label: '通信地址',
                        showOverflowTooltip: true,
                        minWidth: 80
                    },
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
                fields: 'dm,mc,txdz',
                table: 'gysxx',
                key: 'dm'
            }
        };
    },
    watch: {
        ghsSelectdata :{
            handler(value) {
                this.value3 = value;
            },
            immediate: true
        }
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

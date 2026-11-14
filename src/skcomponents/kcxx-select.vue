<template>
    <div style="max-width: 500px">
        <ele-table-select ref="select" v-model="value3" :multiple="true" :clearable="true" placeholder="请选择"
            @input="inputChange" value-key="keyvalue" label-key="cpmc" :table-config="tableConfig3" :popper-width="800"
            @change="updateValue">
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
    prop: {
        zlzt: ''
    },
    data() {
        return {
            vis: true,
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
                        return []
                    }
                },
                columns: [
                    {
                        columnKey: 'selection',
                        type: 'selection',
                        width: 45,
                        align: 'center',
                        reserveSelection: true
                    },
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
                    },
                    {
                        prop: 'cpmc',
                        label: '物料名称',
                        sortable: 'custom',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'cpgg1',
                        label: '规格',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'jldw',
                        label: '计量单位',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'lpxx',
                        label: '批号',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'gydw',
                        label: '供应单位',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'kyl',
                        label: '可用量',
                        showOverflowTooltip: true,
                    },
                    {
                        prop: 'shsl',
                        label: '实际出库量',
                        showOverflowTooltip: true,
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
                fields: "cpbh,cpmc,cpgg1,lpxx,gydw",
                otherFields: ",jldw,kyl,shsl,cpbh+lpxx keyvalue",
                table: 'cp_kyKcmx_v',
                zlzt: this.zlzt,
                key: 'cpbh'
            }
        };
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
            //先input 后change
            //返回的是行信息
            if (value == null) {
                this.$refs.select.current = null
            }
            this.$emit('change', this.$refs.select.current);
        },
        reSet() {
            this.value3 = '';
        },
        inputChange(value) {
            //返回的key值
            console.log(value)
            this.$emit('inputChange', value);
            // this.$prompt('请确认物料数量', '提示', {
            //     closeOnClickModal: false,
            //     showCancelButton: false,
            //     inputValue: '66666',
            //     confirmButtonText: '确定',
            //     cancelButtonText: '取消',
            //     inputPattern: /[\w!#$%&'*+/=?^_`{|}~-]+(?:\.[\w!#$%&'*+/=?^_`{|}~-]+)*@(?:[\w](?:[\w-]*[\w])?\.)+[\w](?:[\w-]*[\w])?/,
            //     inputErrorMessage: '邮箱格式不正确'
            // }).then(({ value }) => {
            //     this.$message({
            //         type: 'success',
            //         message: '你的邮箱是: ' + value
            //     });
            //     this.$refs.select.updateVisible(true)
            // }).catch(() => {
            //     this.$message({
            //         type: 'info',
            //         message: '取消输入'
            //     });
            //     this.$refs.select.updateVisible(true)
            // });
        },
    }
};
</script>

<style scoped>
</style>

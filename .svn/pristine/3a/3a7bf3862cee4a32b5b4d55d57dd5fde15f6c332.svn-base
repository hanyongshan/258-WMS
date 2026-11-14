<template>
    <div class="ele-body">
        <el-card shadow="never">
            <!-- 数据表格 -->
            <ele-pro-table
                ref="table"
                :datasource="datasource"
                :columns="columns"
                :need-page="false"
            >
                <template slot="action" slot-scope="{row}">
                    <el-popconfirm
                        class="ele-action"
                        title="确定要删除选中在线用户记录吗？"
                        @confirm="removeOne(row)"
                    >
                        <el-link
                            type="danger"
                            slot="reference"
                            :underline="false"
                            icon="el-icon-delete"
                            v-permission="'system:onlineuser:delete'"
                        >删除</el-link>
                    </el-popconfirm>
                </template>
            </ele-pro-table>
        </el-card>
    </div>
</template>

<script>
import {
    listLoginRecords, deleteCurrentLogin
} from '@/api/system/onlineuser';

export default {
    name: 'SystemLoginRecord',
    components: {},
    data() {
        return {
            // 表格列配置
            columns: [
                {
                    columnKey: 'index',
                    type: 'index',
                    width: 45,
                    align: 'center',
                    showOverflowTooltip: true,
                    fixed: 'left'
                },
                {
                    prop: 'username',
                    label: '账号',
                    showOverflowTooltip: true,
                    minWidth: 110
                },
                {
                    prop: 'nickname',
                    label: '用户名',
                    showOverflowTooltip: true,
                    minWidth: 110
                },
                {
                    prop: 'ip',
                    label: 'IP地址',
                    showOverflowTooltip: true,
                    minWidth: 110
                },
                {
                    prop: 'loginTime',
                    label: '登录时间',
                    sortable: 'custom',
                    showOverflowTooltip: true,
                    minWidth: 110,
                    formatter: (row, column, cellValue) => {
                        return this.$util.toDateString(cellValue);
                    }
                },
                {
                    columnKey: 'action',
                    label: '操作',
                    width: 130,
                    align: 'center',
                    resizable: false,
                    slot: 'action'
                }
            ]
        };
    },
    methods: {
        /* 表格数据源 */
        datasource({ page, limit, where, order }) {
            return listLoginRecords({ ...where, ...order, page, limit });
        },
        removeOne(row) {
            deleteCurrentLogin({ 'username': row.username }).then((msg) => {
                this.$message.success(msg)
                this.reload()
            })
                .catch((e) => {
                    this.$message.error(e.message);
                });
        },
        /* 刷新表格 */
        reload() {
            this.$refs.table.reload();
        },
    }
};
</script>

<style scoped></style>

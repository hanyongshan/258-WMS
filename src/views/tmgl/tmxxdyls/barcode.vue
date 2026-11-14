<template>
    <div>
        <el-dialog width="400px" style="height:100%;" :visible="visible" :lock-scroll="false" :destroy-on-close="true"
            custom-class="ele-dialog-form" title="条码打印" @update:visible="updateVisible">
            <div class="dialog-content">
                <div id="printTemplate">
                <div class="printDiv" v-for="(items, index) in data" :key="index" style="page-break-after: always;">
                    <div class="header">
                        <h2>{{ company }}</h2>
                        <ele-qr-code-svg :value="items.code" :size="size" style="float: right;margin-top: -8%;" />
                    </div>
                    <div class="content">
                        <table>
                            <tr v-for="(item, index) in items.tableData" :key="index">
                                <td style="width: 20%;">{{ item.name }}</td>
                                <td style="width: 80%;">{{ item.value }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
            </div>
            <div slot="footer">
                <div v-print="printOptions" class="printBtn">
                    <el-button type="primary">打印</el-button>
                </div>
                <!-- <div v-print="previewOptions" class="printBtn">
                    <el-button>预览打印</el-button>
                </div> -->
                <div class="printBtn">
                    <el-button @click="updateVisible(false)">取消</el-button>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
export default {
    name: 'Barcode',
    components: {
        EleQrCodeSvg,
    },
    props: {
        // 弹窗是否打开
        visible: Boolean,
        barcodeArr: Array
    },
    data() {
        return {
            company: '苏州中科科仪',
            printOptions: {
                id: 'printTemplate',
                preview: false,
                excludeStyles: ['display']
            },
            size: 35,
            data: [],
            previewOptions: {
                id: 'printTemplate',
                preview: true,
                previewTitle: '打印预览',
                modal: true
            }
        }
    },

    watch: {
        barcodeArr() {
            if (this.barcodeArr) {
                this.data = this.barcodeArr;
            } else {
                this.data = [];
            }
        }
    },

    methods: {
        updateVisible(visible) {
            this.$emit('update:visible', visible);
        }
    }
}
</script>

<style>
/* 打印样式 */
@media print {
    .page-break {
        page-break-after: always;
    }

    /* 避免元素被分页 */
    .no-break {
        page-break-inside: avoid;
    }

    /* 设置页边距 */
    @page {
        margin: 0.1cm;
    }

    .header {
        text-align: center;
    }

    .content table {
        width: 100%;
        border-collapse: collapse;
    }

    .content tr {
        line-height: 19px;
    }

    .content td {
        border: 1px solid #ddd;
        padding: 1px;
    }

    h2 {
        font-size: 20px;
    }


}

/* 预览样式 */
.printDiv {
    margin: 0 0 5px 0;
}

.header {
    text-align: center;
}

.content table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10px;
}

.content td {
    border: 1px solid #ddd;
    padding: 1px;
}

h2 {
    font-size: 20px;
}

.printBtn {
    display: inline-block;
    margin-left: 10px;
}

.dialog-content {
  height: 400px; /* 设置一个固定高度 */
  overflow-y: auto; /* 添加垂直滚动条 */
}
</style>
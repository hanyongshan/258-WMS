<template>
    <div>
        <el-dialog width="350px" style="height:100%;" :visible="visible" :lock-scroll="false" :destroy-on-close="true"
            custom-class="ele-dialog-form" title="条码打印" @update:visible="updateVisible">
            <div class="dialog-content">
                <div id="printTemplate">
                    <div class="printDiv" v-for="(items, index) in data" :key="index" style="page-break-after: always;">
                        <div class="header">
                            <h2>{{ company }}</h2>
                            
                        </div>
                        <div class="content">
                            <table>
                                <!-- <tr v-for="(item, index) in items.tableData" :key="index">
                                    <td style="width: 20%;"><p>{{ item.name }}</p></td>
                                    <td style="width: 80%;"><p>{{ item.value }}</p></td>
                                </tr>    -->
                                <tr>
                                    <td style="width: 10%;">品号</td>
                                    <td colspan="3">{{items.cpbh}}</td>
                                    <td colspan="2"  rowspan="4">
                                    <ele-qr-code-svg :value="items.code" :size="size" style="margin-left: 8%;" />
                                    </td>
                                </tr>
                                <tr>
                                    <td>品名</td>
                                    <td colspan="3">{{items.cpmc}}</td>
                                </tr>
                                <tr>
                                    <td>规格</td>
                                    <td colspan="3">{{items.cpgg1}}</td>
                                </tr>
                                <tr>
                                    <td>型号</td>
                                    <td colspan="3">{{items.cpgg2}}</td>
                                </tr>
                                <tr>
                                    <td>批号</td>
                                    <td colspan="5">{{items.lpxx}}</td>
                                </tr>
                                <tr>
                                    <td>厂商</td>
                                    <td colspan="5">{{items.ghs}}</td>
                                </tr>
                                <tr>
                                    <td >数量</td>
                                    <td style="width: 20%;">{{items.sl}}</td>
                                    <td style="width: 20%;">序号</td>
                                    <td colspan="3">{{items.barcode}}</td>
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
            size: 65,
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
                console.log(this.data)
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
        margin: 0.1cm 0.3cm 0.1cm 0.3cm;
    }

    .header {
        text-align: center;
    }

    .content table {
        width: 100%;
        border-collapse: collapse;
        font-size: 10px;
    }

    .content tr {
        line-height: 16px;
    }

    .content td {
        border: 1px solid black !important;
        padding: 1px;
        text-shadow: none; /* 移除文本阴影 */
    }

    .content th {
        border: 1px solid black !important;
        text-shadow: none; /* 移除文本阴影 */
    }

    h2 {
        font-size: 20px;
    }

    td, th {
        font-family: Microsoft YaHei;
        color: #000; 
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
    /* font-weight: 800; */
}

.content td {
    border: 1px solid #ddd;
    padding: 1px;
}

h2 {
    font-size: 18px;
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
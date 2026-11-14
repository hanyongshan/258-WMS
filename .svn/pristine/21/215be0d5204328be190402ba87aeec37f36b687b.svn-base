<template>
    <div class="ele-body">
        <el-card shadow="never" header="二维码" style="overflow: visible">
            <div ref="printRef" class="code-group">
                <div v-for="(qrCode, index) in qrCodeArr" :key="index">
                    <div :ref="'printRef' + index">
                        <div class=" code-group-body">
                            <p>物料编号：{{ qrCode.name }}</p>
                            <p>物料名称：{{ qrCode.name }}</p>
                            <p>物料批次：{{ qrCode.name }}</p>
                            <ele-qr-code-svg :value="qrCode.code" :size="size" :level="level" :margin="margin"
                                class="code-group-one" />
                            <span>{{ qrCode.name }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-button type="primary" @click="print">打印</el-button>
    </div>
</template>

<script>
import EleQrCodeSvg from 'ele-admin/es/ele-qr-code-svg';
import { printPage } from 'ele-admin';

export default {
    name: 'ExtensionQrCode',
    components: { EleQrCodeSvg },
    data() {
        return {
            level: 'L',
            size: 50,
            margin: 0,
            showImage: true,
            center: true,
            qrCodeArr: [
                {
                    id: 328471,
                    name: "6/8立方提升管固定铁",
                    code: "AOFU-001"
                },
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
                ,
                {
                    id: 328472,
                    name: "无极支撑杆",
                    code: "AOFU-002"
                }
            ]
        };
    },
    methods: {
        print() {
            // console.log(this.$refs.printRef0[0].innerHTML)
            let pages = [];
            this.qrCodeArr.forEach((item, index) => {
                pages.push(this.$refs[`printRef${index}`][0].innerHTML)
            })
            printPage({
                pages,
                style: '<style> .code-group-body {text-align: left;position: relative;padding: 15px 115px 0 -100px;min-height:100px;}.code-group-body>p {margin: 0 0 3px 0px;font-size: 3px;font-family: 幼圆;color: #333;}.code-group-body>.code-group-one,.code-group-body>span {position: absolute;right: 10px;top: 30px;}.code-group-body>span {top: 50px;right: 100px;} </style>',
                loading: false
            });
        }
    }
};
</script>

<style scoped>
.code-group {
    display: inline-block;
    border: 1px solid #ccc;
    border-radius: 5px;
    background-color: #fff;
}

.code-group-title {
    border-bottom: 1px solid #ccc;
    padding: 10px 15px;
    text-align: center;
    font-size: 18px;
}

.code-group-body {
    text-align: left;
    position: relative;
    padding: 15px 115px 0 25px;
    min-height: 90px;
}

.code-group-body>p {
    margin: 0 0 13px 0;
    font-size: 15px;
    font-family: 幼圆;
    color: #333;
    font-weight: 600;
}

.code-group-body>.code-group-one,
.code-group-body>span {
    position: absolute;
    right: 25px;
    top: 15px;
}

.code-group-body>span {
    top: 90px;
}
</style>

 <template>
    <div class="ele-body">
        <el-form class="ele-form-search" :model="where">
            <el-card shadow="never">
                <div class="ele-page-head">
                    <el-row :gutter="15">
                        <el-col :md="18" :sm="12">
                            <el-form-item label="存放在服务器上的路径:" label-width="177px">
                                <el-select v-model="where.dir" placeholder="请选择备份文件存放路径" class="ele-block" clearable>
                                    <el-option label="C:\WMSDB_bakcup\" value="C:\WMSDB_bakcup\" />
                                    <el-option label="C:\仓库管理系统数据库备份文件存放目录\" value="C:\仓库管理系统数据库备份文件存放目录\" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :md="2" :sm="12">
                            <div>
                                <el-button type="primary" icon="el-icon-_flash" class="ele-btn-icon" @click="backup"
                                    size="medium">立即备份</el-button>
                            </div>
                        </el-col>
                        <el-col :md="2" :sm="12">
                            <div>
                                <el-button type="primary" icon="el-icon-video-play" class="" @click="start"
                                    size="medium" :disabled="!stopEnable">启 用</el-button>
                            </div>
                        </el-col>
                        <el-col :md="2" :sm="12">
                            <div>
                                <el-button type="danger" icon="el-icon-video-pause" class="ele-btn-icon" @click="stop"
                                    :disabled="stopEnable" size="medium">停 用</el-button>
                            </div>
                        </el-col>
                    </el-row>
                </div>
                <el-card shadow="never">
                    <div slot="header" class="ele-page-title">
                        <span>自动备份调度作业</span>
                    </div>
                    <el-card shadow="always">
                        <div slot="header" class="ele-page-title">
                            <span>最新备份文件信息</span>
                        </div>
                        <el-row :gutter="15">
                            <el-form-item label="文件名称:">
                                <span class="right-menu-item1"> {{ filename }}</span>
                            </el-form-item>
                        </el-row>
                        <el-row :gutter="15">
                            <el-form-item label="文件大小(K):">
                                <span class="right-menu-item1"> {{ filesize }}</span>
                            </el-form-item>
                        </el-row>
                    </el-card>
                    <el-card shadow="always">
                        <div slot="header" class="ele-page-title">
                            <span>发生频率（每周）</span>
                        </div>
                        <el-form-item>
                            <el-checkbox-group v-model="checkList" @change="getCheck">
                                <el-checkbox v-for="item in checkboxOption" :key="item.id" :label="item.value"
                                    :checked="item.checked">
                                </el-checkbox>
                            </el-checkbox-group>
                        </el-form-item>
                    </el-card>
                    <el-card shadow="always">
                        <div slot="header" class="ele-page-title">
                            <span>每日频率</span>
                        </div>
                        <el-row :gutter="1">
                            <el-col :md="5">
                                <el-form-item>
                                    <el-select v-model="where.rate" placeholder="" class="ele-block" clearable>
                                        <el-option label="一次于指定起始时间" value="1" />
                                        <el-option label="以指定分钟为周期" value="4" />
                                        <el-option label="以指定小时为周期" value="8" />
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :md="12">
                                <el-form-item label="起始于(时:分:秒):" label-width="130px">
                                    <el-time-picker is-range v-model="where.time" range-separator="至"
                                        start-placeholder="开始时间" end-placeholder="结束时间" placeholder="选择时间范围"
                                        value-format="HHmmss">
                                    </el-time-picker>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-input-number size="mini" v-model="where.SubdayInterval" :min="1"
                            :disabled="where.rate === '1'" label="频率"></el-input-number>
                    </el-card>
                    <el-card shadow="always">
                        <div slot="header" class="ele-page-title">
                            <span>对备份历史文件的处理</span>
                        </div>
                        <el-form-item>
                            <span class="">删除早于 {{ filedelete }}周的文件</span>
                            <el-input-number size="mini" v-model="filedelete" :min="1"></el-input-number>
                        </el-form-item>
                    </el-card>
                </el-card>
            </el-card>

        </el-form>
    </div>
</template>
 <script>
import { getBackupInfo, stop, backup, start } from '@/api/system/dbbackup'
export default {
    mounted() {
        this.init();
    },
    data() {
        return {
            // where: {
            //     rate: '1', SubdayInterval: '1', dir: 'D:\仓库管理系统数据库备份文件存放目录\\',
            //     time: ['170500', '235959']
            // },
            where: {},
            filename: undefined,
            filesize: undefined,
            filedelete: undefined,
            stopEnable: undefined,
            checkList: [],
            checkboxOption: [],
        };
    },
    methods: {
        backup() {
            const loading = this.$loading({ lock: true });
            backup({ 'isDifferentialBackup': 'false', 'backupdir': this.where.dir }).then(res => {
                this.$message({ type: 'success', message: res });
                this.init()
            }).catch(e => {
                loading.close();
                this.$message.error(e.message);
            });
        },
        start() {
            //   console.log("checkList", this.checkList);
            const loading = this.$loading({ lock: true });
            start({
                starttime: this.where.time[0], endtime: this.where.time[1], frequency: this.where.rate, freinterval: this.where.SubdayInterval,
                blsj: this.filedelete, backupdir: this.where.dir, mon: this.checkList.indexOf('星期一') == -1 ? 0 : 1,
                tue: this.checkList.indexOf('星期二') == -1 ? 0 : 1, wed: this.checkList.indexOf('星期三') == -1 ? 0 : 1,
                thu: this.checkList.indexOf('星期四') == -1 ? 0 : 1, fri: this.checkList.indexOf('星期五') == -1 ? 0 : 1,
                sat: this.checkList.indexOf('星期六') == -1 ? 0 : 1, sun: this.checkList.indexOf('星期日') == -1 ? 0 : 1,
            }).then(res => {
                this.$message({ type: 'success', message: res });
                this.init()
            }).catch(e => {
                loading.close();
                this.$message.error(e.message);
            });
        },
        stop() {
            const loading = this.$loading({ lock: true });
            stop().then(res => {
                this.$message({ type: 'success', message: res });
                this.init()
            }).catch(e => {
                loading.close();
                this.$message.error(e.message);
            });
        },
        getCheck() { },
        async init() {
            this.where = {}
            this.filename = undefined
            this.filesize = undefined
            this.filedelete = undefined
            this.stopEnable = undefined
            this.checkboxOption = []
            this.checkList = []
            const loading = this.$loading({ lock: true });
            getBackupInfo().then(init => {
                this.filename = init.filename
                this.filesize = init.filesize
                this.stopEnable = init.sfqy === '0'
                this.filedelete = init.blsj
                this.where = { dir: init.backupdir, time: [init.starttime, init.endtime], rate: init.frequency, SubdayInterval: init.freinterval }
                this.checkboxOption = [
                    { id: "1", value: "星期日", checked: init.sun === '1' },
                    { id: "2", value: "星期一", checked: init.mon === '1' },
                    { id: "3", value: "星期二", checked: init.tue === '1' },
                    { id: "4", value: "星期三", checked: init.wed === '1' },
                    { id: "5", value: "星期四", checked: init.thu === '1' },
                    { id: "6", value: "星期五", checked: init.fri === '1' },
                    { id: "7", value: "星期六", checked: init.sat === '1' },
                ],
                    loading.close();
            }).catch(e => {
                loading.close();
                this.$message.error(e.message);
            });
        }
    }
}
</script>
 <style scoped>
 .right-menu-item1 {
     display: inline-block;
     padding: 0 8px;
     height: 100%;
     font-size: 18px;
     color: #0055ff;
     vertical-align: text-bottom;
 }

 .right-menu-item2 {
     display: inline-block;
     padding: 0 8px;
     height: 100%;
     font-size: 20px;
     font-family: "arial black";
     color: #000000;
     vertical-align: text-bottom;
 }
 </style>

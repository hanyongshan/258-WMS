<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="700px"
    :visible="visible"
    :lock-scroll="false"
    :destroy-on-close="true"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改设备信息' : '添加堆设备机信息'"
    @update:visible="updateVisible"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="82px">
      <el-row :gutter="15">
        <el-col :sm="12">
          <el-form-item label="设备编号:" prop="sbid">
            <el-input clearable v-model="form.sbid" placeholder="请输入设备编号" :disabled="isUpdate" />
          </el-form-item>
          <el-form-item label="设备名称:" prop="sbmc">
            <el-input clearable v-model="form.sbmc" placeholder="请输入设备名称" :disabled="isUpdate" />
          </el-form-item>
          <el-form-item label="设备类型:" prop="EquipType">
            <el-select clearable class="ele-block" v-model="form.EquipType" placeholder="请输入设备类型">
              <el-option v-for="item in typeList" :key="item.type" :label="item.name" :value="item.type" />
            </el-select>
          </el-form-item>
          <el-form-item label="设备状态:" prop="sbzt">
            <el-select clearable class="ele-block" v-model="form.sbzt" placeholder="请选择设备状态">
              <el-option v-for="item in statusList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>
          <el-form-item label="托盘编号:" prop="tpbh">
            <el-input clearable v-model="form.tpbh" placeholder="请输入托盘编号" />
          </el-form-item>
        </el-col>
        <el-col :sm="12">
          <el-form-item label="起始排:" label-width="120px" prop="sbcs1">
            <el-select :multiple="false" :clearable="true" v-model="form.sbcs1" class="ele-block" placeholder="请输入起始排号">
              <el-option v-for="item in paiData" :key="item.dm" :value="item.dm" :label="item.mc" />
            </el-select>
          </el-form-item>
          <el-form-item label="截止排:" label-width="120px" prop="sbcs2">
            <el-select :multiple="false" :clearable="true" v-model="form.sbcs2" class="ele-block" placeholder="请输入截止排号">
              <el-option v-for="item in paiData" :key="item.dm" :value="item.dm" :label="item.mc" />
            </el-select>
          </el-form-item>
          <el-form-item label="堆垛机巷道:" label-width="120px" prop="ddj_hdh">
            <el-input-number :min="1" :max="20" v-model="form.ddj_hdh" placeholder="请输入堆垛机巷道" controls-position="right" class="ele-fluid ele-text-left" />
          </el-form-item>
          <el-form-item label="agv工位号:" label-width="120px" prop="ddj_hdh">
            <el-input clearable v-model="form.sbcs3" placeholder="请输入agv工位号" />
          </el-form-item>
          <el-form-item label="空盘补给位:" label-width="120px" prop="PalletSupplyPoint">
            <!-- <el-input clearable v-model="form.PalletSupplyPoint" placeholder="请选择" /> -->
            <el-select clearable class="ele-block" v-model="form.PalletSupplyPoint" placeholder="请选择状态">
              <el-option v-for="item in PalletSupplyPointList" :key="item.status" :label="item.name" :value="item.status" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { maintainOtherTable } from '@/api/base/othetable';
  import { listDmMc } from '@/api/common/simpleData';
  export default {
    name: 'ASRSEdit',
    props: {
      // 弹窗是否打开
      visible: Boolean,
      // 修改回显的数据
      data: Object
    },
    created() {
      this.loadData();
    },
    data() {
      return {
        // 表单数据
        form: Object.assign({}, this.data, {
          sbzt: '2'
        }),
        // 表单验证规则
        rules: {
          EquipType: [{ required: true, message: '请输入设备类型', trigger: 'blur' }],
          sbid: [{ required: true, message: '请输入设备编号', trigger: 'blur' }],
          sbmc: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
          sbcs1: [{ required: true, message: '请输入起始排', trigger: 'blur' }],
          sbcs2: [{ required: true, message: '请输入截止排', trigger: 'blur' }],
          sbzt: [{ required: true, message: '请选择状态', trigger: 'blur' }]
        },
        // 提交状态
        loading: false,
        // 是否是修改
        isUpdate: false,
        typeList: [
          { type: '堆垛机', name: '堆垛机' },
          { type: '车间缓存位', name: '车间缓存位' },
          { type: '拣货口', name: '拣货口' },
          { type: '入库口', name: '入库口' },
          { type: '拣选位', name: '拣选位' },
          { type: '周转位', name: '周转位' },
          { type: '成品入库口', name: '成品入库口' }
        ],
        // 角色列表
        statusList: [
          { status: '0', name: '设备故障' },
          { status: '2', name: '设备正常' },
          { status: '1', name: '禁止入库' },
          { status: '4', name: '禁止出库' }
        ],
        PalletSupplyPointList: [
          { status: '0', name: '否' },
          { status: '1', name: '是' }
        ],
        paiData: []
      };
    },
    watch: {
      visible(visible) {
        if (visible) {
          if (this.data) {
            this.form = Object.assign({}, this.data);
            this.isUpdate = true;
          } else {
            this.form = {};
            this.isUpdate = false;
          }
        } else {
          this.form = {};
        }
      }
    },
    methods: {
      /* 保存编辑 */
      save() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.loading = true;
            if (this.isUpdate) {
              Object.assign(this.form, { table: 'wxzd_sbztxx', key: 'sbid', opr: '2' });
              this.$delete(this.form, 'total');
              maintainOtherTable(this.form)
                .then((res) => {
                  this.loading = false;
                  this.$message({ type: 'success', message: res });
                  if (!this.isUpdate) {
                    this.form = {};
                  }
                  this.updateVisible(false);
                  this.$emit('done');
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            } else {
              Object.assign(this.form, { table: 'wxzd_sbztxx', key: 'sbid', opr: '1' });
              this.$delete(this.form, 'total');
              maintainOtherTable(this.form)
                .then((res) => {
                  this.loading = false;
                  this.$message({ type: 'success', message: res });
                  if (!this.isUpdate) {
                    this.form = {};
                  }
                  this.updateVisible(false);
                  this.$emit('done');
                })
                .catch((e) => {
                  this.loading = false;
                  this.$message.error(e.message);
                });
            }
          } else {
            return false;
          }
        });
      },
      loadData() {
        listDmMc({ table: 'kwjbxx', sbm: 'pai' }).then((response) => {
          this.paiData = response;
        });
      },
      /* 更新visible */
      updateVisible(value) {
        this.$emit('update:visible', value);
      }
    }
  };
</script>

<style scoped></style>

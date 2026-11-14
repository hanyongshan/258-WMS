<!-- 用户编辑弹窗 -->
<template>
  <el-dialog
    width="680px"
    :visible="visible"
    :close-on-click-modal="false"
    custom-class="ele-dialog-form"
    :title="isUpdate ? '修改物料档案' : '增加物料档案'"
    @update:visible="updateVisible"
  >
     <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="物料类型" prop="wzlb">
           <wzlb-select v-model="form.wzlb"></wzlb-select>
        </el-form-item>
        <el-form-item label="物料编码" prop="cpbh">
          <el-input v-model="form.cpbh" :disabled="!isUpdate"></el-input>
        </el-form-item>
        <el-form-item label="物料名称" prop="cpmc">
          <el-input v-model="form.cpmc"></el-input>
        </el-form-item>
        <el-form-item label="物料规格" prop="cpgg1">
          <el-input v-model="form.cpgg1"></el-input>
        </el-form-item>
        <el-form-item label="图片" prop="pict">
          <single-upload v-model="form.pict"></single-upload>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计量单位" prop="jldw">
              <el-input v-model="form.jldw" style="width: 200px"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="sfyx">
              <el-radio-group v-model="form.sfyx">
                <el-radio label="1">启用</el-radio>
                <el-radio label="0">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="分区类别" prop="cfkwFqsx">
          <el-select v-model="form.cfkwFqsx">
            <el-option
              v-for="item in fqlbOptions"
              :key="item.id"
              :value="item.id"
              :label="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="bz">
          <el-input type="textarea" v-model="form.bz"></el-input>
        </el-form-item>
      </el-form>
    <div slot="footer">
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import SingleUpload from "./Upload/SingleUpload";
import WzlbSelect from '@/skcomponents/wzlb-select';
import { update,add,checkExistence} from '@/api/base/cpxx';
import { listDmMc } from '@/api/common/simpleData';
const DEFAULT_FORM = {
  cpbh: undefined,
  cpmc: undefined,
  cpgg1: undefined,
  wzlb: undefined,
  cfkwFqsx: undefined,
  sfyx: '1',
  bz: undefined,
  pict: undefined,
  jldw: undefined
};

export default {
  name: 'CpxxEdit',
  components: { SingleUpload,WzlbSelect },
  props: {
    // 弹窗是否打开
    visible: Boolean,
    // 修改回显的数据
    data: Object
  },
  data() {
    return {
      // 表单数据
      form: { ...DEFAULT_FORM },
      // 表单验证规则
      rules: {
        cpbh: [
          {
            required: true,
            trigger: 'blur',
            validator: (rule, value, callback) => {
              if (!value) {
                return callback(new Error('请输入物料编号'));
              }
              checkExistence('cpbh', value, this.data?.username)
                .then(() => {
                  callback(new Error('物料编号已经存在'));
                })
                .catch(() => {
                  callback();
                });
            }
          }
        ],
        wzlb: [
          { required: true, message: '请选择物料分类', trigger: 'blur' }
        ],
        cpmc: [
          { required: true, message: '请输入物料描述', trigger: 'blur' }
        ],
        pict: [
          { required: true, message: '请上传物料图片', trigger: 'blur' }
        ]
      },
      // 提交状态
      loading: false,
      // 是否是修改
      isUpdate: false,
      fqlbOptions: [],
    };
  },
  methods: {
    /* 保存编辑 */
    save() {
      this.$refs['form'].validate((valid) => {
        if (!valid) {
          return false;
        }
        this.loading = true;
        const data = {
          ...this.form,
        };
        const saveOrUpdate = this.isUpdate ? update : add;
        saveOrUpdate(data)
          .then((msg) => {
            this.loading = false;
            this.$message.success(msg);
            this.updateVisible(false);
            this.$emit('done');
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      });
    },
    /* 更新visible */
    updateVisible(value) {
      this.$emit('update:visible', value);
    },
      loadFqlbOptions() {
        listDmMc({'table':'USUN_DM_MC_DZB','sbm':'KWJBXX.WZLB'}).then(response => {
          this.fqlbOptions = response
        })
      },
  },
  watch: {
    visible(visible) {
      if (visible) {
        this.loadFqlbOptions();
        if (this.data) {
          this.$util.assignObject(this.form, {
            ...this.data,
          });
          this.isUpdate = true;
        } else {
          this.isUpdate = false;
        }
      } else {
        this.$refs['form'].clearValidate();
        this.form = { ...DEFAULT_FORM };
      }
    }
  }
};
</script>

<style scoped></style>

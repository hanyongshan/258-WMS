<template>
  <div>
    <div class="ele-body" style="padding-bottom: 0px">
      <el-card shadow="never">
        <el-form
          ref="form"
          :model="form"
          label-width="100px"
          label-position="center"
          custom-class="ele-dialog-form"
          :rules="rules"
          @submit.native.prevent
        >
          <el-row :gutter="15">
            <el-col :span="6">
              <el-form-item label="物料信息" prop="cpbh">
                <el-input v-model="form.cpbh" :disabled="true" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <cpxx-select @change="setMXcpxx" ref="cpxx"></cpxx-select>
            </el-col>
          </el-row>

          <el-row :gutter="15">
            <el-col :span="8">
              <el-form-item label="批号:" prop="lpxx">
                <el-input
                  clearable
                  v-model="form.lpxx"
                  placeholder="请输入批号"
                />
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="需求重量:" prop="xqsl">
                <el-input
                  clearable
                  v-model="form.xqsl"
                  placeholder="请输入重量"
                />
              </el-form-item>
            </el-col>

            <el-col :span="8">
              <el-form-item label="每托重量:" prop="mtsl">
                <el-input
                  clearable
                  v-model="form.mtsl"
                  placeholder="请输入重量"
                />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="15">
            <el-col :sm="8">
              <el-form-item label="工厂:" prop="gc">
                <scgc-select v-model="form.gc"></scgc-select>
              </el-form-item>
            </el-col>

            <el-col :sm="8">
              <el-form-item label="备注:" prop="bz">
                <el-input
                  clearable
                  v-model="form.bz"
                  placeholder="请输入备注"
                />
              </el-form-item>
            </el-col>

            <el-button type="primary" @click="zdzptj"> 提交 </el-button>
          </el-row>
          <!-- <el-row>
            <el-col :sm="5">
              <el-form-item label="编号:" prop="cpbh">
                <el-input clearable v-model="form.cpbh" placeholder="请输入编号" />
              </el-form-item>
            </el-col>

            <el-button type="primary" @click="zdzptj">
                查询
              </el-button> 
          </el-row> -->
        </el-form>
        <!-- 数据表格 -->
        <ele-pro-table
          ref="table"
          row-key="cpbh"
          :columns="columns"
          :datasource="datasource"
          default-expand-all
          :need-page="false"
          @done="onDone"
          :parse-data="parseData"
        >
          <template slot="action2" slot-scope="{ row }">
            <el-switch
              v-model="row.status"
              active-value="ENABLE"
              inactive-value="DISABLE"
              active-text="启用"
              inactive-text="禁用"
              @change="StatusChange(row.status, row.cpbh)"
            />
          </template>

          <!-- 操作列 -->
          <template slot="action" slot-scope="{ row }">
            <el-link
              type="primary"
              :underline="false"
              icon="el-icon-plus"
              @click="openEdit(null, row.cpbh)"
              v-permission="'base:wzlb:add'"
              >修改需求入库数量</el-link
            >

            <el-popconfirm
              class="ele-action"
              title="确定要删除此物料编号吗？"
              @confirm="remove(row)"
            >
              <el-link
                type="danger"
                slot="reference"
                :underline="false"
                v-permission="'base:goods:delete'"
                icon="el-icon-delete"
                >删除</el-link
              >
            </el-popconfirm>
          </template>
        </ele-pro-table>
      </el-card>
    </div>
    <wzlb-edit
      :data="current"
      :parent-id="parentId"
      :menu-list="menuList"
      :visible.sync="showEdit"
      @done="reload"
    />
  </div>
</template>

<script>
  import WzlbEdit from './components/wzlb-edit';
  import crkkSelect from '@/skcomponents/crkk-select.vue';
  import cpxxSelect from '@/skcomponents/cpxx-select.vue';
  import 'splitpanes/dist/splitpanes.css';
  import { listSqlData } from '@/api/common/simpleData';
  import { zdzpsz, ChangeStatus, removeZdzpXx } from '@/api/cprkgl/cprkgl';
  import ScgcSelect from '@/skcomponents/scgc-select';
  import { im } from 'mathjs';
  // import { yellow } from '@ant-design/colors'
  export default {
    name: 'split_pane_page',
    components: { crkkSelect, cpxxSelect, ScgcSelect, WzlbEdit },
    created() {},
    props: {},
    data() {
      return {
        // 表格列配置
        isUpdate: true,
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
            prop: 'cpbh',
            label: '物料编号',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'cpmc',
            label: '产品名称',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'lpxx',
            label: '产品批号',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'xqsl',
            label: '需求入库重量',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'mtsl',
            label: '每托重量',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'yrksl',
            label: '已入库重量',
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'action1'
          },
          {
            prop: 'wrksl',
            label: '未入库重量',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'gc',
            label: '工厂',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'bz',
            label: '备注',
            showOverflowTooltip: true,
            minWidth: 110
          },
          {
            prop: 'status',
            label: '状态',
            showOverflowTooltip: true,
            minWidth: 110,
            slot: 'action2'
          },
          {
            columnKey: 'action',
            label: '操作',
            width: 190,
            align: 'center',
            resizable: false,
            slot: 'action'
          }
        ],
        rules: {
          lpxx: [
            {
              required: true,
              message: '请输入',
              trigger: 'blur'
            }
          ],
          bz: [
            {
              required: false,
              message: '请输入',
              trigger: 'blur'
            }
          ],
          cpbh: [
            {
              required: true,
              trigger: 'blur'
            }
          ],
          gc: [
            {
              required: false,
              trigger: 'blur'
            }
          ],
          xqsl: [
            {
              required: true,
              message: '请输入',
              trigger: 'blur'
            }
          ],
          mtsl: [
            {
              required: true,
              message: '请输入',
              trigger: 'blur'
            }
          ]
        },
        defaultFilter: '',
        form: {
          cpbh: undefined,
          lpxx: undefined,
          bz: undefined,
          gc: undefined,
          xqsl: undefined,
          mtsl: undefined
        },
        showEdit: false,
        // 全部菜单数据
        menuList: [],
        loading: false,
        // 当前编辑数据
        current: null,
        // 上级菜单id
        parentId: null
      };
    },
    methods: {
      datasource() {
        let sql =
          'select zdzpbh as cpbh,lpxx,gc,bz,zdzpmc as cpmc,xqsl,yrksl,wrksl,status,mtsl from zdzpsz';
        return listSqlData({ sql });
      },

      /* 刷新表格 */
      reload(form) {
        this.$refs.table.reload({ form: form });
      },

      zdzptj(form) {
        console.log('进入zdzp发送方法');
        this.$refs['form'].validate((valid) => {
          if (valid) {
            zdzpsz(this.form)
              .then((res) => {
                this.loading = false;
                this.$message({ type: 'success', message: res });
                this.reload();
                this.$refs.form.resetFields();
                this.formd = Object.assign(
                  this.form,
                  this.$options.data().form
                );
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
              });
          } else {
            this.$message.warning('已存在该物料编号提前量设置');
          }
        });
      },

      StatusChange(status, cpbh) {
        ChangeStatus({ status: status, cpbh: cpbh })
          .then((res) => {
            this.loading = false;
            this.$message({ type: 'success', message: res });
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },
      /* 数据转为树形结构 */
      parseData(data) {
        return this.$util.toTreeData({
          data: data,
          idField: 'cpbh'
          // parentIdField: 'gsdl'
        });
      },
      /* 表格渲染完成回调 */
      onDone({ data }) {
        // if (!this.menuList.length)
        // {
        //   this.menuList = data;
        // }
        this.menuList = data;
      },
      setMXcpxx(value) {
        if (value != null) {
          this.form.cpbh = value.cpbh;
          this.form.cpmc = value.cpmc;
          this.form.cpgg1 = value.cpgg1;
          this.form.jldw = value.jldw;
          this.form.jzl = value.jzl;
          this.form.wzlb = value.wzlb;
        } else {
          this.form.cpbh = undefined;
          this.form.cpmc = undefined;
          this.form.cpgg1 = undefined;
          this.form.jldw = undefined;
          this.form.jzl = undefined;
          this.form.wzlb = undefined;
        }
      },
      /* 显示编辑 */
      openEdit(row, parentId) {
        this.current = row;
        this.parentId = parentId;
        this.showEdit = true;
        this.isUpdate = true;
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        removeZdzpXx({ cpbh: row.cpbh })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      }
    }
  };
</script>
<style lang="scss">
  .splitpanes {
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  }

  .splitpanes--vertical > .splitpanes__splitter {
    min-width: 3px;
    background: linear-gradient(90deg, #ccc, #111);
  }

  .splitpanes--horizontal > .splitpanes__splitter {
    min-height: 3px;
    background: linear-gradient(45deg, #ccc, #111);
    //  background-image: linear-gradient(to bottom right, red , yellow);
  }

  .contentrkMain tr.current-row > td {
    background-color: #00ff7f !important;
  }
</style>

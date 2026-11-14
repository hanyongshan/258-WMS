<template>
  <div class="ele-body">
    <el-card shadow="never">
      <!-- 搜索表单 -->
      <el-form
        :model="form"
        label-width="77px"
        class="ele-form-search"
        @submit.native.prevent
      >
        <el-row :gutter="5">
          <el-col :md="4">
            <el-form-item label="业务代码:">
              <el-input clearable v-model="form.ywdm" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="操作代码:">
              <el-input clearable v-model="form.czdm" placeholder="请输入" />
            </el-form-item>
          </el-col>
          <el-col :md="4">
            <el-form-item label="参数个数:">
              <el-input
                clearable
                v-model="form.csgs"
                placeholder="请输入"
                @change="updateTabe"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="5">
          <el-col :md="8">
            <el-button-group>
              <el-button @click="postService()" type="primary" size="small"
                >调用
                <i class="el-icon-upload el-icon--right"></i>
              </el-button>
              <el-button
                @click="setNull()"
                size="small"
                type="primary"
                icon="el-icon-delete"
                >重置
              </el-button>
            </el-button-group>
          </el-col>
        </el-row>
      </el-form>
      <el-table
        :data="datasource"
        border
        style="width: 50%;"
        height="calc(100vh - 261px)"
        :header-cell-style="{
          background: '#F5F5F5',
          textAlign: 'center',
          color: '#8B8682'
        }"
      >
        <el-table-column align="center" type="index" label="序号" width="50" />

        <!-- <el-table-column label="物料编号1" width="150" align="center">
            <template slot-scope="{ row, $index }">
              <el-input
                v-if="$index === editIndex"
                v-model="editRow.cpbh1"
                placeholder="请输入物料编号1"
                @focus="arrangeEdit()"
              />
              <span v-else>{{ row.cpbh1 }}</span>
            </template>
          </el-table-column> -->

        <el-table-column label="参数类型" align="center">
          <template slot-scope="{ row, $index }">
            <el-select
              clearable
              class="ele-block"
              v-model="editRow.lx"
              v-if="$index === editIndex"
              placeholder="请选择参数类型"
            >
              <el-option
                v-for="item in TypeList"
                :key="item.status"
                :label="item.name"
                :value="item.status"
              />
            </el-select>
            <span v-else>{{ row.lx }}</span>
          </template>
        </el-table-column>

        <el-table-column label="参数值" align="center">
          <template slot-scope="{ row, $index }">
            <el-input
              v-if="$index === editIndex"
              v-model="editRow.csz"
              placeholder="请输入参数值"
            />
            <span v-else>{{ row.csz }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="140px"
          align="center"
          :resizable="false"
        >
          <template slot-scope="{ row, $index }">
            <div v-if="$index === editIndex">
              <el-link
                @click="onSave(row, $index)"
                icon="el-icon-check"
                type="success"
                :underline="false"
                >保存
              </el-link>
              <el-link
                @click="onCancel(row, $index)"
                icon="el-icon-close"
                type="warning"
                :underline="false"
                >取消
              </el-link>
            </div>
            <div v-else>
              <el-link
                @click="onEdit(row, $index)"
                icon="el-icon-edit"
                type="primary"
                :underline="false"
                >修改
              </el-link>
              <span class="ele-action">
                <el-popconfirm
                  title="确定要删除此物料吗？"
                  @confirm="onRemove(row, $index)"
                >
                  <el-link
                    slot="reference"
                    icon="el-icon-delete"
                    type="danger"
                    :underline="false"
                    >删除
                  </el-link>
                </el-popconfirm>
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <!-- 编辑弹窗 -->
  </div>
</template>

<script>
  import {
    listRkZl,
    removeRkdZls,
    finishRkdZls,
    finishRkdZl,
    removeRkdZl,
    postService
  } from '@/api/callserver';

  export default {
    name: 'TrayIn',
    components: {},
    data() {
      return {
        // 表格列配置
        columns: [
          {
          }
        ],
        // 表格搜索条件
        form: {},
        // 表格选中数据
        selection: [],
        // 当前编辑数据
        current: null,
        // 是否显示编辑弹窗
        showEdit: false,
        datasource: [],
        // tableData:[],
        page: {
          page: 1,
          limit: 15
        },
        total: null,
        editRow: { lx: 'String' },
        TypeList: [
          { status: 'String', name: 'String' },
          { status: 'Integer', name: 'Integer' }
        ],
        editIndex: null
      };
    },
    mounted() {
      // this.query();
    },
    methods: {
      /* 表格数据源 */
      /* 表格数据源 */
      /* 刷新表格 */
      query() {
        listRkZl({
          page: this.page.page,
          limit: this.page.limit,
          scsj: this.where.scsj,
          zt: this.where.zt,
          kwbh: this.where.kwbh,
          tpbh: this.where.tpbh
        })
          .then((res) => {
            console.log(res.data);
            this.datasource = res.data.list;
            this.total = res.data.count;
          })
          .catch((e) => {
            this.$message.error(e.message);
          });
      },

      /* 刷新表格 */
      reload() {
        this.query();
      },
      updateLx(row, index, lx) {
        console.log(row);
        console.log(index);
        console.log(lx);
        // var data={lx:lx,csz:row.csz};
        //   //根据索引更新表中的数据。
        //   console.log(data);
        //    console.log(this.datasource[index]);
        // this.datasource[index]=data;
        //  console.log(this.datasource[index]);
      },
      updateTabe() {
        this.datasource = [];
        for (let i = 0; i < parseFloat(this.form.csgs); i++) {
          var chosse = JSON.parse(JSON.stringify({ lx: 'String', csz: null }));
          console.log(chosse);
          if (this.datasource.length == 0) {
            this.datasource.splice(1, 0, chosse);
          } else {
            this.datasource.splice(this.datasource.length + 1, 0, chosse);
          }
        }
      },
      /* 重置搜索 */
      reset() {
        this.where = {};
        this.$nextTick(() => {
          this.reload();
        });
      },
      /* 显示编辑 */
      openEdit(val) {
        console.log(val);
        this.current = val;
        this.showEdit = true;
      },
      /* 修改行 */
      onEdit(row, index) {
        this.editIndex = index;
        this.editRow = Object.assign({}, row);
      },
      /* 删除行 */
      onRemove(row, index) {
        console.log(row);
        this.datasource.splice(index, 1);
        // 如果需要请求接口删除可以在这里写
      },
      /* 保存编辑 */
      onSave(row, index) {
        //this.list[index] = Object.assign({}, this.editRow, {__is_add: false});
        this.datasource[index] = this.editRow;
        this.editIndex = null;
        this.editRow = {};
        // 如果需要请求接口保存可以在这里写
      },
      /* 取消编辑 */
      onCancel(row, index) {
        console.log(row);
        if (row.__is_add) {
          this.datasource.splice(index, 1);
        }
        this.editIndex = null;
        this.editRow = {};
      },
      /* 删除 */
      remove(row) {
        const loading = this.$loading({ lock: true });
        removeRkdZl({ zlbh: row.zlbh })
          .then((res) => {
            loading.close();
            this.$message({ type: 'success', message: res });
            this.reload();
          })
          .catch((e) => {
            loading.close();
            this.$message.error(e.message);
          });
      },
      /* 批量删除 */
      removeBatch() {
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.$confirm('确定要删除选中的入库指令吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });
            removeRkdZls(this.selection.map((d) => d.zlbh))
              .then((message) => {
                loading.close();
                this.$message.success(message);
                this.reload();
              })
              .catch((e) => {
                loading.close();
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      },
      /* 批量删除 */
      finishBatch() {
        if (!this.selection.length) {
          this.$message.error('请至少选择一条数据');
          return;
        }
        this.$confirm('确定要标志完成选中的入库指令吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            const loading = this.$loading({ lock: true });
            finishRkdZls(this.selection.map((d) => d.zlbh))
              .then((message) => {
                loading.close();
                this.$message.success(message);
                this.reload();
              })
              .catch((e) => {
                loading.close();
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      },
      postService() {
        postService(
             Object.assign( this.form, {
              datasource:this.datasource
            })
        )
          .then((message) => {
            this.loading = false;
            this.$message.success(message);
            // this.updateVisible(false);
            //  this.query();
            // this.reload();
          })
          .catch((e) => {
            this.loading = false;
            this.$message.error(e.message);
          });
      },

      finishEdit(row) {
        this.$confirm('确定要手动完成吗?', '提示', {
          type: 'warning'
        })
          .then(() => {
            this.loading = true;
            finishRkdZl(row.zlbh)
              .then((msg) => {
                this.loading = false;
                this.$message.success(msg);
                // this.updateVisible(false);
                //  this.query();
                this.reload();
              })
              .catch((e) => {
                this.loading = false;
                this.$message.error(e.message);
              });
          })
          .catch(() => {});
      }
    }
  };
</script>

<style scoped></style>

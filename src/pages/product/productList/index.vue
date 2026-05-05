<template>
  <div>
    <Card :bordered="false" dis-hover>
      <Form ref="formValidate" :model="formValidate" :label-width="labelWidth" :label-position="labelPosition">
        <Row type="flex" :gutter="24">
          <Col>
            <FormItem :label="$t('平台商品分类')" label-for="cate_id">
              <el-cascader
                  :placeholder="$t('请选择平台商品分类')"
                  style="width:250px"
                  size="mini"
                  v-model="formValidate.cate_id"
                  :options="cateData"
                  :props="props"
                  @change="search"
                  filterable
                  clearable
              >
              </el-cascader>
            </FormItem>
          </Col>
          <Col v-if="product_category_status == 1">
            <FormItem :label="$t('门店商品分类')" label-for="cate_id">
              <el-cascader
                  :placeholder="$t('请选择门店商品分类')"
                  style="width:250px"
                  size="mini"
                  v-model="formValidate.store_cate_id"
                  :options="storeCateData"
                  :props="props"
                  @change="search"
                  filterable
                  clearable
              >
              </el-cascader>
            </FormItem>
          </Col>
          <Col>
            <FormItem :label="$t('商品展示')" label-for="show_type">
              <Select v-model="formValidate.show_type" style="width:250px" :placeholder="$t('请选择')" clearable @on-change="search">
                <Option :value="0">{{ $t('全部') }}</Option>
                <Option :value="1">{{ $t('移动端') }}</Option>
                <Option :value="2">{{ $t('收银台') }}</Option>
              </Select>
            </FormItem>
          </Col>
          <Col>
            <FormItem :label="$t('商品搜索')" label-for="store_name">
              <Input enter-button style="width:250px" :placeholder="$t('请输入商品名称,关键字,编号')" v-model="formValidate.store_name" />
            </FormItem>
          </Col>
          <Col>
            <div class="search" @click="search">{{ $t('搜索') }}</div>
          </Col>
          <Col>
            <div class="reset" @click="reset">{{ $t('重置') }}</div>
          </Col>
        </Row>
      </Form>
    </Card>
    <Card :bordered="false" dis-hover class="mt15 tablebox">
      <div class="product_tabs tabbox">
        <Tabs v-model="formValidate.type" @on-click="onClickTab">
          <TabPane
              v-for="(item, index) in headerList"
              :key="index"
              :label="`${$t(item.name)} (${(item.count)})`"
              :name="item.type.toString()"
          />
        </Tabs>
      </div>
      <div class="table mt20">
        <!--<div class="reset mb15" @click="setStock">同步库存</div>-->
        <router-link :to="routePre+'/product/edit_product'" v-if="product_status==1">
          <Button type="primary" class="bnt mr15">{{ $t('添加商品') }}</Button
          ></router-link>
        <Tooltip
            :content="$t('本页至少选中一项')"
            :disabled="!!checkUidList.length && isAll==0"
        >
          <Button
              class="bnt mr15"
              :disabled="!checkUidList.length && isAll==0"
              @click="onDismount"
              v-show="formValidate.type === '1'"
          >{{ $t('批量下架') }}</Button
          >
        </Tooltip>
        <Tooltip
            :content="$t('本页至少选中一项')"
            :disabled="!!checkUidList.length && isAll==0"
        >
          <Button
              class="bnt mr15"
              :disabled="!checkUidList.length && isAll==0"
              @click="onShelves"
              v-show="formValidate.type === '2'"
          >{{ $t('批量上架') }}</Button
          >
        </Tooltip>
        <Tooltip
            :content="$t('本页至少选中一项')"
            :disabled="!!checkUidList.length && isAll==0"
        >
          <Button
              class="bnt"
              :disabled="!checkUidList.length && isAll==0"
              @click="openBatch"
          >{{ $t('批量设置') }}</Button
          >
        </Tooltip>
        <vxe-table
            ref="xTable"
            class="mt25"
            :loading="loading"
            row-id="id"
            :checkbox-config="{reserve: true}"
            @checkbox-all="checkboxAll"
            @checkbox-change="checkboxItem"
            :data="orderList"
            :no-userFrom-text="$t('暂无数据')"
        >
          <vxe-column type="checkbox" width="100">
            <template #header>
              <div>
                <Dropdown transfer @on-click="allPages">
                  <a href="javascript:void(0)" class="acea-row row-middle">
                    <span>{{ $t('全选') }}({{isAll==1?(total-checkUidList.length):checkUidList.length}})</span>
                    <Icon type="ios-arrow-down"></Icon>
                  </a>
                  <template #list>
                    <DropdownMenu>
                      <DropdownItem name="0">{{ $t('当前页') }}</DropdownItem>
                      <DropdownItem name="1">{{ $t('所有页') }}</DropdownItem>
                    </DropdownMenu>
                  </template>
                </Dropdown>
              </div>
            </template>
          </vxe-column>
          <vxe-column field="id" :title="$t('商品ID')" width="70"></vxe-column>
          <vxe-column field="image" :title="$t('商品图')" width="70">
            <template v-slot="{ row }">
              <viewer>
                <div class="tabBox_img">
                  <img v-lazy="row.image" />
                </div>
              </viewer>
            </template>
          </vxe-column>
          <vxe-column field="store_name" :title="$t('商品名称')" min-width="250">
            <template v-slot="{ row }">
              <Tooltip
                  :transfer="true"
                  theme="dark"
                  max-width="300"
                  :delay="600"
                  :content="row.store_name"
              >
                <div class="line2">{{ row.store_name }}</div>
              </Tooltip>
            </template>
          </vxe-column>
          <vxe-column field="price" :title="$t('商品售价')" min-width="90"></vxe-column>
          <vxe-column field="branch_sales" :title="$t('销量')" min-width="90"></vxe-column>
          <vxe-column field="branch_stock" :title="$t('库存')" min-width="80"></vxe-column>
          <vxe-column field="sort" :title="$t('排序')" min-width="70"></vxe-column>
          <vxe-column field="state" :title="$t('状态')" width="120">
            <template v-slot="{ row }">
              <i-switch v-model="row.is_show" :value="row.is_show" :true-value="1" :false-value="0" :disabled="row.is_verify == 1? false:true"
                        @on-change="changeSwitch(row)" size="large" v-if="formValidate.type != 7">
                <span slot="open">{{ $t('上架') }}</span>
                <span slot="close">{{ $t('下架') }}</span>
              </i-switch>
              <div v-else>{{ row.is_del ? $t('已删除') : !row.is_show ? $t('已下架') : '' }}</div>
            </template>
          </vxe-column>
          <vxe-column field="refusal" :title="$t('拒绝原因')" min-width="150" v-if="formValidate.type == -1"></vxe-column>
          <vxe-column field="refusal" :title="$t('下架原因')" min-width="150" v-if="formValidate.type == -2"></vxe-column>
          <vxe-column field="action" :title="$t('操作')" align="center" min-width="150" fixed="right">
            <template #default="{ row, rowIndex }">
              <a @click="detail(row.id)">{{ $t('详情') }}</a>
              <Divider type="vertical" />
              <a @click="edit(row)" v-if="row.pid == 0">{{ $t('编辑') }}</a>
              <Divider type="vertical" v-if="row.pid == 0" />
              <template>
                <Dropdown :transfer="true" @on-click="changeMenu(row, $event, rowIndex)">
                  <a href="javascript:void(0)" class="acea-row row-middle">
                    <span>{{ $t('更多') }}</span>
                    <Icon type="ios-arrow-down"></Icon>
                  </a>
                  <DropdownMenu slot="list">
                    <DropdownItem name="1">{{ $t('查看评论') }}</DropdownItem>
                    <DropdownItem name="2" v-if="!openErp">{{ $t('库存管理') }}</DropdownItem>
                    <DropdownItem name="3" v-if="row.pid == 0">{{row.is_del ? $t('恢复') : $t('删除') }}</DropdownItem>
                    <DropdownItem name="4">{{ $t('复制') }}</DropdownItem>
                    <DropdownItem name="5" v-if="product_category_status == 1">{{ $t('分类') }}</DropdownItem>
                    <DropdownItem name="6" v-if="formValidate.type == 6">{{ $t('删除') }}</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </template>
            </template>
          </vxe-column>
        </vxe-table>
<!--        <vxe-pager class="mt20" border size="medium" :page-size="formValidate.limit" :current-page="formValidate.page" :total="total"-->
<!--                   :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']" @page-change="pageChange">-->
<!--        </vxe-pager>-->
        <div class="acea-row row-right page">
          <Page :total="total" :current="formValidate.page" show-elevator show-total @on-change="pageChange"
                :page-size="formValidate.limit"/>
        </div>
      </div>
    </Card>
    <stockEdit ref="stock" @stockChange="stockChange"></stockEdit>
    <productDetails :visible.sync="detailsVisible" :product-id="productId" @saved="getList"></productDetails>
    <batchSet ref="batch" :checkUidList="checkUidList" :isAll="isAll" :formValidate="formValidate"></batchSet>
    <Modal
        v-model="modal1"
        :title="$t('门店商品分类')">
        <Form :model="formItem" :label-width="120">
          <FormItem :label="$t('门店商品分类')">
              <el-cascader
                  :placeholder="$t('请选择门店商品分类')"
                  v-width="'100%'"
                  size="mini"
                  v-model="formItem.store_cate_id"
                  :options="storeCateData"
                  :props="props"
                  filterable
                  clearable>
              </el-cascader>
          </FormItem>
        </Form>
        <div slot="footer">
          <Button @click="closeProductCate">{{$t("取消")}}</Button>
          <Button type="primary" @click="submitProductCate">{{$t("确定")}}</Button>
        </div>
    </Modal>
  </div>
</template>

<script>
import Setting from "@/setting";
import { mapState } from "vuex";
import goodsDetail from "../components/goods_detail.vue";
import stockEdit from "../components/stockEdit.vue";
import productDetails from '../components/productDetails.vue';
import batchSet from '../components/batchSet.vue';
import {
  productListInfo,
  productHeaderInfo,
  cascaderList,
  setShowApi,
  synchStocks,
  productShowApi,
  productUnshowApi,
  productCategory,
  setProductCate
} from "@/api/product.js";
import { erpConfig } from "@/api/erp";
export default {
  name: "index",
  components: {
    goodsDetail,
    stockEdit,
    productDetails,
    batchSet
  },
  data() {
    return {
      routePre:Setting.routePre,
      openErp:false,
      goodsId: "",
      headerList: [],
      total: 0,
      loading: false,
      orderList: [],
      formValidate: {
		show_type: '',
        store_name: "",
        cate_id: "",
        type: "1",
        page: 1,
        limit: 15,
        store_cate_id: "",
      },
      // datanew: [],
      // dataid: [],
      product_status:1,
      detailsVisible: false,
      productId: 0,
      isAll: 0,
      isCheckBox: false,
      checkUidList:[],
      isLabel:0,
      cateData: [],
      storeCateData: [],
      modal1: false,
      formItem: {
        store_cate_id: []
      },
      props: { emitPath: false, multiple: true, checkStrictly: true },
      currentProduct: {},
      product_category_status: 0
    };
  },
  watch: {
    $route() {
      if (this.$route.fullPath === `${this.routePre}/product/index?type=5`) {
        this.getPath();
      }
    },
  },
  computed: {
    ...mapState("store/layout", ["isMobile"]),
    labelWidth() {
      return this.isMobile ? undefined : 120;
    },
    labelPosition() {
      return this.isMobile ? "top" : "right";
    },
  },
  mounted() {
    this.product_category_status = localStorage.getItem('product_category_status') || 0;
    this.goodsCategory(0);
    this.goodsCategory(1);
    this.getHeader();
    this.getErpConfig();
  },
  methods: {
	changeMenu(row, name, rowIndex){
		switch (name) {
		  case "1":
		    this.reply(row.id);
		    break;
		  case "2":
		    this.stockControl(row);
		    break;
		  case "3":
		    this.del(row,rowIndex);
		    break;
		  case "4":
		    this.copy(row);
		    break;
		  case "5":
		    this.openProductCate(row);
		    break;
		  case "6":
		    this.trueDel(row, this.$t('删除商品'), rowIndex);
		    break;
		}
	},
    //批量设置
    openBatch() {
      this.isLabel = 0;
	  this.$refs.batch.checkUidList = this.checkUidList;
	  this.$refs.batch.isAll = this.isAll;
	  this.$refs.batch.formValidate = this.formValidate;
      this.$refs.batch.batchModal = true;
    },
    checkboxItem(e){
      let id = parseInt(e.rowid);
      let index = this.checkUidList.indexOf(id);
      if(index !== -1){
        this.checkUidList = this.checkUidList.filter((item)=> item !== id);
      }else{
        this.checkUidList.push(id);
      }
    },
    checkboxAll(){
      // 获取选中当前值
      let obj2 = this.$refs.xTable.getCheckboxRecords(true);
      // 获取之前选中值
      let obj = this.$refs.xTable.getCheckboxReserveRecords(true);
	  if(this.isAll == 0 && this.checkUidList.length <= obj.length && !this.isCheckBox){
		  obj = [];
	  }
      obj = obj.concat(obj2);
      let ids = [];
      obj.forEach((item)=>{
        ids.push(parseInt(item.id))
      })
      this.checkUidList = ids;
      if(!obj2.length){
        this.isCheckBox = false;
      }
    },
    allPages(e){
      this.isAll = e;
      if(e==0){
        this.$refs.xTable.toggleAllCheckboxRow();
        // this.checkboxAll();
      }else{
        if(!this.isCheckBox){
          this.$refs.xTable.setAllCheckboxRow(true);
          this.isCheckBox = true;
          this.isAll = 1;
        }else{
          this.$refs.xTable.setAllCheckboxRow(false);
          this.isCheckBox = false;
          this.isAll = 0;
        }
        this.checkUidList = []
      }
    },
	allReset(){
		this.isAll = 0;
		this.isCheckBox = false;
		this.$refs.xTable.setAllCheckboxRow(false);
		this.checkUidList = [];
	},
    // 批量上架
    onShelves() {
      if (this.isAll != 1 && this.checkUidList.length === 0) {
        this.$Message.warning(this.$t("请选择要上架的商品"));
      } else {
        let data = {
          all: this.isAll,
          ids: this.checkUidList
        };
        if (this.isAll == 1) {
          data.where = {
            cate_id: this.formValidate.cate_id,
            store_name: this.formValidate.store_name,
			show_type: this.formValidate.show_type,
            type: this.formValidate.type,
          };
        }
        productShowApi(data)
            .then((res) => {
              this.$Message.success(res.msg);
              this.getHeader();
			  this.allReset();
            })
            .catch((res) => {
              this.$Message.error(res.msg);
            });
      }
    },
    // 批量下架
    onDismount() {
      if (this.isAll != 1 && this.checkUidList.length === 0) {
        this.$Message.warning(this.$t("请选择要下架的商品"));
      } else {
        let data = {
          all: this.isAll,
          ids:this.checkUidList
        };
        if (this.isAll == 1) {
          data.where = {
            cate_id: this.formValidate.cate_id,
            store_name: this.formValidate.store_name,
			show_type: this.formValidate.show_type,
            type: this.formValidate.type,
          };
        }
        productUnshowApi(data)
            .then((res) => {
              this.$Message.success(res.msg);
              this.getHeader();
			  this.allReset();
            })
            .catch((res) => {
              this.$Message.error(res.msg);
            });
      }
    },
    //erp配置
    getErpConfig(){
      erpConfig().then(res=>{
        this.openErp = res.data.open_erp;
        this.product_status = res.data.product_status;
      }).catch(err=>{
        this.$Message.error(err.msg);
      })
    },
    // setStock() {
    //   if (this.datanew.length == 0) {
    //     this.$Message.warning("请选择要同步的商品");
    //   } else {
    //     console.log(this.dataid);
    //     let a = [];
    //     a = this.dataid.join(",");
    //
    //     let ids = { ids: [] };
    //     ids.ids = this.dataid;
    //     this.$Modal.confirm({
    //       title: "同步库存",
    //       content: "<p>此操作会覆盖商品的库存数量，请谨慎使用！</p>",
    //       onOk: () => {
    //         synchStocks(ids).then((res) => {
    //           this.datanew = [];
    //           this.getList();
    //           this.$Message.success(res.msg);
    //         });
    //       },
    //       onCancel: () => {
    //         this.$Message.info("已取消");
    //       },
    //     });
    //   }
    // },
    stockChange(stock) {
      this.orderList.forEach((item) => {
        if (this.goodsId == item.id) {
          item.branch_stock = stock;
        }
      });
    },
    // 库存管理
    stockControl(row) {
      this.goodsId = row.id;
      this.$refs.stock.modals = true;
      this.$refs.stock.productAttrs(row);
    },
    //跳转刷新
    getPath() {
      this.formValidate.page = 1;
      this.formValidate.type = this.$route.query.type.toString();
      this.getList();
    },
    // 上下架
    changeSwitch(row) {
      setShowApi(row.id, row.is_show)
          .then((res) => {
            this.$Message.success(res.msg);
            this.getHeader();
			this.allReset();
          })
          .catch((res) => {
            this.$Message.error(res.msg);
          });
    },
    //获取列表
    getList() {
      this.loading = true;
      productListInfo(this.formValidate).then((res) => {
        this.orderList = res.data.list;
        this.total = res.data.count;
        this.loading = false;
        this.$nextTick(function(){
          if (this.isAll == 1) {
            if(this.isCheckBox){
              this.$refs.xTable.setAllCheckboxRow(true);
            }else{
              this.$refs.xTable.setAllCheckboxRow(false);
            }
          }else{
			let obj = this.$refs.xTable.getCheckboxReserveRecords(true);
            if(!this.checkUidList.length || this.checkUidList.length <= obj.length){
              this.$refs.xTable.setAllCheckboxRow(false);
            }
          }
        })
      }).catch((err)=>{
        this.loading = false;
        this.$Message.error(err.msg);
      })
    },
    //头部列表
    getHeader() {
      this.loading = true;
      productHeaderInfo(this.formValidate).then((res) => {
        this.headerList = res.data.list;
        if (this.$route.fullPath === `${Setting.routePre}/product/index?type=5`) {
          this.getPath();
        } else {
          this.getList();
        }
      });
    },
    // 商品分类；
    goodsCategory(type) {
      cascaderList(type)
          .then((res) => {
            if (type) {
              this.storeCateData = res.data;
            } else {
              this.cateData = res.data;
            }
          })
          .catch((res) => {
            this.$Message.error(res.msg);
          });
    },
    //详情
    detail(id) {
      // this.goodsId = id;
      // this.isProductBox = true;
      this.detailsVisible = true;
      this.productId = id;
    },
    // 编辑
    edit(row) {
      this.$router.push({ path: Setting.routePre+"/product/edit_product/" + row.id });
    },
    // 编辑
    reply(id) {
      this.$router.push({ path: Setting.routePre+'/product/product_reply?id=' + id });
    },
    // 删除
    del(row,num) {
      let delfromData = {
        title: row.is_del ? this.$t('恢复商品') : this.$t('移入回收站'),
        num: num,
        url: `product/product/${row.id}`,
        method: "DELETE",
        ids: "",
        tips:  row.is_del ? this.$t('确定恢复商品吗') : this.$t('确定移入回收站吗'),
      };
      this.$modalSure(delfromData)
          .then((res) => {
            this.$Message.success(res.msg);
            this.orderList.splice(num, 1);
            this.getHeader();
          })
          .catch((res) => {
            this.$Message.error(res.msg);
          });
    },
    // 复制
    copy(row) {
      this.$router.push({ path: `${Setting.routePre}/product/edit_product/`, query: { copy: row.id } });
    },
    //搜索
    search() {
	  console.log('454545');
      this.allReset();
      this.formValidate.page = 1;
      this.getHeader();
    },
    //重置
    reset() {
      this.formValidate.page = 1;
	  this.formValidate.show_type = '';
      this.formValidate.store_name = "";
      this.formValidate.cate_id = "";
      this.formValidate.store_cate_id = "";
      this.getHeader();
    },
    //切换头部列表
    onClickTab(e) {
      this.allReset();
      this.formValidate.type = e;
      this.formValidate.page = 1;
      this.getList();
	  this.getHeader();
    },
    //分页
    pageChange(page) {
      this.formValidate.page = page;
      this.getList();
    },
    // 真删除商品
    trueDel(row, tit, num) {
      let delfromData = {
        title: tit,
        num: num,
        url: `product/product/del/${row.id}`,
        method: "DELETE",
        ids: "",
        tips: this.$t('确定要删除商品吗'),
      };
      this.$modalSure(delfromData)
          .then((res) => {
            this.$Message.success(res.msg);
            this.orderList.splice(num, 1);
            this.getHeader();
            this.allReset();
          })
          .catch((res) => {
            this.$Message.error(res.msg);
          });
    },
    // 打开分类弹窗
    openProductCate(row) {
      this.currentProduct = row;
      this.formItem.store_cate_id = row.store_cate_id ? row.store_cate_id.split(',') : [];
      this.modal1 = true;
    },
    // 关闭分类弹窗
    closeProductCate() {
      this.currentProduct = {};
      this.modal1 = false;
    },
    // 保存修改的分类
    submitProductCate() {
      setProductCate(this.currentProduct.id, this.formItem).then(res => {
        this.$Message.success(res.msg);
        this.currentProduct = {};
        this.modal1 = false;
        this.getList();
      });
    }
  },
};
</script>

<style scoped lang="less">
/deep/.el-cascader {
	.el-input__inner {
	  font-size: 12px;
	  min-height: 32px !important;
	}
	.el-input{
		.el-icon-arrow-down{
			font-size: 12px;
			color: #000;
		}
	}
	.el-cascader__search-input{
		margin-left: 7px !important;
	}
}
/deep/.ivu-page-header,
/deep/.ivu-tabs-bar {
  margin-bottom: 0px !important;
  border-bottom: 1px solid #E9E9E9;
}

/deep/.ivu-card-body {
  // padding: 14px 20px 0 20px !important;
}


/deep/.ivu-tabs-nav {
  //height: 45px;
}

.bg {
  z-index: 100;
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
}

.box {
  padding: 20px;
  padding-bottom: 0px;
}

.tablebox {
  margin-top: 15px;
}

.btnbox {
  padding: 20px 0px 0px 30px;

  .btns {
    width: 99px;
    height: 32px;
    background: #1890ff;
    border-radius: 4px;
    text-align: center;
    line-height: 32px;
    color: #ffffff;
    cursor: pointer;
  }
}
.ivu-table {
  background-color: #182328;
  color: #fff;
}
.tabBox_img {
  width: 36px;
  height: 36px;
  border-radius: 4px;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
  }
}

.search {
  width: 86px;
  height: 32px;
  background: #1890ff;
  border-radius: 4px;
  text-align: center;
  line-height: 32px;
  font-size: 13px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #ffffff;
  cursor: pointer;
}

.reset {
  width: 86px;
  height: 32px;
  border-radius: 4px;
  border: 1px solid rgba(151, 151, 151, 0.36);
  text-align: center;
  line-height: 32px;
  font-size: 13px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  font-weight: 500;
  color: #515a6e;
  // background: #2D8CF0;

  cursor: pointer;
}
</style>

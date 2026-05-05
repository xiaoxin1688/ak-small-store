<template>
  <div>
    <Card :bordered="false" dis-hover class="ivu-mt mt15">
      <Form
          ref="pagination"
          :model="pagination"
          :label-width="labelWidth"
          :label-position="labelPosition"
          @submit.native.prevent
      >
        <Row type="flex" class="mt10">
          <Col class="ivu-text-left mr">
            <FormItem :label="$t('订单状态')">
              <Select
                  v-model="pagination.refund_type"
                  style="width: 250px"
                  clearable
                  @on-change="selectChange2(pagination.refund_type)"
              >
                <Option
                    v-for="item in num"
                    :key="item.value"
                    :value="item.value"
                >{{ item.name }}</Option>
              </Select>
            </FormItem>
          </Col>
          <Col class="ml15 mr">
            <FormItem :label="$t('退款时间')">
              <DatePicker
                  :editable="false"
                  @on-change="onchangeTime"
                  :value="timeVal"
                  format="yyyy/MM/dd"
                  type="daterange"
                  placement="bottom-start"
                  :placeholder="$t('自定义时间')"
                  style="width: 250px"
                  :options="options"
              ></DatePicker>
            </FormItem>
          </Col>
          <Col class="ivu-text-left mr">
            <FormItem :label="$t('售后原因')">
              <Select
                  v-model="refund_reason"
                  style="width: 250px"
                  clearable
                  @on-change="refundReasonChange"
              >
                <Option
                    v-for="(item, index) in refundReasonList"
                    :key="index"
                    :value="index"
                >{{ item }}</Option>
              </Select>
            </FormItem>
          </Col>
          <Col class="ivu-text-left ml15">
            <FormItem :label="$t('订单搜索')" label-for="title">
              <Input
                  enter-button
                  v-model="pagination.order_id"
                  :placeholder="$t('请输入订单号')"
                  style="width: 250px"
              />
              <Button
                  type="primary"
                  class="ml10 search"
                  @click="orderSearch"
              >{{$t('搜索')}}</Button>
            </FormItem>
          </Col>
        </Row>
      </Form>
    </Card>
    <Card :bordered="false" dis-hover class="ivu-mt mt15">
      <Table
          :columns="thead"
          :data="tbody"
          ref="table"
          class="mt10"
          :loading="loading"
          :no-data-text="$t('暂无数据')"
          :no-filtered-data-text="$t('暂无筛选结果')"
          highlight-row
      >
        <template slot-scope="{ row, index }" slot="order_id">
          <span v-text="row.order_id" style="display: block"></span>
          <span
              v-show="row.is_del === 1 && row.delete_time == null"
              style="color: #ed4014; display: block"
          >{{$t('用户已删除')}}</span>
        </template>
        <template slot-scope="{ row, index }" slot="user">
          <div>{{$t('用户名')}}：{{ row.nickname }}</div>
          <div>{{$t('用户ID')}}：{{ row.uid }}</div>
        </template>
        <template slot-scope="{ row }" slot="apply_type">
          <Tag color="blue" size="medium" v-if="row.apply_type == 1">{{$t('仅退款')}}</Tag>
          <Tag color="blue" size="medium" v-if="row.apply_type == 2">{{$t('退货退款(快递退回)')}}</Tag>
          <Tag color="blue" size="medium" v-if="row.apply_type == 3">{{$t('退货退款(到店退货)')}}</Tag>
          <Tag color="blue" size="medium" v-if="row.apply_type == 4">{{$t('商家主动退款')}}</Tag>
        </template>
        <template slot-scope="{ row }" slot="refund_type">
          <Tag color="blue" size="medium" v-if="[0, 1, 2].includes(row.refund_type)">{{$t('待处理')}}</Tag>
          <Tag color="red" size="medium" v-if="row.refund_type == 3">{{$t('拒绝退款')}}</Tag>
          <Tag color="blue" size="medium" v-if="row.refund_type == 4">{{$t('商品待退货')}}</Tag>
          <Tag color="blue" size="medium" v-if="row.refund_type == 5">{{$t('退货待收货')}}</Tag>
          <Tag color="green" size="medium" v-if="row.refund_type == 6">{{$t('已退款')}}</Tag>
        </template>
        <template slot-scope="{ row, index }" slot="nickname">
          <div>
            {{ row.uid ? row.nickname : $t('游客')
            }}<span style="color: #ed4014" v-if="row.delete_time != null">
          ({{$t('已注销')}})</span>
          </div>
        </template>
        <template slot-scope="{ row, index }" slot="info">
          <div class="tabBox" v-for="(val, i) in row._info" :key="i">
            <div class="tabBox_img" v-viewer>
              <img
                  v-lazy="
              val.cart_info.productInfo.attrInfo
                ? val.cart_info.productInfo.attrInfo.image
                : val.cart_info.productInfo.image
            "
              />
            </div>
            <span class="tabBox_tit"
            >{{ val.cart_info.productInfo.store_name + ' | '
              }}{{
                val.cart_info.productInfo.attrInfo
                    ? val.cart_info.productInfo.attrInfo.suk
                    : ''
              }}</span
            >
            <span class="tabBox_pice">{{
                $t('￥') + val.cart_info.truePrice + ' x ' + val.cart_info.cart_num
              }}</span>
          </div>
        </template>
        <template slot-scope="{ row, index }" slot="order_info">
          <div>{{$t('订单金额')}}：{{ $t('￥') }}{{ row.pay_price }}</div>
          <div>{{$t('付款方式')}}：{{ row.pay_type_name }}</div>
          <div>
            {{$t('订单状态')}}：<span v-html="row.status_name.status_name"></span>
          </div>
        </template>
      </Table>
      <div class="acea-row row-right page">
        <Page
            :total="total"
            :current="pagination.page"
            show-elevator
            show-total
            @on-change="pageChange"
            :page-size="pagination.limit"
        />
      </div>
    </Card>

    <!-- 编辑 退款 退积分 不退款-->
    <edit-from
      ref="edits"
      :FromData="FromData"
      @submitFail="submitFail"
    ></edit-from>
    <!-- 详情 -->
    <details-from
      ref="detailss"
      :orderDatalist="orderDatalist"
      :orderId="orderId"
      :rowActive="rowActive"
    ></details-from>
    <!-- 备注 -->
    <order-remark
      ref="remarks"
      remarkType="refund"
      :orderId="orderId"
      @submitFail="submitFail"
    ></order-remark>
    <!-- 记录 -->
    <order-record ref="record"></order-record>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import {
  orderRefundList,
  getDataInfo,
  getRefundDataInfo,
  getRefundFrom,
  getnoRefund,
  refundIntegral,
  getDistribution,
  getRefundOrderFrom,
  refundReason,
} from '@/api/order'
import editFrom from '@/components/from/from'
import detailsFrom from '../orderList/components/orderDetails'
import orderRemark from '../orderList/components/orderRemark'
import orderRecord from '../orderList/components/orderRecord'
export default {
  components: { editFrom, detailsFrom, orderRemark, orderRecord },
  data() {
    return {
      grid: {
        xl: 7,
        lg: 7,
        md: 12,
        sm: 24,
        xs: 24,
      },
      thead: [
        {
          title: this.$t('订单号'),
          align: 'center',
          slot: 'order_id',
          minWidth: 150,
        },
        {
          title: this.$t('用户信息'),
          slot: 'nickname',
          minWidth: 130,
        },
        {
          title: this.$t('商品信息'),
          slot: 'info',
          minWidth: 300,
        },
        {
          title: this.$t('实际支付'),
          key: 'pay_price',
          minWidth: 70,
        },
        {
          title: this.$t('发起退款时间'),
          key: 'add_time',
          minWidth: 100,
        },
        {
          title: this.$t('退款状态'),
          slot: 'refund_type',
          minWidth: 100,
        },
        {
          title: this.$t('退款信息'),
          slot: 'statusName',
          minWidth: 100,
        },
        {
          title: this.$t('退货信息'),
          slot: 'statusGoodName',
          minWidth: 100,
        },
        {
          title: this.$t('售后备注'),
          key: 'remark',
          minWidth: 80,
        },
        {
          title: this.$t('操作'),
          slot: 'action',
          // fixed: "right",
          minWidth: 150,
          align: 'center',
        },
      ],
      tbody: [],
      num: [],
      orderDatalist: null,
      loading: false,
      FromData: null,
      total: 0,
      orderId: 0,
      animal: 1,
      pagination: {
        page: 1,
        limit: 15,
        order_id: '',
        time: '',
        refund_type: 0,
      },
      options: {
        shortcuts: [
          {
            text: this.$t('今天'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                new Date(
                  new Date().getFullYear(),
                  new Date().getMonth(),
                  new Date().getDate()
                )
              )
              return [start, end]
            },
          },
          {
            text: this.$t('昨天'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                start.setTime(
                  new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() - 1
                  )
                )
              )
              end.setTime(
                end.setTime(
                  new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() - 1
                  )
                )
              )
              return [start, end]
            },
          },
          {
            text: this.$t('最近7天'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                start.setTime(
                  new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() - 6
                  )
                )
              )
              return [start, end]
            },
          },
          {
            text: this.$t('最近30天'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                start.setTime(
                  new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    new Date().getDate() - 29
                  )
                )
              )
              return [start, end]
            },
          },
		  {
		    text: this.$t("上月"),
		    value() {
		      const end = new Date();
		      const start = new Date();
		  	const day = new Date(start.getFullYear(), start.getMonth(), 0).getDate();
		      start.setTime(
		        start.setTime(
		          new Date(new Date().getFullYear(), new Date().getMonth()-1, 1)
		        )
		      );
		  	end.setTime(
		  	  end.setTime(
		  	    new Date(new Date().getFullYear(), new Date().getMonth()-1, day)
		  	  )
		  	);
		      return [start, end];
		    },
		  },
          {
            text: this.$t('本月'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                start.setTime(
                  new Date(new Date().getFullYear(), new Date().getMonth(), 1)
                )
              )
              return [start, end]
            },
          },
          {
            text: this.$t('本年'),
            value() {
              const end = new Date()
              const start = new Date()
              start.setTime(
                start.setTime(new Date(new Date().getFullYear(), 0, 1))
              )
              return [start, end]
            },
          },
        ],
      },
      timeVal: [],
      modal: false,
      qrcode: null,
      name: '',
      spin: false,
      rowActive: {},
      refundReasonList: [],
      refund_reason: -1,
    }
  },
  computed: {
    ...mapState('order', ['orderChartType']),
    // ...mapState("admin/layout", ["isMobile"]),
    labelWidth() {
      return this.isMobile ? undefined : 75
    },
    labelPosition() {
      return this.isMobile ? 'top' : 'right'
    },
  },
  created() {
    this.refundReason();
    this.getOrderList()
  },
  methods: {
    onchangeCode(e) {
      this.animal = e
      this.qrcodeShow()
    },
    // 具体日期搜索()；
    onchangeTime(e) {
      this.pagination.page = 1
      this.timeVal = e
      this.pagination.time = this.timeVal[0] ? this.timeVal.join('-') : ''
      this.getOrderList()
    },
    // 操作
    changeMenu(row, name) {
      this.orderId = row.id
      switch (name) {
        case '1':
          this.delfromData = {
            title: this.$t('修改立即支付'),
            url: `/order/pay_offline/${row.id}`,
            method: 'post',
            ids: '',
          }
          this.$modalSure(this.delfromData)
            .then((res) => {
              this.$Message.success(res.msg)
              this.getOrderList()
            })
            .catch((res) => {
              console.log(res)
              this.$Message.error(res.msg)
            })
          // this.modalTitleSs = '修改立即支付';
          break
        case '2':
          this.rowActive = row
          this.getData(row.id)
          break
        case '3':
          this.$refs.record.modals = true
          this.$refs.record.getList(row.store_order_id)
          break
        case '4':
          this.$refs.remarks.modals = true
          this.$refs.remarks.formValidate.remark = row.remark
          break
        case '5':
          this.getRefundData(row.id, row.refund_type)
          break
        case '55':
          this.getRefundGoodsData(row.id, row.refund_type)
          break
        case '6':
          this.getRefundIntegral(row.id)
          break
        case '7':
          this.getNoRefundData(row.id)
          break
        case '8':
          this.delfromData = {
            title: this.$t('修改确认收货'),
            url: `/order/take/${row.id}`,
            method: 'put',
            ids: '',
          }
          this.$modalSure(this.delfromData)
            .then((res) => {
              this.$Message.success(res.msg)
              this.getOrderList()
            })
            .catch((res) => {
              this.$Message.error(res.msg)
            })
          // this.modalTitleSs = '修改确认收货';
          break
        case '10':
          this.delfromData = {
            title: this.$t('立即打印订单'),
            info: this.$t('您确认打印此订单吗'),
            url: `/order/print/${row.id}`,
            method: 'get',
            ids: '',
          }
          this.$modalSure(this.delfromData)
            .then((res) => {
              this.$Message.success(res.msg)
              this.$emit('changeGetTabs')
              this.getOrderList()
            })
            .catch((res) => {
              console.log(res)
              this.$Message.error(res.msg)
            })
          break
        case '11':
          this.delfromData = {
            title: this.$t('立即打印电子面单'),
            info: this.$t('您确认打印此电子面单吗'),
            url: `/order/order_dump/${row.id}`,
            method: 'get',
            ids: '',
          }
          this.$modalSure(this.delfromData)
            .then((res) => {
              this.$Message.success(res.msg)
              this.getOrderList()
            })
            .catch((res) => {
              this.$Message.error(res.msg)
            })
          break
        default:
          this.delfromData = {
            title: this.$t('删除订单'),
            url: `/order/del/${row.id}`,
            method: 'DELETE',
            ids: '',
          }
          // this.modalTitleSs = '删除订单';
          this.delOrder(row, this.delfromData)
      }
    },
    // 获取退款表单数据
    getRefundData(id, refund_type) {
      if (refund_type == 2) {
        this.delfromData = {
          title: this.$t('立即退货'),
          url: `/refund/agree/${id}`,
          method: 'get',
        }
        this.$modalSure(this.delfromData)
          .then((res) => {
            this.$Message.success(res.msg)
            this.getOrderList()
            this.getData(this.orderId, 1)
          })
          .catch((res) => {
            this.$Message.error(res.msg)
          })
      } else {
        this.$modalForm(getRefundOrderFrom(id)).then(() => {
          this.getOrderList()
          this.getData(this.orderId, 1)
          this.$emit('changeGetTabs')
        })
      }
    },
    //同意退货
    getRefundGoodsData(id) {
      this.delfromData = {
        title: this.$t('是否立即退货'),
        url: `/refund/agree/${id}`,
        method: 'get',
      }
      this.$modalSure(this.delfromData)
          .then((res) => {
            this.$Message.success(res.msg)
            this.getOrderList()
            this.getData(this.orderId, 1)
          })
          .catch((res) => {
            this.$Message.error(res.msg)
          })
    },
    // 获取退积分表单数据
    getRefundIntegral(id) {
      refundIntegral(id)
        .then(async (res) => {
          this.FromData = res.data
          this.$refs.edits.modals = true
        })
        .catch((res) => {
          this.$Message.error(res.msg)
        })
    },

    // 获取详情表单数据
    getData(id, type) {
      getRefundDataInfo(id)
        .then(async (res) => {
          if (!type) {
            this.$refs.detailss.modals = true
          }
          this.$refs.detailss.activeName = 'detail'
          this.orderDatalist = res.data
          // if (this.orderDatalist.orderInfo.refund_reason_wap_img) {
          //   try {
          //     this.orderDatalist.orderInfo.refund_reason_wap_img = JSON.parse(
          //       this.orderDatalist.orderInfo.refund_reason_wap_img
          //     );
          //   } catch (e) {
          //     this.orderDatalist.orderInfo.refund_reason_wap_img = [];
          //   }
          // }
        })
        .catch((res) => {
          this.$Message.error(res.msg)
        })
    },
    // 删除单条订单
    delOrder(row, data) {
      if (row.is_del === 1) {
        this.$modalSure(data)
          .then((res) => {
            this.$Message.success(res.msg)
            this.getOrderList()
          })
          .catch((res) => {
            this.$Message.error(res.msg)
          })
      } else {
        const title = this.$t('错误')
        const content =
          '<p>'+this.$t('您选择的的订单存在用户未删除的订单')+'，'+this.$t('无法删除用户未删除的订单')+'！</p>'
        this.$Modal.error({
          title: title,
          content: content,
        })
      }
    },
    // 修改成功
    submitFail() {
      this.getOrderList()
      this.getData(this.orderId, 1)
    },
    // 订单选择状态
    selectChange2(tab) {
      this.pagination.page = 1
      this.pagination.refund_type = tab
      this.getOrderList(tab)
    },
    // 不退款表单数据
    getNoRefundData(id) {
      this.$modalForm(getnoRefund(id)).then(() => {
        this.getOrderList()
        this.getData(this.orderId, 1)
        this.$emit('changeGetTabs')
      })
    },
    // 订单列表
    getOrderList() {
      this.loading = true
      orderRefundList(this.pagination)
        .then((res) => {
          this.loading = false
          const { count, list, num } = res.data
          this.total = count
          this.tbody = list
          num.forEach((item, index) => {
     num[index]=( (Object.assign({}, item, { value: index })))

          })
          this.num = num
          list.forEach((item) => {
            if (item.id == this.orderId) {
              this.rowActive = item
            }
          })
        })
        .catch((err) => {
          this.loading = false
          this.$Message.error(err.msg)
        })
    },
    // 分页
    pageChange(index) {
      this.pagination.page = index
      this.getOrderList()
    },
    nameSearch() {
      this.pagination.page = 1
      this.getOrderList()
    },
    // 订单搜索
    orderSearch() {
      this.pagination.page = 1
      console.log(111)
      this.getOrderList()
    },
    // 配送信息表单数据
    delivery(row) {
      getDistribution(row.id)
        .then(async (res) => {
          this.FromData = res.data
          this.$refs.edits.modals = true
        })
        .catch((res) => {
          this.$Message.error(res.msg)
        })
    },
    // 获取退款原因列表
    refundReason() {
      refundReason().then(res => {
        const { data } = res;
        this.refundReasonList = data;
      });
    },
    // 退款原因改变事件处理函数
    refundReasonChange(value) {
      this.pagination.refund_reason = value === undefined ? "" : this.refundReasonList[value];
      this.pagination.page = 1;
      this.getOrderList();
    }
  },
}
</script>

<style lang="stylus" scoped>
	/deep/.ivu-select-selected-value {
	font-size: 12px !important;}
.code {
  position: relative;
}

.QRpic {
  width: 180px;
  height: 259px;

  img {
    width: 100%;
    height: 100%;
  }
}
.search {
width: 86px;
  height: 32px;
  }
.tabBox {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;

  .tabBox_img {
    width: 36px;
    height: 36px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .tabBox_tit {
    width: 60%;
    font-size: 12px !important;
    margin: 0 2px 0 10px;
    letter-spacing: 1px;
    padding: 5px 0;
    box-sizing: border-box;
  }
}

.pictrue-box {
  display: flex;
  align-item: center;
}

.pictrue {
  width: 25px;
  height: 25px;
}
</style>

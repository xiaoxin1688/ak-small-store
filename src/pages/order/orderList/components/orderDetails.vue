<template>
	<div>
		<Drawer :closable="false" width="1000" class-name="order_box" v-model="modals" :styles="{ padding: 0 }">
		    <div v-if="orderDatalist">
          <div class="head">
            <div class="full">
              <Icon :class="{ 'sale-after': orderDatalist.orderInfo._status._type === -1 }" custom="iconfont icondingdan" size="60"/>
              <div class="text">
                <div class="title">{{ orderData.pink_name || $t('售后订单') }}</div>
                <div>{{$t('订单编号')}}：{{ orderDatalist.orderInfo.order_id }}</div>
              </div>
              <div v-if="rowActive.delete_time == null">
                <Button v-if="orderData._status_new === 1 && orderData.paid === 0 && orderData.pay_type === 'offline'" @click="changeMenu('1')">{{$t('立即支付')}}</Button>
                <Button v-if="orderData._status_new == 1" @click="edit">{{$t('编辑')}}</Button>
                <Button v-if="(orderData._status_new === 2 || orderData._status_new === 8 || orderData.status === 4) && orderData.shipping_type === 3 && (orderData.pinkStatus === null || orderData.pinkStatus === 2)" @click="sendOrder">{{$t('发送货')}}</Button>
                <Button v-if="orderData._status_new === 4" @click="delivery">{{$t('配送信息')}}</Button>
                <Button v-if="orderData.shipping_type == 2 && (orderData.status == 0 || orderData.status == 5) && orderData.paid == 1 && orderData.refund_status === 0" @click="bindWrite">{{$t('立即核销')}}</Button>
<!--                <Button v-if="orderData._status_new >= 2" @click="changeMenu('10')">{{$t('小票打印')}}</Button>-->
                <Button v-if="orderData._status_new >= 3 && orderData.express_dump" @click="changeMenu('11')">{{$t('电子面单打印')}}</Button>
                <Button v-if="orderData.kuaidi_label" @click="changeMenu('13')">{{$t('快递面单打印')}}</Button>
                <Button
                    v-if="
                (orderData.apply_type == 1 || orderData.refund_type == 5 || (orderData.refund_type == 4 && orderData.apply_type == 3)) &&
                ![3, 6].includes(orderData.refund_type) &&
                (parseFloat(orderData.pay_price) > parseFloat(orderData.refunded_price) || orderData.pay_price == 0) &&
                !formType"
                    @click="changeMenu('5')"
                >{{$t('立即退款')}}
                </Button>
                <Button
                    v-if="
                [2, 3].includes(orderData.apply_type) && [0, 1, 2].includes(orderData.refund_type) &&
                !formType"
                    @click="changeMenu('55')"
                >{{$t('同意退货')}}
                </Button>
                <Button
                    :class="openErp ? 'on' : ''"
                    :disabled="openErp"
                    v-if="[0, 1, 2, 5].includes(orderData.refund_type) && !formType"
                    @click="changeMenu('7')"
                >{{$t('不退款')}}
                </Button>
                <Button v-if="!formType" @click="changeMenu('4')">{{$t('售后备注')}}</Button>
                <Button v-if="orderData.is_del == 1" @click="changeMenu('9')">{{$t('删除订单')}}</Button>
                <Dropdown @on-click="changeMenu" v-if="orderData._status_new !== 1 && formType">
                  <Button icon="ios-more"></Button>
                  <DropdownMenu slot="list">
                    <DropdownItem v-if="orderData._status_new !== 1 || (orderData._status_new === 3 && orderData.use_integral > 0 && orderData.use_integral >= orderData.back_integral)" name="4">{{$t('订单备注')}}</DropdownItem>
                    <DropdownItem v-if="(orderData.refund_type == 0 || orderData.refund_type == 1 || orderData.refund_type == 5) && orderData.paid == 1 && orderData.refund_status !== 2 && parseFloat(orderData.pay_price) > 0" name="5">{{$t('立即退款')}}</DropdownItem>
                    <DropdownItem v-if="orderData._status_new === 4" name="8">{{$t('已收货')}}</DropdownItem>
                    <DropdownItem v-if="orderData.paid" name="12">{{$t('打印配货单')}}</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
            <ul class="list">
              <li class="item">
                <div class="title">{{$t('订单状态')}}</div>
                <div v-if="!formType">
                  <div v-if="orderData.refund_type == 0 && orderData.apply_type == 1" class="value1">{{$t('仅退款')}}</div>
                  <div v-else-if="orderData.refund_type == 0 && (orderData.apply_type == 2 || orderData.apply_type == 3)" class="value1">{{$t('退货退款')}}</div>
                  <div v-else-if="orderData.refund_type == 3" class="value1">{{$t('拒绝退款')}}</div>
                  <div v-else-if="orderData.refund_type == 4" class="value1">{{$t('商品待退货')}}</div>
                  <div v-else-if="orderData.refund_type == 5" class="value1">{{$t('退货待收货')}}</div>
                  <div v-else-if="orderData.refund_type == 6" class="value2">{{$t('已退款')}}</div>
                </div>
                <div class="value1" v-else>
                  <span v-html="orderData.status_name.status_name"></span>
                  <span v-if="!orderData.is_all_refund && orderData.refund.length">,{{$t('部分退款中')}}</span>
                  <span v-if="orderData.is_all_refund && orderData.refund.length && orderData.refund_type != 6">,{{$t('退款中')}}</span>
                </div>
              </li>
              <li v-if="orderData.orderStatus" class="item">
                <div class="title">{{$t('主订单状态')}}</div>
                <div>{{ orderData.orderStatus._title }}</div>
              </li>
              <li class="item">
                <div class="title">{{$t('实际支付')}}</div>
                <div>{{$t('¥')}}{{ orderDatalist.orderInfo.paid > 0 ? orderDatalist.orderInfo.pay_price : 0 }}</div>
              </li>
              <li class="item" v-if="!formType">
                <div class="title">{{$t('退款件数')}}</div>
                <div>{{ orderDatalist.orderInfo.total_num || '-' }}</div>
              </li>
              <li class="item" v-else>
                <div class="title">{{$t('支付方式')}}</div>
                <div>{{ orderDatalist.orderInfo._status._payType || '-' }}</div>
              </li>
              <li class="item" v-if="!formType">
                <div class="title">{{$t('退款时间')}}</div>
                <div>{{ orderDatalist.orderInfo._refund_time || '-' }}</div>
              </li>
              <li class="item" v-else>
                <div class="title">{{$t('支付时间')}}</div>
                <div>{{ orderDatalist.orderInfo._pay_time || '-' }}</div>
              </li>
            </ul>
          </div>

          <Tabs v-model="activeName">
            <TabPane :label="$t('订单信息')" name="detail">
              <div class="section" v-if="!formType">
                <div class="title">{{$t('退款信息')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('退款原因')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_reason || '-' }}</div>
                  </li>
                  <li class="item" v-if="parseFloat(orderDatalist.orderInfo.refund_price)">
                    <div>{{$t('退款金额')}}：</div>
                    <div class="value">￥{{ parseFloat(orderDatalist.orderInfo.refunded_price) ? parseFloat(orderDatalist.orderInfo.refunded_price) : parseFloat(orderDatalist.orderInfo.refund_price) || 0 }}</div>
                  </li>
                  <li class="item" v-if="parseFloat(orderDatalist.orderInfo.back_integral)">
                    <div>{{$t('退回积分')}}：</div>
                    <div class="value">{{ parseFloat(orderDatalist.orderInfo.back_integral) || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('退款说明')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_explain || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('退款凭证')}}：</div>
                    <div class="value">
                      <div class="image" v-for="(img, i) in orderDatalist.orderInfo.refund_img" :key="i" v-viewer>
                        <img v-lazy="img">
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="section" v-if="!formType && orderDatalist.orderInfo.refund_express_name">
                <div class="title">{{$t('退货物流信息')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('物流公司')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_express_name || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('物流单号')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_express || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('联系电话')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_phone || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('退货说明')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.refund_goods_explain || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('退货凭证')}}：</div>
                    <div class="value">
                      <div class="image" v-for="(img, i) in orderDatalist.orderInfo.refund_goods_img" :key="i" v-viewer>
                        <img v-lazy="img">
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div class="section">
                <div class="title">{{$t('用户信息')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('用户昵称')}}：</div>
                    <div class="value">{{ orderDatalist.userInfo.uid ? orderDatalist.userInfo.nickname : $t('游客') }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('绑定电话')}}：</div>
                    <div class="value">{{ orderDatalist.userInfo.phone || '-' }}</div>
                  </li>
                </ul>
              </div>
              <div class="section">
                <div class="title">{{$t('收货信息')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('收货人')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.real_name || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('收货电话')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.user_phone || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('收货地址')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.user_address || '-' }}</div>
                  </li>
                </ul>
              </div>
              <div class="section" v-if="orderDatalist.orderInfo.mark">
                <div class="title">{{$t('买家备注')}}</div>
                <ul class="list">
                  <li class="item">
                    <div class="value">{{ orderDatalist.orderInfo.mark }}</div>
                  </li>
                </ul>
              </div>
              <div class="section" v-if="orderDatalist.orderInfo.remark">
                <div class="title">{{$t('订单备注')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('备注')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.remark || '-' }}</div>
                  </li>
                </ul>
              </div>
              <div v-if="orderDatalist.orderInfo.invoice" class="section">
                <div class="title">{{$t('发票信息')}}</div>
                <ul class="list">
                  <li class="item">
                    <div>{{$t('发票类型')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.invoice.type | invoiceType }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('抬头类型')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.invoice.header_type | invoiceHeaderType }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('发票抬头')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.invoice.name || '-' }}</div>
                  </li>
                  <li class="item">
                    <div>{{$t('税号')}}：</div>
                    <div class="value">{{ orderDatalist.orderInfo.invoice.duty_number || '-' }}</div>
                  </li>
                </ul>
              </div>
            </TabPane>
            <TabPane :label="$t('商品信息')" name="product">
              <Table :columns="columns1" :data="orderDatalist.orderInfo.cartInfo" border highlight-row>
                <template slot-scope="{ row }" slot="product">
                  <div class="product">
                    <div class="image" v-viewer>
                      <img v-lazy="row.productInfo.attrInfo ? row.productInfo.attrInfo.image : row.productInfo.image">
                    </div>
                    <div class="title">
                      <span class="font-color-red" v-if="row.is_gift">[{{$t('赠品')}}]</span>
                      {{ row.productInfo.store_name }} | {{ row.productInfo.attrInfo ? row.productInfo.attrInfo.suk : '' }}
                    </div>
                  </div>
                </template>
              </Table>
            </TabPane>

            <TabPane :label="$t('订单记录')" name="record">
		                <Table :columns="columns2" :data="recordData" border :loading="loading" :no-data-text="$t('暂无数据')" highlight-row   :no-filtered-data-text="$t('暂无筛选结果')"></Table>
		            </TabPane>
                <TabPane :label="$t('核销记录')" name="writeOff" v-if="orderDatalist.orderInfo.shipping_type == 2" :index="2">
                  <Table
                    :columns="writeOffColumns"
                    :data="writeOffData"
                    :no-data-text="$t('暂无数据')"
                    highlight-row
                    :no-filtered-data-text="$t('暂无筛选结果')"
                  >
                  <template slot-scope="{ row }" slot="product">
                    <div class="product ">
                      <div class="image" v-viewer>
                        <img v-lazy="row.image">
                      </div>
                    </div>
                  </template>
                  </Table>
                </TabPane>
		        </Tabs>
		    </div>
		</Drawer>
		<Modal v-model="modal2" scrollable :title="$t('物流查询')"  width="350" class="order_box2">
		    <div class="logistics acea-row row-top" v-if="orderDatalist">
		        <div class="logistics_img"><img src="../../../../assets/images/expressi.jpg"></div>
		        <div class="logistics_cent">
		            <span>{{$t('物流公司')}}：{{orderDatalist.orderInfo.delivery_name}}</span>
		            <span>{{$t('物流单号')}}：{{orderDatalist.orderInfo.delivery_id}}</span>
		        </div>
		    </div>
		    <div class="acea-row row-column-around trees-coadd">
		        <div class="scollhide">
		            <Timeline>
		                <TimelineItem v-for="(item,i) in result" :key="i">
		                    <p class="time" v-text="item.time"></p>
		                    <p class="content" v-text="item.status"></p>
		                </TimelineItem>
		            </Timeline>
		        </div>
		    </div>
		</Modal>
	</div>
</template>

<script>
    import { getExpress, getOrderRecord, writeoffRecords } from '@/api/order';
    export default {
        name: 'orderDetails',
        filters: {
            invoiceType: value => value == 1 ? '电子普通发票' : '纸质专用发票',
            invoiceHeaderType: value => value == 1 ? '个人' : '企业'
        },
        data () {
            return {
                modal2: false,
                modals: false,
                grid: {
                    xl: 8,
                    lg: 8,
                    md: 12,
                    sm: 24,
                    xs: 24
                },
                result: [],
                columns1: [
                    {
                      title: this.$t('商品编码'),
                      render: (h, params) => {
                        return h('div', params.row.productInfo.spec_type ? params.row.productInfo.attrInfo.code : params.row.productInfo.code);
                      },
                    },
                    {
                        title: this.$t('商品信息'),
                        slot: 'product',
                        align: 'center',
                        minWidth: 400
                    },
                    {
                        title: this.$t('价格'),
                        key: 'truePrice',
                        align: 'center'
                    },
                    {
                        title: this.$t('数量'),
                        key: 'cart_num',
                        align: 'center'
                    },
                    {
                        title: this.$t('小计'),
                        align: 'center',
                        render: (h, params) => {
							return h('div', params.row.truePrice * params.row.cart_num);
						}
                    }
                ],
                columns2: [
                    {
                        title: 'ID',
                        key: 'oid',
                        align: 'center',
                        minWidth: 40
                    },
                    {
                        title: this.$t('操作记录'),
                        key: 'change_message',
                        align: 'center',
                        minWidth: 280
                    },
                    {
                        title: this.$t('操作时间'),
                        key: 'change_time',
                        align: 'center',
                        minWidth: 100
                    }
                ],
                recordData: [],
								activeName:'detail',
								orderData:{},
                writeOffColumns: [
                  {
                    title: 'ID',
                    key: 'product_id',
                    minWidth: 40,
                  },
                  {
                    title:this.$t('图片'),
                    slot: 'product',
                    minWidth: 60,
                  },
                  {
                    title: this.$t('商品名称'),
                    key: 'store_name',
                    minWidth: 100,
                  },
                  {
                    title: this.$t('核销数'),
                    key: 'writeoff_num',
                    minWidth: 40,
                  },
                  {
                    title: this.$t('核销时间'),
                    key: 'add_time',
                    minWidth: 280,
                  },
                  {
                    title: this.$t('核销人员'),
                    key: 'staff_name',
                    minWidth: 100,
                  },
                ],
                writeOffData: [],
            }
        },
        props: {
            orderDatalist: Object,
            orderId: Number,
            rowActive: Object,
			formType: {
			  type: Number,
			  default: 0,
			}
        },
        watch: {
			orderDatalist (value) {
				console.log('dhfgdf',value.orderInfo)
				this.orderData = value.orderInfo;
				this.getList( !this.formType?value.orderInfo.store_order_id:value.orderInfo.id);
        // 如果是核销订单，则获取核销记录
        if (value.orderInfo.shipping_type == 2) {
          this.writeoffRecords();
        }
			}
		},
        methods: {
            openLogistics () {
				this.modal2 = true;
                this.getOrderData()
            },
            // 获取订单物流信息
            getOrderData () {
                getExpress(!this.formType?this.orderDatalist.orderInfo.store_order_id:this.orderDatalist.orderInfo.id).then(async res => {
                    this.result = res.data.result;
                }).catch(res => {
                    this.$Message.error(res.msg);
                })
            },
            getList (id) {
                let data = {
                    id: id,
                    datas: this.page
                }
                this.loading = true;
                getOrderRecord(data).then(async res => {
                    this.recordData = res.data;
                    this.loading = false;
                }).catch(res => {
                    this.loading = false;
                    this.$Message.error(res.msg);
                })
            },
            changeMenu (value) {
                this.$parent.changeMenu(this.rowActive, value);
            },
			edit(){
				this.$parent.edit(this.rowActive);
			},
            sendOrder () {
                this.$parent.sendOrder(this.rowActive);
            },
            delivery () {
                this.$parent.delivery(this.rowActive);
            },
            bindWrite () {
                this.$parent.bindWrite(this.rowActive);
            },
            // 获取订单核销记录
            writeoffRecords() {
              writeoffRecords(this.orderId).then(res => {
                this.writeOffData = res.data;
              })
            },
        },
        computed: {
        }
    }
</script>

<style scoped lang="stylus">
.order_box .section .item .txtVal{
  max-width 100px;
}
.ivu-description-list-title {
  margin-bottom: 16px;
  color: #17233d;
  font-weight: 500;
  font-size: 14px;
}
	.logisticsLook{
		font-size 13px;
		margin-left 10px;
		color #1890FF;
		cursor pointer;
	}
	.value{
		word-break:break-all
	}
	/deep/.ivu-icon-ios-more {
		font-size 20px;
	}
    .logistics
        align-items: center
        padding: 10px 0px
        .logistics_img
            width 45px
            height 45px
            margin-right: 12px
            img
             width 100%
             height 100%
        .logistics_cent
            span
              display block
              font-size 12px
    .trees-coadd
        width: 100%;
        height: 400px;
        border-radius: 4px;
        overflow: hidden;
        .scollhide
            width: 100%;
            height: 100%;
            overflow: auto;
            margin-left: 18px;
            padding: 10px 0 10px 0;
            box-sizing: border-box;
            .content
              font-size 12px
            .time
              font-size 12px
              color: #2d8cf0
.order_box2
   position absolute
   z-index 999999999
.order_box >>> .ivu-modal-header
   padding 30x 16px !important
.order_box >>> .ivu-card
    font-size 12px !important
.fontColor1 >>> .ivu-description-term
    color red !important
.fontColor1 >>> .ivu-description-detail
    color red !important
    padding-bottom 14px !important
.fontColor2 >>> .ivu-description-detail
    color #733AF9 !important
.order_box >>> .ivu-description-term
    padding-bottom 10px !important
.order_box >>> .ivu-description-detail
    padding-bottom 10px !important
.order_box >>> .ivu-modal-body
    padding: 0 !important
.fontColor3 >>> .ivu-description-term
    color #f1a417 !important
.fontColor3 >>> .ivu-description-detail
    color #f1a417 !important

.tabBoxPic
    width 50px
    height 50px
    display inline-block
    vertical-align top
    margin-right 6px
.tabBox_img
    width 100%
    height 100%
    border-radius:4px
    cursor pointer
    img
       width 100%
       height 100%
       padding 2px

>>> .order_box

    .head
        padding 30px 35px 25px

        .full
            display flex

            .iconfont
                color #1890FF

                &.sale-after {
                    color #90ADD5
                }

            .text
                align-self center
                flex 1
                min-width 0
                padding-left 12px
                border 0
                font-size 13px
                line-height 13px
                color #606266

                .title
                    margin-bottom 10px
                    font-weight 500
                    font-size 16px
                    line-height 16px
                    color rgba(0, 0, 0, 0.85)

            .ivu-btn
                margin-left 12px

                &:first-child
                    display inline-block
                    border-color #1890FF
                    margin-left 0
                    background-color #1890FF
                    color #FFFFFF

                &:nth-child(2)
                    display inline-block
                    border-color #19BE6B
                    background-color #19BE6B
                    color #FFFFFF

                &:nth-child(3)
                    display inline-block

                &:focus
                    box-shadow none

            .ivu-dropdown
                margin-left 12px

                &:nth-child(n+5)
                    display inline-block

                .ivu-btn
                    border-color #DCDEE2
                    background-color #FFFFFF
                    color #515A6E

        .list
            display flex
            margin-top 20px
            overflow hidden
            list-style none

            .item
                flex none
                width 200px
                font-size 14px
                line-height 14px
                color rgba(0, 0, 0, 0.85)

                .title
                    margin-bottom 12px
                    font-size 13px
                    line-height 13px
                    color #666666

                .value1
                    color #F56022

                .value2
                    color #1BBE6B

                .value3
                    color #1890FF

                .value4
                    color #6A7B9D

                .value5
                    color #F5222D

    .section
        padding 25px 0
        border-bottom 1px dashed #EEEEEE

        .title
            padding-left 10px
            border-left 3px solid #1890FF
            font-size 15px
            line-height 15px
            color #303133

        .list
            display flex
            flex-wrap wrap
            list-style none

        .item
            flex 0 0 calc(100% / 3)
            display flex
            margin-top 16px
            font-size 13px
			color #606266

            &:nth-child(3n+1)
                padding-right 20px

            &:nth-child(3n+2)
                padding-right 10px
                padding-left 10px

            &:nth-child(3n+3)
                padding-left 20px

        .value
            flex 1

            .image
                display inline-block
                width 40px
                height 40px
                margin 0 12px 12px 0
                vertical-align middle

            img
                width 100%
                height 100%

    .product
        display flex

        .image
            width 50px
            height 50px

        img
            width 100%
            height 100%
            border-radius 4px

        .title
            flex 1
            padding-left 13px
            text-align left

>>> .ivu-tabs
    color rgba(0, 0, 0, 0.85)

    .ivu-tabs-bar
        border-bottom 0
        margin-bottom 0
        background-color #F5F7FA

    .ivu-tabs-nav-container
        font-size 13px

    .ivu-tabs-nav-wrap
        margin-bottom 0

    .ivu-tabs-ink-bar
        display none

    .ivu-tabs-tab
        padding 7px 19px
        margin-right 0
        line-height 26px

    .ivu-tabs-tab-active
        background-color #FFFFFF
        color rgba(0, 0, 0, 0.85)

        &::before
            content ""
            position absolute
            top 0
            left 0
            width 100%
            height 2px
            background-color #1890FF

    .ivu-tabs-tabpane
        padding 25px 35px

        &:first-child
            padding 0 35px

>>> .ivu-table

	.ivu-table-header

		table
			border-top 0 !important

		th
			background-color #F7F7F7 !important
</style>

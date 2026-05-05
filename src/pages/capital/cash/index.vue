<template>
  <div>
    <Card :bordered="false" dis-hover class="ivu-mt box">
      <Form
          ref="formValidate"
          :model="formValidate"
          :label-width="labelWidth"
          :label-position="labelPosition"
          @submit.native.prevent
      >
        <Row>
          <Col class="mr">
            <FormItem :label="$t('创建时间')">
              <DatePicker
                  :editable="false"
                  :clearable="true"
                  @on-change="onchangeTime"
                  :value="timeVal"
                  format="yyyy/MM/dd"
                  type="datetimerange"
                  placement="bottom-start"
                  :placeholder="$t('自定义时间')"
                  style="width: 250px"
                  :options="options"
              >
              </DatePicker>
            </FormItem>
          </Col>
          <Col class="mr">
            <FormItem :label="$t('审核状态')">
              <Select
                  v-model="formValidate.status"
                  :placeholder="$t('请选择')"
                  clearable
                  element-id="status1"
                  @on-change="payStatus(formValidate.status)"
                  style="width: 250px"
              >
                <Option :value="item.val" v-for="(item, index) in fromLists.status" :key="index">{{ item.text }}</Option>
              </Select>
            </FormItem>
          </Col>
          <Col class="mr">
            <FormItem :label="$t('收款方式')">
              <Select v-model="formValidate.extract_type" :placeholder="$t('请选择')" style="width: 250px" clearable @on-change="searchs">
                <Option value="bank">{{ $t('银行卡') }}</Option>
<!--                <Option value="weixin">{{ $t('微信') }}</Option>-->
<!--                <Option value="alipay">{{ $t('支付宝') }}</Option>-->
              </Select>
            </FormItem>
          </Col>
          <Col>
            <FormItem :label="$t('转账状态')">
              <Select v-model="formValidate.pay_status" :placeholder="$t('请选择')" style="width: 250px" clearable @on-change="searchs">
                <Option value="0">{{ $t('未转账') }}</Option>
                <Option value="1">{{ $t('已转账') }}</Option>
              </Select>
            </FormItem>
          </Col>
        </Row>
      </Form>
    </Card>
    <cards-data :cardLists="cardLists" v-if="cardLists.length >= 0"></cards-data>
    <Card :bordered="false" dis-hover class="ive-mt">
      <div class="btnbox">
        <Button v-auth="['finance-storeExtract-cash']" type="primary" @click="add">{{ $t('申请提现') }}</Button>
      </div>
      <div class="table">
        <Table
            :columns="columns"
            :data="orderList"
            ref="table"
            class="mt25"
            :loading="loading"
            highlight-row
            :no-userFrom-text="$t('暂无数据')"
            :no-filtered-userFrom-text="$t('暂无筛选结果')"
        >
          <template slot-scope="{ row, index }" slot="action">
            <a @click="remark(row)">{{ $t('备注') }}</a>
          </template>
          <template slot-scope="{ row, index }" slot="extract_type">
            <span v-if="row.extract_type == 'bank'">{{ $t('银行卡') }}</span>
<!--            <span v-if="row.extract_type == 'weixin'">{{ $t('微信') }}</span>-->
<!--            <span v-if="row.extract_type == 'alipay'">{{ $t('支付宝') }}</span>-->
          </template>
          <template slot-scope="{ row, index }" slot="pay_status">
            <div v-if="row.pay_status == '0'">{{ $t('未转账') }}</div>
            <div v-if="row.pay_status == '1'">
              <div>{{ $t('已转账') }}</div>
              <div>{{ $t('转账说明') }}：{{ row.voucher_title }}</div>
            </div>
          </template>
        </Table>
      </div>
    </Card>
    <!-- 备注 -->
    <Modal
        v-model="modalmark"
        scrollable
        :title="$t('请修改内容')"
        class="order_box"
        :closable="false"
        :mask-closable="false"
    >
      <Form ref="remarks" :model="remarks" :label-width="80" @submit.native.prevent>
        <FormItem :label="$t('备注：')">
          <Input
              v-model="remarks.mark"
              maxlength="200"
              show-word-limit
              type="textarea"
              :placeholder="$t('请填写备注~')"
              style="width: 100%"
          />
        </FormItem>
      </Form>
      <div slot="footer">
        <Button type="primary" @click="putRemark()">{{ $t('提交') }}</Button>
        <Button @click="cancel()">{{ $t('取消') }}</Button>
      </div>
    </Modal>

    <!-- 申请提现 -->
    <Modal :title="$t('申请提现')" v-model="modal" :mask-closable="false" @on-cancel="cancelApply">
      <Form :model="formItem" :label-width="80">
        <FormItem :label="$t('提现类型：')">
          <RadioGroup v-model="formItem.type">
            <Radio :label="1">
              <Icon type="social-apple"></Icon>
              <span>{{$t("余额")}}</span>
            </Radio>
            <Radio :label="2">
              <Icon type="social-android"></Icon>
              <span>{{$t("佣金")}}</span>
            </Radio>
          </RadioGroup>
        </FormItem>
        <FormItem :label="$t('申请金额：')">
          <InputNumber v-model="formItem.money" :min="0" :placeholder="$t('请输入申请金额')"></InputNumber>
        </FormItem>
        <FormItem :label="$t('提现银行开户行')">
          <Input v-model="formItem.bank_address" readonly ></Input>
        </FormItem>
        <FormItem :label="$t('持卡人')">
          <Input v-model="formItem.bank_name" readonly ></Input>
        </FormItem>
        <FormItem :label="$t('银行卡号')">
          <Input v-model="formItem.bank_code" readonly ></Input>
        </FormItem>
        <FormItem :label="$t('ifsc')" v-show="SITE_NUM==='gsa'">
          <Input v-model="formItem.ifsc" readonly ></Input>
        </FormItem>
        <FormItem :label="$t('备注：')">
          <Input v-model="formItem.mark" type="textarea" :autosize="{ minRows: 2, maxRows: 5 }" :placeholder="$t('请输入备注')"></Input>
          <div class="tips">
            {{ $t('最高转账') }}{{ extractStatistics.extract_max_price }}{{ $t('元，最低转账') }}{{ extractStatistics.extract_min_price }}{{ $t('元') }}
          </div>
        </FormItem>
      </Form>
      <div slot="footer">
        <Button @click="cancelApply">{{ $t('取消') }}</Button>
        <Button type="primary" v-preventReClick @click="ok">{{ $t('确定') }}</Button>
      </div>
    </Modal>

  </div>

</template>


<script>
	import { mapState } from 'vuex';
  import {storeExtractInfo, storeExtractApi, storeExtractMarkApi, settingApi} from '@/api/capital'
	import cardsData from '../../../components/cards/cards.vue'
		import timeOptions from "@/utils/timeOptions2"
  import Setting from '@/setting';
	export default {
	  name: 'bill',
		components: {
		    cardsData,
		},
	    data () {
			return{
        SITE_NUM: Setting.SITE_NUM,
				modal: false,
				modalmark: false,
				formItem: {
          type: 1,
          bank_address:"",
          bank_code:"",
          bank_name:"",
          ifsc:"",
					money: 0,
					extract_type: 'bank',
					mark: ''
				},
        writeoffamount:0,
				remarkId: 0,
				remarks: {
					mark: ''
				},
				total: 0,
			    options:timeOptions,
				cardLists: [],
				extractStatistics: [],
				grid: {
				    xl: 7,
				    lg: 7,
				    md: 12,
				    sm: 24,
				    xs: 24
				},
				loading: false,
        columns: [
          {
            title: 'ID',
            key: 'id',
            width: 60
          },
          {
            title: this.$t('申请金额'),
            key: 'extract_price',
            minWidth: 80
          },
          {
            title: this.$t('申请时间'),
            key: 'add_time',
            minWidth: 150
          },
          {
            title: this.$t('收款方式'),
            slot: 'extract_type',
            minWidth: 80
          },
          {
            title: this.$t('收款信息'),
            slot: 'type',
            minWidth: 180
          },
          {
            title: this.$t('审核状态'),
            slot: 'status',
            minWidth: 120
          },
          {
            title: this.$t('转账状态'),
            slot: 'pay_status',
            minWidth: 180
          },
          {
            title: this.$t('管理员'),
            key: 'admin_name',
            minWidth: 80
          },
          {
            title: this.$t('备注'),
            key: 'store_mark',
            minWidth: 150
          },
          {
            title: this.$t('操作'),
            slot: 'action',
            fixed: 'right',
            minWidth: 120,
            align: 'center'
          }
        ],

        orderList:[],
				formValidate: {
					pay_status: '',
					extract_type: "",
					data: "",
					status: '',
					page: 1,
					limit: 15,
				},
				timeVal: [],
        fromList: {
          title: this.$t("选择时间"),
          custom: true,
          fromTxt: [
            { text: this.$t("全部"), val: "" },
            { text: this.$t("昨天"), val: "yesterday" },
            { text: this.$t("今天"), val: "today" },
            { text: this.$t("本周"), val: "week" },
            { text: this.$t("本月"), val: "month" },
            { text: this.$t("本季度"), val: "quarter" },
            { text: this.$t("本年"), val: "year" }
          ]
        },
        fromLists: {
          custom: true,
          status: [
            { text: this.$t("全部"), val: "" },
            { text: this.$t("待审核"), val: "0" },
            { text: this.$t("已通过"), val: "1" },
            { text: this.$t("未通过"), val: "-1" }
          ]
        }

      }
		},
		computed: {
			...mapState('store/layout', [
				'isMobile'
			]),
		  labelWidth() {
		    return this.isMobile ? undefined : 80;
		  },
		  labelPosition() {
		    return this.isMobile ? "top" : "left";
		  },
		},
	    mounted () {
			this.getList()
        this.getSettingApi()
		},
	    methods: {

      getSettingApi(){
        settingApi().then(res=>{

          this.formItem.bank_address = res.data.bank_address
          this.formItem.bank_name = res.data.bank_name
          this.formItem.bank_code = res.data.bank_code
          this.formItem.ifsc = res.data.ifsc
          this.writeoffamount = res.data.writeoffamount
        })

      },
			getList(){
				this.loading = true
				storeExtractInfo(this.formValidate).then(res=>{
					this.orderList = res.data.list.list
					this.total = res.data.list.count
					this.extractStatistics = res.data.extract_statistics;
          this.cardLists = [
            {
              col: 6,
              count: this.extractStatistics.unPayPrice,
              name: this.$t("待转账金额"),
              className: "md-basket",
            },
            {
              col: 6,
              count: this.extractStatistics.price,
              name: this.$t("待审核金额"),
              className: "md-cash",
            },
            {
              col: 6,
              count: this.extractStatistics.price_not,
              name: this.$t("可提现金额"),
              className: "ios-cash",
            },
            {
              col: 6,
              count: this.extractStatistics.paidPrice,
              name: this.$t("累计提现金额"),
              className: "ios-cash",
            },
            {
              col: 6,
              count: this.writeoffamount,
              name: this.$t("可提现核销佣金"),
              className: "ios-cash",
            },
          ];

          this.loading = false
				})
			},
			searchs(){
				this.formValidate.page = 1;
				this.getList()
			},
			// 选择时间
			selectChange(tab) {
			  this.formValidate.page = 1;
			  this.formValidate.data = tab;
			  this.timeVal = [];
			  this.getList();
			},
			//审核状态
			payStatus(tab){
				this.formValidate.page = 1;
				this.formValidate.status = tab
				this.getList();
			},
			// 具体日期
			onchangeTime(e) {
			  this.timeVal = e;
			  this.formValidate.data = this.timeVal.join("-");
			  this.formValidate.page = 1;
			  this.getList();
			},
			//分页
			pageChange(status) {
			  this.formValidate.page = status;
			  this.getList()
			},
			remark(data){
				this.remarkId = data.id
				this.remarks.mark = data.store_mark
				this.modalmark = true;
			},
			// 制空
			clear(){
				this.formItem = {
					money: 0,
					extract_type: 'bank',
					mark: ''
				};
				this.remarks.mark = '';
			},
			cancelApply(){
				this.modal = false;
				this.clear();
			},
			add(){
				this.modal = true;
			},
			//申请提现提交
			ok(){
				if(this.formItem.money == '' || this.formItem.money <1){
					return this.$Message.error(this.$t('提现金额不能小于1元'));
				}
				storeExtractApi(this.formItem).then(res=>{
					this.$Message.success(res.msg);
					this.modal = false;
					this.getList();
					this.clear();
				}).catch(err=>{
					this.$Message.error(err.msg);
				})
			},
			// 取消按钮
			cancel(){
				this.modalmark = false;
				this.clear();
			},
			//备注的提交
			putRemark(){
				storeExtractMarkApi(this.remarkId,this.remarks).then(res=>{
					this.$Message.success(res.msg)
					this.modalmark = false
					this.getList()
				}).catch(err=>{
					this.$Message.error(err.msg)
				})
			}
	    }
	}
</script>

<style scoped lang="less">
	/deep/.ivu-page-header,/deep/.ivu-tabs-bar{border-bottom: 1px solid #ffffff;}
	/deep/.ivu-card-body{padding: 0;}
	/deep/.ivu-tabs-nav{height: 45px;}
	// /deep/.ivu-col-span-xl-6{max-width: 20%;}
	/deep/.ivu-input-number{width: 150px !important;}
	/deep/.ivu-modal-body{padding: 16px 50px;}
	.box{padding: 20px;padding-bottom: 1px;}
	.btnbox{
		padding: 20px 0px 0px 30px;
		.btns{width: 99px;height: 32px;background: #1890FF;border-radius: 4px;text-align: center;line-height: 32px;color: #FFFFFF;cursor: pointer;}
	}
	.table{padding: 0px 30px 15px 30px;}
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
  /deep/.table .ivu-table th {
    padding: 8px 5px;
    &:nth-of-type(1) {
      padding: 8px 5px 8px 16px;
    }
  }
  .tips {
    display: inline-bolck;
    font-size: 12px;
    font-weight: 400;
    color: #999999;
    margin-top: 14px;
  }
</style>

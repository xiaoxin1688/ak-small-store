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
            <FormItem :label="this.$t('创建时间')">
              <DatePicker
                  :editable="false"
                  :clearable="true"
                  @on-change="onchangeTime"
                  :value="timeVal"
                  format="yyyy/MM/dd"
                  type="datetimerange"
                  placement="bottom-start"
                  :placeholder="this.$t('自定义时间')"
                  style="width: 200px"
                  :options="options"
              ></DatePicker>
            </FormItem>
          </Col>
          <Col class="mr">
            <FormItem :label="$t('选择店员')" label-for="status1">
              <Select
                  v-model="formValidate.staff_id"
                  :placeholder="$t('请选择')"
                  style="width: 200px"
                  clearable
                  element-id="status1"
                  @on-change="searchs"
              >
                <Option
                    :value="item.value"
                    v-for="(item, index) in staff"
                    :key="index"
                >{{ item.label }}</Option
                >
              </Select>
            </FormItem>
          </Col>
          <Col class="mr">
            <FormItem :label="$t('订单搜索')" label-for="status1">
              <Input
                  v-model="formValidate.keywork"
                  :placeholder="$t('请输入交易单号/交易人')"
                  class="input"
                  style="width: 200px"
              ></Input>
            </FormItem>
          </Col>
          <Col class="mr">
            <div class="search" @click="search">{{ $t('搜索') }}</div>
          </Col>
          <Col>
            <div class="reset" @click="reset">{{ $t('重置') }}</div>
          </Col>
        </Row>
      </Form>
    </Card>

    <Card :bordered="false" dis-hover class="ive-mt tablebox">
      <div class="btnbox"></div>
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
          <template slot-scope="{ row, index }" slot="number">
            <span v-if="row.pm == 0" class="colorgreen">- {{ row.number }}</span>
            <span v-if="row.pm == 1" class="colorred">+ {{ row.number }}</span>
          </template>
          <template slot-scope="{ row, index }" slot="user_nickname">
            <span>{{ row.uid ? row.user_nickname : $t('游客') }}</span>
          </template>
          <template slot-scope="{ row, index }" slot="action">
            <a @click="remark(row)">{{ $t('备注') }}</a>
          </template>
          <template slot-scope="{ row, index }" slot="mark">
            <Tooltip max-width="300" placement="bottom">
              <span class="line2">{{ row.mark }}</span>
              <p slot="content">{{ row.mark }}</p>
            </Tooltip>
          </template>
        </Table>
      </div>
      <div class="acea-row row-right page">
        <Page
            :total="total"
            :current="formValidate.page"
            show-elevator
            show-total
            @on-change="pageChange"
            :page-size="formValidate.limit"
        />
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
        <FormItem :label="$t('备注')">
          <Input
              v-model="remarks.mark"
              maxlength="200"
              show-word-limit
              type="textarea"
              :placeholder="$t('请填写备注')"
              style="width: 100%"
          />
        </FormItem>
      </Form>
      <div slot="footer">
        <Button type="primary" @click="putRemark">{{ $t('提交') }}</Button>
        <Button @click="cancel">{{ $t('取消') }}</Button>
      </div>
    </Modal>
  </div>
</template>


<script>
	import { mapState } from 'vuex';
	import {storeFinanceInfo, storeFinanceMarkApi, storeFinanceflowApi } from "@/api/capital"
		import timeOptions from "@/utils/timeOptions2"
	export default {
	    name: 'order',
	    data () {
			return{
				modalmark: false,
				remarks: {
					mark: ''
				},
				staff: [],
				total: 0,
				grid: {
				    xl: 7,
				    lg: 7,
				    md: 12,
				    sm: 24,
				    xs: 24
				},
				 options:timeOptions,
				loading: false,
        columns: [
          {
            title: this.$t('交易单号'),
            key: 'order_id',
            minWidth: 180
          },
          {
            title: this.$t('关联订单'),
            key: 'link_id',
            minWidth: 180
          },
          {
            title: this.$t('交易时间'),
            key: 'trade_time',
            minWidth: 150
          },
          {
            title: this.$t('交易金额'),
            slot: 'number',
            minWidth: 80
          },
          {
            title: this.$t('交易人'),
            slot: 'user_nickname',
            ellipsis: true,
            minWidth: 80
          },
          {
            title: this.$t('关联店员'),
            key: 'staff_name',
            minWidth: 80
          },
          {
            title: this.$t('交易类型'),
            key: 'type_name',
            minWidth: 80
          },
          {
            title: this.$t('支付方式'),
            key: 'pay_type_name',
            minWidth: 80
          },
          {
            title: this.$t('备注'),
            slot: 'mark',
            minWidth: 120
          },
          {
            title: this.$t('操作'),
            slot: 'action',
            fixed: 'right',
            minWidth: 80,
            align: 'center'
          }
        ],

        orderList:[],
				formValidate: {
				  staff_id: '',
				  keywork: "",
				  data: "",
				  page: 1,
				  limit: 20,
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
            { text: this.$t("本年"), val: "year" },
          ],
        },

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
			this.staffApi()
			// 本季度日期测试
			//   var theMonth = nowMonth + 1;
		},
	    methods: {
			getList(){
				this.loading = true
				storeFinanceInfo(this.formValidate).then(res=>{
					this.orderList = res.data.list
					this.total = res.data.count
					this.loading = false
				})
			},
			staffApi(){
				storeFinanceflowApi().then(res=>{
					this.staff = res.data
				})
			},
			searchs(){
				this.getList()
			},
			search(){
				this.formValidate.page = 1
				this.getList()
			},
			reset(){
				this.formValidate = {
				  staff_id: '',
				  keywork: "",
				  data: "",
				  page: 1,
				  limit: 15,
				}
				this.timeVal = [];
				this.getList()
			},
			// 选择时间
			selectChange(tab) {

			  this.formValidate.page = 1;
			  this.formValidate.data = tab;
			  this.timeVal = [];
			  this.getList();
			},
			// 具体日期
			onchangeTime(e) {
			console.log(e)
			  this.timeVal = e;
			  this.formValidate.data = this.timeVal[0] ? this.timeVal.join("-") : "";
			  this.formValidate.page = 1;
			  this.getList();
			},
			//分页
			pageChange(status) {
			  this.formValidate.page = status;
			  this.getList()
			},
			remark(e){
				this.remarkId = e.id
				this.remarks.mark = e.mark
				this.modalmark = true;
			},
			//备注的提交
			putRemark(){
				this.modalmark = false
				storeFinanceMarkApi(this.remarkId,this.remarks).then(res=>{
					this.$Message.success(res.msg)
					this.remarks = {mark: ''}
					this.modalmark = false
					this.getList()
				}).catch(err=>{
					this.$Message.error(err.msg)
					this.modalmark = false
				})
			},
			// 取消备注按钮
			cancel(){
				this.remarks = {mark: ''}
				this.modalmark = false
			}
	    },
	}
</script>

<style scoped lang="less">
	/deep/.ivu-page-header,/deep/.ivu-tabs-bar{border-bottom: 1px solid #ffffff;}
	/deep/.ivu-card-body{padding: 0;}
	/deep/.ivu-tabs-nav{height: 45px;}
	/deep/.ivu-form-label-left .ivu-form-item-label{text-align: right;}
	.page{padding-right: 30px;padding-bottom: 10px;}
	.box{padding: 20px;padding-bottom: 0px;}
	.tablebox{margin-top: 15px;padding-bottom: 10px;}
	.btnbox{
		padding: 20px 0px 0px 30px;
		.btns{width: 99px;height: 32px;background: #1890FF;border-radius: 4px;text-align: center;line-height: 32px;color: #FFFFFF;cursor: pointer;}
	}
	.table{padding: 0px 30px 15px 30px;}
	.colorred{color: #ff5722;}
	.colorgreen{color: #009688;}
	.search{
		width: 86px;
		height: 32px;
		background: #1890FF;
		border-radius: 4px;
		text-align: center;
		line-height: 32px;
		font-size: 13px;
		font-family: PingFangSC-Regular, PingFang SC;
		font-weight: 400;
		color: #FFFFFF;
		cursor: pointer;
	}
	.reset{
		width: 86px;
		height: 32px;
		border-radius: 4px;
		border: 1px solid rgba(151, 151, 151, 0.36);
		text-align: center;
		line-height: 32px;
		font-size: 13px;
		font-family: PingFangSC-Regular, PingFang SC;
		font-weight: 400;
		color: rgba(0, 0, 0, 0.85);
		cursor: pointer;
	}
  /deep/.table .ivu-table th {
    padding: 8px 5px;
    &:nth-of-type(1) {
      padding: 8px 5px 8px 16px;
    }
  }
</style>

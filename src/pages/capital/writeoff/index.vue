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
              style="width: 250px"
              :options="options">
          </DatePicker>
        </FormItem>
      </Form>
    </Card>

    <Card :bordered="false" dis-hover class="ive-mt tablebox">

      <div class="btnbox"></div>
      <div class="table">
        <Table :columns="columns" :data="orderList" ref="table" class="mt25"
               :loading="loading" highlight-row
               :no-userFrom-text="$t('暂无数据')"
               :no-filtered-userFrom-text="$t('暂无筛选结果')">
          <template slot-scope="{ row, index }" slot="income_num">
            <span style="color: #F5222D;">{{$t("￥")}}{{ row.income_num }}</span>
          </template>
          <template slot-scope="{ row, index }" slot="exp_num">
            <span style="color: #00C050;">{{$t("￥")}}{{ row.exp_num }}</span>
          </template>
          <template slot-scope="{ row, index }" slot="entry_num">
            <span>{{$t("￥")}}{{ row.entry_num }}</span>
          </template>
          <template slot-scope="{ row, index }" slot="action">
            <a @click="Info(row)">{{ this.$t('账单详情') }}</a>
            <Divider type="vertical"/>
            <a @click="download(row)">{{ this.$t('下载') }}</a>
          </template>
        </Table>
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
      </div>
    </Card>
    <commission-details ref="commission"></commission-details>
  </div>
</template>


<script>
	import exportExcel from "@/utils/newToExcel.js";
	import commissionDetails from "../components/commissionDetails";
  import {storeFfundRecordApi, exportfundRecordApi, storeWriteoffRecordApi} from '@/api/capital'
	import timeOptions from "@/utils/timeOptions2"
	export default {
	    name: 'bill',
		components:{
			commissionDetails
		},
	    data () {
			return{
				total:0,
				loading: false,
				tab: 'day',
				options:timeOptions,
        columns: [
          {
            title: 'ID',
            key: 'id',
            width: 60
          },
          {
            title: this.$t('门店id'),
            key: 'store_id',
            minWidth: 80
          },
          {
            title: this.$t('订单id'),
            key: 'oid',
            minWidth: 150
          },
          {
            title: this.$t('核销率'),
            key: 'writeoffrate',
            minWidth: 80
          },
          {
            title: this.$t('订单金额'),
            key: 'pay_price',
            minWidth: 80
          },
          {
            title: this.$t('返用金'),
            key: 'writeoff_price',
            minWidth: 80
          },
          {
            title: this.$t('核销时间'),
            key: 'addtime',
            minWidth: 80
          },
        ],

				orderList:[
					{id:"1",order_id:"200",pay_price:"200",status:1,phone:'13000000000',address:'100'}
				],
				formValidate: {
				  data: "",
				  page: 1,
				  limit: 20,
          startDate:'',
          endDate:"",
				},
				timeVal: [],
				fromList: {
				  title: "选择时间",
				  custom: true,
				  fromTxt: [
				    { text: "全部", val: "" },
				    { text: "昨天", val: "yesterday" },
				    { text: "今天", val: "today" },
				    { text: "本周", val: "week" },
				    { text: "本月", val: "month" },
				    { text: "本季度", val: "quarter" },
				    { text: "本年", val: "year" },
				  ],
				},
			}
		},
		computed: {
		  labelWidth() {
		    return this.isMobile ? undefined : 80;
		  },
		  labelPosition() {
		    return this.isMobile ? "top" : "left";
		  },
		},
	    mounted () {
			this.onClickTab(this.tab)

		},
	    methods: {
	        onClickTab (e) {
				this.tab = e
				this.getList()
	        },
			getList(){
				this.loading = true
				let data = {
					timeType:this.tab,
					data:this.formValidate.data,
          startDate:this.formValidate.startDate,
          endDate:this.formValidate.endDate,
					page:this.formValidate.page,
					limit:this.formValidate.limit,
				}
        storeWriteoffRecordApi(data).then(res=>{
					this.orderList = res.data.list
					this.loading = false
					this.total = res.data.count
				})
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
			  this.timeVal = e;
        this.formValidate.startDate =  this.timeVal[0];
        this.formValidate.endDate =  this.timeVal[1]
			  this.formValidate.data = this.timeVal[0] ? this.timeVal.join("-") : "";
			  this.formValidate.page = 1;
			  this.getList();
			},
			//分页
			pageChange(status) {
			  this.formValidate.page = status;
			  this.getList();
			},
			// 账单详情
			Info(row) {
			  this.$refs.commission.modals = true;
			  this.$refs.commission.getList(row.ids);
			},
			//下载
			async download(row) {
			  let [th, filekey, data, fileName] = [[], [], [], ''];
			  let excelData = {ids:row.ids,page:1};
			    let lebData = await this.getExcelData(excelData);
			    if (!fileName) fileName = lebData.filename;
			    if (!filekey.length) {
			      filekey = lebData.filekey;
			    }
			    if (!th.length) th = lebData.header;
				data = data.concat(lebData.export);
				exportExcel(th, filekey, fileName, data);
				return;
			},
			getExcelData(excelData) {
			  return new Promise((resolve, reject) => {
			    exportfundRecordApi(excelData).then((res) => {
			      return resolve(res.data);
			    });
			  });
			},
	    },
	}
</script>

<style scoped lang="less">
	/deep/.ivu-page-header,/deep/.ivu-tabs-bar{border-bottom: 1px solid #ffffff;}
	/deep/.ivu-card-body{padding: 0;}
	/deep/.ivu-tabs-nav{height: 45px;}
// 	.cardCon {
//   /deep/.ivu-card-body {
//     padding: 14px 20px 0 20px !important;
//   }

  /deep/.ivu-tabs-bar {
    margin-bottom: 0px !important;
    border-bottom: 1px solid #E9E9E9 !important;
  }
// }
	.tabbox{padding: 16px 20px 0px;}
	.box{padding: 20px;padding-bottom: 1px;}
	.tablebox{margin-top: 15px;padding-bottom: 10px;}
	.btnbox{
		padding: 20px 0px 0px 30px;
		.btns{width: 99px;height: 32px;background: #1890FF;border-radius: 4px;text-align: center;line-height: 32px;color: #FFFFFF;cursor: pointer;}
	}
	.table{padding: 0px 30px 15px 30px;}
  /deep/.table .ivu-table th {
    padding: 8px 5px;
    &:nth-of-type(1) {
      padding: 8px 5px 8px 16px;
    }
  }
</style>

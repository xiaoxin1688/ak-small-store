<template>
  <div>
    <Form
        ref="formValidate"
        inline
        :model="formValidate"
        :label-width="labelWidth"
        :label-position="labelPosition"
        @submit.native.prevent
    >
      <!-- <Row :gutter="24" type="flex">
        <Col span="24" class="ivu-text-left"> -->
      <FormItem :label="$t('搜索日期')">
        <!-- <RadioGroup
          v-model="formValidate.data"
          type="button"
          @on-change="selectChange(formValidate.data)"
          class="mr"
        >
          <Radio
            :label="item.val"
            v-for="(item, i) in fromList.fromTxt"
            :key="i"
            >{{ item.text }}</Radio
          >
        </RadioGroup> -->
        <DatePicker
            :editable="false"
            @on-change="onchangeTime"
            :value="timeVal"
            format="yyyy/MM/dd"
            type="datetimerange"
            placement="bottom-end"
            :placeholder="$t('自定义时间')"
            style="width: 250px;"
            :options="options"
        ></DatePicker>
      </FormItem>
      <!-- </Col>
      <Col span="12" class="ivu-text-left"> -->
      <FormItem :label="$t('用户名称')">
        <Input
            :placeholder="$t('请输入用户名称')"
            v-model="formValidate.nickname"
            style="width: 250px;margin-right:14px"
            @on-search="userSearchs"
        ></Input>
        <Button type="primary" @click="userSearchs()">{{ $t('查询') }}</Button>
      </FormItem>
      <!-- <Button type="primary" @click="userSearchs()">查询</Button> -->
      <!-- </Col>
    </Row> -->
    </Form>
    <Table
        :loading="loading2"
        highlight-row
        :no-userFrom-text="$t('暂无数据')"
        :no-filtered-userFrom-text="$t('暂无筛选结果')"
        ref="selection"
        :columns="columns4"
        :data="tableList2"
    >
      <template slot-scope="{ row, index }" slot="headimgurl">
        <viewer>
          <div class="tabBox_img">
            <img v-lazy="row.headimgurl" />
          </div>
        </viewer>
      </template>
      <template slot-scope="{ row, index }" slot="user_type">
        <span v-if="row.user_type === 'wechat'">{{ $t('公众号') }}</span>
        <span v-if="row.user_type === 'routine'">{{ $t('小程序') }}</span>
        <span v-if="row.user_type === 'h5'">{{ $t('H5') }}</span>
        <span v-if="row.user_type === 'pc'">{{ $t('PC') }}</span>
      </template>
      <template slot-scope="{ row, index }" slot="sex">
        <span v-show="row.sex === 1">{{ $t('男') }}</span>
        <span v-show="row.sex === 2">{{ $t('女') }}</span>
        <span v-show="row.sex === 0">{{ $t('保密') }}</span>
      </template>
      <template slot-scope="{ row, index }" slot="country">
        <span>{{ row.country + row.province + row.city }}</span>
      </template>
      <template slot-scope="{ row, index }" slot="subscribe">
        <span v-text="row.subscribe === 1 ? $t('关注') : $t('未关注')"></span>
      </template>
    </Table>
    <div class="acea-row row-right page">
      <Page
          :total="total2"
          show-elevator
          show-total
          @on-change="pageChange2"
          :page-size="formValidate.limit"
      />
    </div>
  </div>
</template>

<script>
// import { kefucreateApi } from "@/api/setting";
// import template from "../../pages/setting/devise/template.vue";
import timeOptions from '@/utils/timeOptions';
import { mapState } from 'vuex';
export default {
  components: { template },
  name: 'index',
  data() {
    return {
      formValidate: {
        page: 1,
        limit: 15,
        data: '',
        nickname: ''
      },
      tableList2: [],
      timeVal: [],
      options: timeOptions,
      fromList: {
        title: '选择时间',
        custom: true,
        fromTxt: [
          { text: '全部', val: '' },
          { text: '今天', val: 'today' },
          { text: '昨天', val: 'yesterday' },
          { text: '最近7天', val: 'lately7' },
          { text: '最近30天', val: 'lately30' },
          { text: '本月', val: 'month' },
          { text: '本年', val: 'year' }
        ]
      },
      currentid: 0,
      productRow: {},
      columns4: [
        {
          title: this.$t('选择'), // Add internationalization support
          key: 'chose',
          width: 60,
          align: 'center',
          render: (h, params) => {
            const uid = params.row.uid;
            const flag = this.currentid === uid; // Simplified flag calculation
            return h('div', [
              h('Radio', {
                props: {
                  value: flag,
                },
                on: {
                  'on-change': () => {
                    this.currentid = uid; // Set current selected UID
                    this.productRow = params.row; // Store the selected row

                    if (this.productRow.uid) {
                      if (this.$route.query.fodder === 'image') {
                        // Handle the image selection case
                        const imageObject = {
                          image: this.productRow.headimgurl,
                          uid: this.productRow.uid,
                        };
                        form_create_helper.set('image', imageObject);
                        form_create_helper.close('image');
                      } else {
                        // Emit selected image object to parent component
                        this.$emit('imageObject', {
                          image: this.productRow.headimgurl,
                          uid: this.productRow.uid,
                          name: this.productRow.nickname,
                        });
                      }
                    } else {
                      // Display warning if no product is selected
                      this.$Message.warning(this.$t('请先选择商品'));
                    }
                  },
                },
              }),
            ]);
          },
        },
        {
          title: this.$t('ID'), // Internationalization
          key: 'uid',
          width: 80,
        },
        {
          title: this.$t('微信用户名称'), // Internationalization
          key: 'nickname',
          minWidth: 180,
        },
        {
          title: this.$t('客服头像'), // Internationalization
          slot: 'headimgurl',
          minWidth: 60,
        },
        {
          title: this.$t('用户类型'), // Internationalization
          slot: 'user_type',
          minWidth: 100,
        },
        {
          title: this.$t('性别'), // Internationalization
          slot: 'sex',
          minWidth: 60,
        },
        {
          title: this.$t('地区'), // Internationalization
          slot: 'country',
          minWidth: 120,
        },
        {
          title: this.$t('是否关注公众号'), // Internationalization
          slot: 'subscribe',
          minWidth: 120,
        },
      ]

      loading2: false,
      total2: 0,
    };
  },
  computed: {
    ...mapState('admin/layout', [
        'isMobile'
    ]),
    labelWidth () {
        return this.isMobile ? undefined : 96;
    },
    labelPosition () {
        return this.isMobile ? 'top' : 'right';
    }
  },
  created() {},
  mounted() {
    this.getListService();
  },
  methods: {
    // 具体日期
    onchangeTime(e) {
      this.timeVal = e;
      this.formValidate.data = this.timeVal[0] ? this.timeVal.join("-") : "";
      this.getListService();
    },
    // 选择时间
    selectChange(tab) {
      this.formValidate.data = tab;
      this.timeVal = [];
      this.getListService();
    },
    // 客服列表
    getListService() {
      this.loading2 = true;
      kefucreateApi(this.formValidate)
        .then(async (res) => {
          let data = res.data;
          this.tableList2 = data.list;
          this.total2 = data.count;
          this.tableList2.map((item) => {
            item._isChecked = false;
          });
          this.loading2 = false;
        })
        .catch((res) => {
          this.loading2 = false;
          this.$Message.error(res.msg);
        });
    },
    pageChange2(pageIndex) {
      this.formValidate.page = pageIndex;
      this.getListService();
    },
    // 搜索
    userSearchs() {
      this.formValidate.page = 1;
      this.getListService();
    },
  },
};
</script>

<style scoped lang="stylus">
.tabBox_img
    width 36px
    height 36px
    border-radius:4px;
    cursor pointer
    img
        width 100%
        height 100%
.modelBox
    >>>
    .ivu-table-header
        width 100% !important
.trees-coadd
    width: 100%;
    height: 385px;
    .scollhide
        width: 100%;
        height: 100%;
        overflow-x: hidden;
        overflow-y: scroll;
.scollhide::-webkit-scrollbar {
    display: none;
}
.footer{
    margin: 15px 0;
    padding-right: 20px;
}
</style>

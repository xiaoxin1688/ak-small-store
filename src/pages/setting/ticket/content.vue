<template>
  <div class="article-manager video-icon form-submit" id="shopp-manager">
    <div class="i-layout-page-header">
      <PageHeader class="product_tabs" hidden-breadcrumb>
        <div slot="title" class="acea-row row-middle">
          <router-link :to="{ path: `${routePre}/set/hardware/ticket` }">
            <div class="font-sm after-line">
              <span class="iconfont iconfanhui"></span>
              <span class="pl10">{{$t('返回')}}</span>
            </div>
          </router-link>
          <span class="mr20 ml16">{{$t('小票配置')}}</span>
        </div>
      </PageHeader>
    </div>
    <Card :bordered="false" dis-hover class="ivu-mt">
      <Tabs :value="formItem.scene" @on-click="onSceneChange">
        <TabPane :label="$t('普通订单')" name="1"></TabPane>
        <TabPane :label="$t('桌码订单')" name="2"></TabPane>
      </Tabs>
      <div class="acea-row row-between warpper">
        <Form :model="formItem" :label-width="120">
          <!-- 桌码：流水、分类、编号 -->
          <FormItem :label="$t('小票头部')">
            <CheckboxGroup v-model="formItem.header">
              <Checkbox :label="0">{{$t('商家名称')}}</Checkbox>
              <Checkbox :label="1">{{$t('门店名称')}}</Checkbox>
              <Checkbox :label="2" v-show="formItem.scene == 2">{{$t('桌码流水')}}</Checkbox>
              <Checkbox :label="3" v-show="formItem.scene == 2">{{$t('桌码分类')}}</Checkbox>
              <Checkbox :label="4" v-show="formItem.scene == 2">{{$t('桌码编号')}}</Checkbox>
            </CheckboxGroup>
          </FormItem>
          <!-- 普通、积分 -->
          <FormItem :label="$t('配送信息')" v-show="formItem.scene != 2">
            <CheckboxGroup v-model="formItem.delivery">
              <Checkbox :label="0">{{$t('配送方式')}}</Checkbox>
              <Checkbox :label="1">{{$t('客户姓名')}}</Checkbox>
              <Checkbox :label="2">{{$t('客户电话')}}</Checkbox>
              <Checkbox :label="3">{{$t('收货地址')}}</Checkbox>
            </CheckboxGroup>
          </FormItem>
          <FormItem :label="$t('买家备注')" v-show="formItem.scene != 2">
            <Checkbox v-model="formItem.buyer_remarks" :true-value="1" :false-value="0">{{$t('买家备注')}}</Checkbox>
          </FormItem>
          <FormItem :label="$t('商品信息')">
            <CheckboxGroup v-model="formItem.goods">
              <Checkbox :label="0">{{$t('商品基础信息')}}</Checkbox>
              <Checkbox :label="1">{{$t('规格编码')}}</Checkbox>
            </CheckboxGroup>
          </FormItem>
          <!-- 普通 -->
          <FormItem :label="$t('运费税费信息')" v-show="formItem.scene == 1">
            <Checkbox v-model="formItem.freight" :true-value="1" :false-value="0">{{$t('运费')}}</Checkbox>
          </FormItem>
          <FormItem :label="$t('优惠信息')">
            <Checkbox v-model="formItem.preferential" :true-value="1" :false-value="0">{{$t('优惠总计')}}</Checkbox>
          </FormItem>
          <!-- 积分：抵扣 -->
          <FormItem :label="$t('支付信息')">
            <CheckboxGroup v-model="formItem.pay">
              <Checkbox :label="0">{{$t('支付方式')}}</Checkbox>
              <Checkbox :label="1">{{$t('实收金额')}}</Checkbox>
            </CheckboxGroup>
          </FormItem>
          <FormItem :label="$t('其他订单信息')">
            <CheckboxGroup v-model="formItem.order">
              <Checkbox :label="0" v-show="formItem.scene != 2">{{$t('订单编号')}}</Checkbox>
              <Checkbox :label="1" v-show="formItem.scene != 2">{{$t('下单时间')}}</Checkbox>
              <Checkbox :label="2" v-show="formItem.scene != 2">{{$t('支付时间')}}</Checkbox>
              <Checkbox :label="3">{{$t('打印时间')}}</Checkbox>
            </CheckboxGroup>
          </FormItem>
          <FormItem :label="$t('推广二维码')">
            <Checkbox v-model="formItem.code" :true-value="1" :false-value="0">{{$t('门店码')}}</Checkbox>
          </FormItem>
          <FormItem :label="$t('底部公告')">
            <Checkbox v-model="formItem.show_notice" :true-value="1" :false-value="0">{{$t('底部公告')}}</Checkbox>
            <div v-if="formItem.show_notice">
              <Input v-model="formItem.notice_content" maxlength="50" show-word-limit type="textarea" :placeholder="$t('请输入公告内容')" style="width: 500px" />
            </div>
          </FormItem>
        </Form>
        <div class="ticket-preview">
          <div class="out-line"></div>
          <div class="ticket-content">
            <div class="acea-row row-center-wrapper fs-12" v-show="formItem.header.includes(0)">
              {{$t('这是商家名称')}}
            </div>
            <div class="acea-row row-center-wrapper fs-18 fw-500 mt-6" v-show="formItem.header.includes(1)">
             Store {{$t('门店名称')}}
            </div>
            <div class="acea-row row-center-wrapper fs-12 mt-6" v-show="formItem.scene == 2 && formItem.header.includes(2)">
              #001
            </div>
            <div class="acea-row row-center-wrapper fs-16 fw-500 mt-8" v-show="formItem.scene == 2">
              <span v-show="formItem.header.includes(3)">{{$t('大桌')}}</span>
              <span v-show="formItem.header.includes(4)">12{{$t('号桌')}}</span>
            </div>
            <!-- 配送方式 -->
            <div class="btn-line mt-10 pt-10 pb-10" v-show="formItem.delivery.length">
              <div class="acea-row" v-show="formItem.delivery.includes(0)">
                <div>{{$t('配送方式')}}：</div>
                <div>{{$t('商家配送')}}</div>
              </div>
              <div class="acea-row mt-10" v-show="formItem.delivery.includes(1)">
                <div>{{$t('客户姓名')}}：</div>
                <div>Jack</div>
              </div>
              <div class="acea-row mt-10" v-show="formItem.delivery.includes(2)">
                <div>{{$t('客户电话')}}：</div>
                <div>{{$t('9033445566')}}</div>
              </div>
              <div class="acea-row mt-10" v-show="formItem.delivery.includes(3)">
                <div>{{$t('收货信息')}}：</div>
                <div class="flex-1">XXXXXXXXXXXXXXXX</div>
              </div>
            </div>
            <!-- 备注 -->
            <div class="btn-line pt-10 pb-10" v-show="formItem.buyer_remarks">
              <div class="acea-row">
                <div>{{$t('买家备注')}}：</div>
                <div class="flex-1">
                  {{$t('买家备注信息买家备注信息买家备注信息买家备注信息买家备注信息')}}
                </div>
              </div>
            </div>
            <!-- 商品 -->
            <div class="btn-line pt-10 pb-10" v-show="formItem.goods.includes(0)">
              <div>{{$t('商品')}}</div>
              <div class="acea-row row-between mt-10">
                <span>{{$t('单价')}}</span>
                <span>{{$t('数量')}}</span>
                <span>{{$t('小计')}}</span>
              </div>
            </div>
            <div class="btn-line pt-10 pb-10" v-show="formItem.goods.includes(0)">
              <div>
                <div>
                  {{$t('商品名称商品名称商品名称商品名称商品名称商品名称')}}（{{$t('规格')}}1/{{$t('规格')}}2)
                </div>
                <div class="acea-row row-between mt-10" v-show="formItem.goods.includes(1)">
                  <div>{{$t('规格编码')}}</div>
                  <div>1234567899</div>
                </div>
                <div class="acea-row row-between mt-10">
                  <span>100.0</span>
                  <span>2</span>
                  <span>200.0</span>
                </div>
              </div>
            </div>
            <div class="btn-line acea-row row-between pt-10 pb-10" v-show="formItem.goods.includes(0)">
              <div>{{$t('共')}}3{{$t('件')}}</div>
              <div class="fw-500">{{$t('合计')}}{{$t('¥')}}300.00</div>
            </div>
            <!-- 运费 -->
            <div class="btn-line acea-row row-between pt-10 pb-10" v-show="formItem.freight">
              <template>
                <div>{{$t('运费')}}</div>
                <div class="fw-500">{{$t('¥')}}10.00</div>
              </template>
            </div>
            <!-- 优惠 -->
            <div class="btn-line acea-row row-between pt-10 pb-10" v-show="formItem.preferential">
              <template>
                <div>{{$t('优惠')}}</div>
                <div class="fw-500">{{$t('总计')}}：- {{$t('¥')}}24.00</div>
              </template>
            </div>
            <!-- 支付信息 -->
            <div class="btn-line pt-10 pb-10" v-show="formItem.pay.length">
              <div v-show="formItem.pay.includes(0)">{{$t('支付方式')}}：{{$t('微信支付')}}</div>
              <div v-show="formItem.pay.includes(1)" class="mt-10 fw-500">
                {{$t('实收')}}：{{$t('¥')}}276.00
              </div>
            </div>
            <!-- 订单信息 -->
            <div class="pt-10 pb-10">
              <div v-show="formItem.order.includes(0)">
                {{$t('订单编号')}}：12223378900
              </div>
              <div v-show="formItem.order.includes(1)" class="mt-10">
                {{$t('下单时间')}}：2024/09/23 12:00:00
              </div>
              <div v-show="formItem.order.includes(2)" class="mt-10">
                {{$t('支付时间')}}：2024/09/23 12:00:00
              </div>
              <div v-show="formItem.order.includes(3)" class="mt-10">
                {{$t('打印时间')}}：2024/09/23 12:00:00
              </div>
            </div>
            <!-- 二维码 -->
            <div class="mt-20 acea-row row-center-wrapper" v-show="formItem.code" id="qrcode"></div>
            <div class="mt-20 acea-row row-center-wrapper" v-if="formItem.show_notice">
              {{ formItem.notice_content }}
            </div>
          </div>
          <div class="bottom-notice">
            <img class="image" src="@/assets/images/p-btn.png" alt="" />
          </div>
        </div>

      </div>
    </Card>
    <Card :bordered="false" dis-hover class="fixed-card">
      <Button type="primary" class="submission" @click="save">{{$t('保存')}}</Button>
    </Card>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import { printContent, printSaveContent } from '@/api/setting';
import QRCode from 'qrcodejs2';
import Setting from '@/setting';
import { getStoreQRCode } from '@/api/common.js';

export default {
  name: 'content',
  data() {
    return {
      formItem: {
        scene: '1',
        header: [0, 1],
        delivery: [0, 1, 2, 3],
        buyer_remarks: 1,
        goods: [0],
        freight: 1,
        preferential: 1,
        pay: [0, 1],
        order: [0, 1, 2, 3],
        code: 1,
        // code_url: '门店码',
        show_notice: 1,
        notice_content: this.$t('感谢您的购物')+'，'+this.$t('欢迎再次光临')+'！',
      },
      code: '',
      BaseURL: Setting.apiBaseURL.replace(/adminapi/, ''),
      id: 0,
      routePre: Setting.routePre,
    };
  },
  computed: {
    ...mapState('admin/layout', ['isMobile', 'menuCollapse']),
    labelWidth() {
      return this.isMobile ? undefined : 120;
    },
    labelPosition() {
      return this.isMobile ? 'top' : 'right';
    },
    labelBottom() {
      return this.isMobile ? undefined : 15;
    },
  },
  created() {
    this.id = this.$route.params.id;
    if (this.id) this.getPrintContent();
    this.getStoreQRCode();
  },
  methods: {
    getPrintContent() {
      printContent(this.id, {
        scene: Number(this.formItem.scene),
      }).then((res) => {
        if (Array.isArray(res.data)) {
          return;
        }
        res.data.scene = res.data.scene.toString();
        res.data.preferential = res.data.preferential[0];
        this.formItem = res.data;
      });
    },
    save() {
      printSaveContent(this.id, this.formItem)
        .then((res) => {
          this.$Message.success(this.$t('保存成功'));
        })
        .catch((err) => {
          this.$Message.error(this.$t('保存失败'));
        });
    },
    getLink(index) {
      this.$refs.linkaddres.modals = true;
    },
    drawCode(url) {
      let qrcode = '';
      let obj = document.getElementById('qrcode');
      obj.innerHTML = '';
      qrcode = new QRCode(obj, {
        text: url, // 需要转换为二维码的内容
        width: 128,
        height: 128,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H,
      });
    },
    // 获取门店二维码
    getStoreQRCode() {
      getStoreQRCode()
        .then((res) => {
          const { routine, url, wechat } = res.data;
          this.wechat = wechat;
          this.routine = routine;
          this.drawCode(`${this.BaseURL}url`);
        })
        .catch((res) => {
          this.$Message.error(res.msg);
        });
    },
    onSceneChange(e) {
      switch (e) {
        case '1':
          this.formItem.header = [0, 1];
          this.formItem.delivery = [0, 1, 2, 3];
          this.formItem.buyer_remarks = 1;
          this.formItem.goods = [0];
          this.formItem.freight = 1;
          this.formItem.preferential = 1;
          this.formItem.pay = [0, 1];
          this.formItem.order = [0, 1, 2, 3];
          break;
        case '2':
          this.formItem.header = [0, 1, 2, 3, 4];
          this.formItem.delivery = [];
          this.formItem.buyer_remarks = 0;
          this.formItem.goods = [0];
          this.formItem.freight = 0;
          this.formItem.preferential = 1;
          this.formItem.pay = [0, 1];
          this.formItem.order = [3];
          break;
      }
      this.formItem.scene = e;
      this.formItem.code = 1;
      this.formItem.show_notice = 1;
      this.formItem.notice_content = this.$t('感谢您的购物')+'，'+this.$t('欢迎再次光临')+'！';
      this.getPrintContent();
    },
  },
};
</script>
<style scoped lang="stylus">
/deep/ .ivu-checkbox-wrapper {
  font-size: 12px;
  margin-right: 30px;
}

/deep/ .ivu-checkbox {
  margin-right: 6px;
}

/deep/ .ivu-checkbox-inner {
  width: 14px;
  height: 14px;
  font-size: 12px;
}

/deep/ .ivu-checkbox-checked .ivu-checkbox-inner:after {
  top: 1px;
  left: 4px;
}

/deep/.ivu-card {
  border-radius: 0;
  font-size: inherit;
}

.warpper {
  max-width: 1200px;
}

.fixed-card {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 200px;
  z-index: 45;
  box-shadow: 0 -1px 2px rgb(240, 240, 240);

  /deep/ .ivu-card-body {
    padding: 15px 16px 14px;
    text-align: center;
  }

  .ivu-form-item {
    margin-bottom: 0;
  }

  /deep/ .ivu-form-item-content {
    margin-right: 124px;
    text-align: center;
  }

  .ivu-btn {
    height: 36px;
    padding: 0 20px;
  }
}

.link {
  background: #F6F7F9;
  border-radius: 2px;
  padding: 20px;
}

.change {
  color: #2D8CF0;
  cursor: pointer;
}

// 隐藏滚动条
.ticket-content::-webkit-scrollbar {
  display: none;
}

.ticket-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.out-line {
  width: 271px;
  height: 7px;
  background: #EEEEEE;
  border-radius: 4px;
}

// 动画高度从0变为100%
@keyframes show {
  0% {
    margin-top: -70vh;
  }

  100% {
    margin-top: 0;
  }
}

.ticket-preview {
  overflow: hidden;
  height: 70vh;
}

.ticket-content {
  position: relative;
  top: -3px;
  animation: show 2s ease-in-out forwards;
  width: 260px;
  max-height: 70vh;
  overflow-y: scroll;
  overflow-x: hidden;
  background-color: #fff;
  padding: 20px 15px 15px 15px;
  box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.1);
  border-radius: 1px 1px 1px 1px;
  font-size: 12px;
  font-weight: 400;
  color: #333;
  line-height: 18px;

  // 下划线虚线
  .btn-line {
    border-bottom: 1px dashed #eee;
  }

  .star-line {
    font-family: 'Microsoft YaHei';
    font-size: 12px;
    display: flex;
    justify-content: center;
    overflow: hidden;
    white-space: nowrap;
  }

  .code {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    #qrcode {
      // margin: 25px 0 0px;
    }
  }
}

.bottom-notice {
  width: 260px;
  margin-left: 1px;
  height: 13px;
  position: relative;
}

.image {
  width: 100%;
  height: 100%;
  position: absolute;
  top: -6px;
}
</style>

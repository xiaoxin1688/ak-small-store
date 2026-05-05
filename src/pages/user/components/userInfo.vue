<template>
  <div class="user-info">
    <div class="section">
      <div class="section-hd">{{ $t('基本信息') }}</div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('用户编号') }}：</div>
          <div class="value">{{ psInfo.uid }}</div>
        </div>
        <div class="item">
          <div>{{ $t('真实姓名') }}：</div>
          <div class="value">{{ psInfo.real_name || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('手机号码') }}：</div>
          <div class="value">{{ psInfo.phone || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('生日') }}：</div>
          <div class="value">{{ psInfo.birthday || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('性别') }}：</div>
          <div v-if="psInfo.sex" class="value">{{ psInfo.sex == 1 ? $t('男') : $t('女') }}</div>
          <div v-else class="value">{{ $t('保密') }}</div>
        </div>
        <div class="item">
          <div>{{ $t('身份证号') }}：</div>
          <div class="value">{{ psInfo.card_id || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('用户地址') }}：</div>
          <div class="value">{{ `${psInfo.provincials}${psInfo.addres}` || '-' }}</div>
        </div>
      </div>
    </div>
    <div class="section">
      <div class="section-hd">{{ $t('密码') }}</div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('登录密码') }}：</div>
          <div class="value">********</div>
        </div>
      </div>
    </div>
    <div class="section">
      <div class="section-hd">{{ $t('用户概况') }}</div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('推广资格') }}：</div>
          <div class="value">{{ psInfo.spread_open ? $t('启用') : $t('禁用') }}</div>
        </div>
        <div class="item">
          <div>{{ $t('用户状态') }}：</div>
          <div class="value">{{ psInfo.status ? $t('开启') : $t('锁定') }}</div>
        </div>
        <div class="item">
          <div>{{ $t('用户等级') }}：</div>
          <div class="value">{{ psInfo.level }}</div>
        </div>
        <div class="item">
          <div>{{ $t('用户标签') }}：</div>
          <div class="value">{{ psInfo.label_list }}</div>
        </div>
        <div class="item">
          <div>{{ $t('用户分组') }}：</div>
          <div class="value">{{ psInfo.group_name || $t('无') }}</div>
        </div>
        <div class="item">
          <div>{{ $t('推广人') }}：</div>
          <div class="value">{{ psInfo.spread_uid_nickname || $t('无') }}</div>
        </div>
        <div class="item">
          <div>{{ $t('注册时间') }}：</div>
          <div class="value">{{ psInfo.add_time | timeFormat }}</div>
        </div>
        <div class="item">
          <div>{{ $t('登录时间') }}：</div>
          <div class="value">{{ psInfo.last_time | timeFormat }}</div>
        </div>
      </div>
    </div>
    <div class="section">
      <div class="section-hd">{{ $t('用户备注') }}</div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('备注') }}：</div>
          <div class="value">{{ psInfo.mark || '-' }}</div>
        </div>
      </div>
    </div>
    <div class="section" v-if="workMemberInfo">
      <div class="section-hd">{{ $t('企业成员信息') }}</div>
      <div class="section-bd">
        <div class="item">
          <div class="avatar">
            <img :src="workMemberInfo.qr_code" alt="">
          </div>
        </div>
      </div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('姓名') }}：</div>
          <div class="value">{{ workMemberInfo.name || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('职务信息') }}：</div>
          <div class="value">{{ workMemberInfo.position || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('手机号码') }}：</div>
          <div class="value">{{ workMemberInfo.mobile || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('性别') }}：</div>
          <div class="value">{{ workMemberInfo.gender | gender }}</div>
        </div>
        <div class="item">
          <div>{{ $t('邮箱') }}：</div>
          <div class="value">{{ workMemberInfo.biz_mail || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('地址') }}：</div>
          <div class="value">{{ workMemberInfo.address || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('备注') }}：</div>
          <div class="value">{{ workMemberInfo.remark || '-' }}</div>
        </div>
      </div>
    </div>
    <div class="section" v-if="workClientInfo">
      <div class="section-hd">{{ $t('企业客户信息') }}</div>
      <div class="section-bd">
        <div class="item">
          <div>{{ $t('姓名') }}：</div>
          <div class="value">{{ workClientInfo.name || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('职务信息') }}：</div>
          <div class="value">{{ workClientInfo.position || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('备注') }}：</div>
          <div class="value">{{ workClientInfo.remark || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('性别') }}：</div>
          <div class="value">{{ $t(workClientInfo.gender | gender) }}</div>
        </div>
        <div class="item">
          <div>{{ $t('企业主体名称') }}：</div>
          <div class="value">{{ workClientInfo.corp_full_name || '-' }}</div>
        </div>
        <div class="item">
          <div>{{ $t('企业主体简称') }}：</div>
          <div class="value">{{ workClientInfo.corp_name || '-' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import dayjs from "dayjs";

export default {
    name: 'userInfo',
    props: {
        psInfo: Object,
        workMemberInfo:Object,
        workClientInfo:Object
    },
    filters: {
        timeFormat (value) {
            if (!value) {
                return '-';
            }
            return dayjs(value * 1000).format('YYYY-MM-DD HH:mm:ss');
        },
        gender (value) {
            if(value == 1){
                return '男'
            }else if(value == 2){
                return '女'
            }else{
                return '未知'
            }
        }
    }
}
</script>

<style lang="less" scoped>
.user-info {
    .section {
        padding: 25px 0;
        border-bottom: 1px dashed #EEEEEE;

        &-hd {
            padding-left: 10px;
            border-left: 3px solid #1890FF;
            font-weight: 500;
            font-size: 14px;
            line-height: 16px;
            color: #303133;
        }

        &-bd {
            display: flex;
            flex-wrap: wrap;
        }

        .item {
            flex: 0 0 calc(~"(100% - 60px) / 3");
            display: flex;
            margin: 16px 30px 0 0;
            font-size: 13px;
            color: #606266;

            &:nth-child(3n+3) {
                margin: 16px 0 0;
            }
        }

        .value {
            flex: 1;
        }
        .avatar{
        width: 60px;
        height: 60px;
        overflow: hidden;
            img{
                width: 100%;
                height: 100%;
            }
        }
    }
}
</style>

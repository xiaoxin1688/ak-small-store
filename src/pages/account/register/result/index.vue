<template>
    <div class="page-account">
        <div class="page-account-container page-account-container-result">
            <div class="page-account-top">
                <div class="page-account-top-logo">
                    <img src="@/assets/images/logo.png" alt="logo">
                </div>
                <div class="page-account-top-desc">Store</div>
            </div>
            <Result type="success" :title="title" :desc="desc">
                <div slot="actions">
                    <Button size="large" type="primary" to="https://mail.qq.com" target="_blank">{{$t("查看邮箱")}}</Button>
                    <Button size="large" to="/">{{$t("返回首页")}}</Button>
                </div>
            </Result>
        </div>
        <i-copyright />
    </div>
</template>
<script>
    import iCopyright from '@/components/copyright';

    export default {
        components: { iCopyright },
        data () {
            return {
                title: this.$t('你的账户')+'：admin'+this.$t('注册成功') ,
                desc: this.$t('激活邮件已发送到你的邮箱中')+','+this.$t('邮件有效期为')+'24'+this.$t('时')+'.'+this.$t('请及时登录邮箱')+','+this.$t('点击邮件中的链接激活帐户')+'.'
            }
        }
    };
</script>

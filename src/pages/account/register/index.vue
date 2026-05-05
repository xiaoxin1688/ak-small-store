<template>
    <div class="page-account">
        <div v-if="showI18n" class="page-account-header">
            <i-header-i18n />
        </div>
        <div class="page-account-container">
            <div class="page-account-top">
                <div class="page-account-top-logo">
                    <img src="@/assets/images/logo.png" alt="logo">
                </div>
                <div class="page-account-top-desc">Store</div>
            </div>
            <Login ref="form" @on-submit="handleSubmit">
                <Email name="mail" />
                <Poptip trigger="focus" placement="right" width="240">
                    <Password name="password" :rules="passwordRule" :placeholder="$t('至少6位密码，区分大小写')" @on-change="handleChangePassword" />
                    <div slot="content" class="page-account-register-tip">
                        <div class="page-account-register-tip-title" :class="passwordTip.class">
                            {{$t("强度")}}：{{ passwordTip.strong }}
                        </div>
                        <Progress :percent="passwordTip.percent" hide-info :stroke-width="6" :stroke-color="passwordTip.color" />
                        <div class="page-account-register-tip-desc">
                          {{$t("请至少输入")}}6{{$t("个字符")}},{{$t("请不要使用容易被猜到的密码")}}.
                        </div>
                    </div>
                </Poptip>
                <Password name="passwordConfirm" :rules="passwordConfirmRule" :placeholder="$t('确认密码')" />
                <Mobile name="mobile" />
                <Captcha name="captcha" :field="['mobile']" enter-to-submit @on-get-captcha="handleGetCaptcha" />
                <Submit>{{ $t('page.register.submit') }}</Submit>
            </Login>
            <div class="page-account-to-login">
                <router-link :to="{ name: 'login' }">{{ $t('page.register.other') }}</router-link>
            </div>
        </div>
        <i-copyright />
    </div>
</template>
<script>
    import iCopyright from '@/components/copyright';
    import { mapActions } from 'vuex';
    import mixins from '../mixins';

    export default {
        mixins: [ mixins ],
        components: { iCopyright },
        data () {
            // 二次校验密码
            // 因为 iView Pro 的表单控件省去了对数据的绑定，因此需要通过 ref 从 Login 组件中获取数据
            // 下面的 formValidate.password 中的 password，指的是给 <Password> 组件设置的 name="password"
            const validatePassCheck = (rule, value, callback) => {
                if (value !== this.$refs.form.formValidate.password) {
                    callback(new Error(this.$t('两次输入的密码不匹配')));
                } else {
                    callback();
                }
            };

            return {
                passwordRule: [
                    {
                        required: true, message: this.$t('密码不能为空'), trigger: 'change'
                    },
                    {
                        min: 6, message: this.$t('密码不能少于')+' 6 '+$this.$t('位'), trigger: 'change'
                    }
                ],
                passwordConfirmRule: [
                    {
                        required: true, message: this.$t('确认密码不能为空'), trigger: 'change'
                    },
                    { validator: validatePassCheck, trigger: 'change' }
                ],
                // 密码长度，在密码强度提示时作为判断依据
                passwordLen: 0
            }
        },
        computed: {
            // 密码强度提示文案等
            passwordTip () {
                let strong = this.$t('强');
                let className = 'strong';
                let percent = this.passwordLen > 10 ? 10 : this.passwordLen;
                let color = '#19be6b';

                if (this.passwordLen < 6) {
                    strong = this.$t('太短');
                    className = 'low';
                    color = '#ed4014';
                } else if (this.passwordLen < 10) {
                    strong = this.$t('中');
                    className = 'medium';
                    color = '#ff9900';
                }

                return {
                    strong,
                    class: `page-account-register-tip-${className}`,
                    percent: percent * 10,
                    color
                }
            }
        },
        methods: {
            ...mapActions('store/account', [
                'register',
                'login'
            ]),
            handleChangePassword (val) {
                this.passwordLen = val.length;
            },
            /**
             * @description 注册
             * 表单校验已有 iView Pro 自动完成，如有需要修改，请阅读 iView Pro 文档
             */
            handleSubmit (valid, values) {
                if (valid) {
                    if (valid) {
                        const { mail, password, mobile, captcha } = values;
                        this.register({
                            mail,
                            password,
                            mobile,
                            captcha
                        })
                            .then(() => {
                                this.$router.replace({ name: 'register-result' });
                        });
                    }
                }
            },
            /**
             * @description 获取验证码
             * */
            handleGetCaptcha () {

            }
        }
    };
</script>

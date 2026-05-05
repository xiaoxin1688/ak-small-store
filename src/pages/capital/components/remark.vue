<template>
  <Modal
      v-model="modals"
      scrollable
      :title="$t('请修改内容')"
      class="order_box"
      :closable="false"
      :mask-closable="false"
  >
    <Form
        ref="formValidate"
        :model="formValidate"
        :rules="ruleValidate"
        :label-width="80"
        @submit.native.prevent
    >
      <FormItem :label="$t('备注')" prop="remark">
        <Input
            v-model="formValidate.remark"
            maxlength="200"
            show-word-limit
            type="textarea"
            :placeholder="$t('请填写备注')"
            style="width: 100%"
        />
      </FormItem>
    </Form>
    <div slot="footer">
      <Button
          type="primary"
          @click="putRemark('formValidate')"
      >
        {{ $t('提交') }}
      </Button>
      <Button
          @click="cancel('formValidate')"
      >
        {{ $t('取消') }}
      </Button>
    </div>
  </Modal>
</template>


<script>
    // import { putRemarkData } from '@/api/order';
	import {storeExtractMarkApi} from '@/api/capital'
    export default {
        name: 'orderMark',
        data () {
            return {
                formValidate: {
                    remark: ''
                },
                modals: false,
                ruleValidate: {
                    remark: [
                        { required: true, message: this.$t('请输入备注信息'), trigger: 'blur' }
                    ]
                }
            }
        },
        props: {
            orderId: Number
        },
        methods: {
            cancel (name) {
                this.modals = false;
                this.$refs[name].resetFields();
            },
            putRemark (name) {
                let data = {

                    id: this.orderId,
                    remark: this.formValidate
                }
                this.$refs[name].validate((valid) => {
                    if (valid) {
                        // storeExtractMarkApi(this.orderId).then(async res => {
                        //     this.$Message.success(res.msg);
                        //     this.modals = false;
                        //     this.$refs[name].resetFields();
                        //     this.$emit('submitFail')
                        // }).catch(res => {
                        //     this.$Message.error(res.msg);
                        // })
                    } else {
                        this.$Message.warning(this.$t('请填写备注信息'));
                    }
                })
            }
        }
    }
</script>

<style scoped>

</style>

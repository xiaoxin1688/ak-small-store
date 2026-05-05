<template>
  <Modal
      :value="visible"
      :z-index="zIndex"
      title="Upload Image"
      width="960"
      class-name="upload-img-modal"
      @on-visible-change="visibleChange"
  >
    <Spin v-if="spinShow" size="large" fix></Spin>
    <Form :model="formData" :label-width="100">
      <FormItem label="Upload Method:">
        <RadioGroup v-model="formData.type" @on-change="typeChange">
          <Radio :label="0">Local Upload</Radio>
          <Radio :label="1">Network Image</Radio>
          <Radio :label="2">QR Code Upload</Radio>
        </RadioGroup>
      </FormItem>
      <FormItem label="Upload to Group:">
        <Cascader
            v-model="formData.region"
            :data="cascaderData"
            :load-data="loadData"
            style="width: 426px"
            change-on-select
            @on-change="regionChange"
        ></Cascader>
      </FormItem>
      <FormItem v-if="!formData.type" label="Upload Image:">
        <div class="picture-list" v-viewer>
          <div
              v-for="(item, index) in previewImgList"
              :key="item.url"
              class="item"
          >
            <img
                class="image"
                :src="item.url"
                @dragstart="dragstart(index)"
                @dragenter="dragenter(index, $event)"
            />
            <Icon
                type="ios-close-circle"
                size="16"
                color="#999999"
                @click="handleRemove(index)"
            ></Icon>
          </div>

          <Upload
              ref="upload"
              action=""
              multiple
              class="item"
              accept="image/png,image/jpeg"
              :format="['jpeg', 'png']"
              :show-upload-list="false"
              :before-upload="beforeUpload"
          >
            <Icon type="ios-add" size="62" color="#CCCCCC"></Icon>
          </Upload>
        </div>
        <div class="tips">
          Recommended maximum image width is 750px, not exceeding {{
            maxFileSize / 1024 / 1024
          }} MB; only JPEG and PNG formats are supported, drag to adjust the upload order
        </div>
      </FormItem>
      <FormItem v-if="formData.type === 1" label="Network Image:">
        <div class="input-wrapper">
          <Input
              v-model="imgLink"
              placeholder="Please enter the network image address"
              style="width: 426px"
          ></Input>
          <Button type="text" @click="pullImage">Extract Image</Button>
        </div>
        <div v-if="formData.imgList.length" class="picture-list">
          <div
              v-for="(item, index) in formData.imgList"
              :key="item.url"
              class="item"
          >
            <img
                class="image"
                :src="item.url"
                @dragstart="dragstart(index)"
                @dragenter="dragenter(index, $event)"
            />
            <Icon
                type="ios-close-circle"
                size="16"
                color="#999999"
                @click="handleRemove(index)"
            ></Icon>
          </div>
        </div>
        <div v-if="formData.imgList.length > 1" class="tips">
          Drag the images with the mouse to adjust the layer order
        </div>
      </FormItem>
      <FormItem v-if="formData.type === 2" label="QR Code:">
        <div class="scan-code-upload">
          <div class="qrcode-wrapper">
            <div class="qrcode" ref="qrcode"></div>
            <div class="tips large">Scan the QR code to quickly upload images from your phone</div>
            <div class="tips">It is recommended to use a mobile browser</div>
          </div>
          <div class="picture-wrapper">
            <Button @click="scanQRCodeImageList">Refresh Gallery</Button>
            <div class="tips">The refresh button can display successfully uploaded images from mobile devices</div>
            <div class="picture-list">
              <div
                  v-for="(item, index) in formData.imgList"
                  :key="item.att_id"
                  class="item"
              >
                <img class="image" :src="item.att_dir" alt="" />
                <Icon
                    type="ios-close-circle"
                    size="16"
                    color="#999999"
                    @click="handleRemove(item.att_id)"
                ></Icon>
              </div>
            </div>
          </div>
        </div>
      </FormItem>
    </Form>
    <div slot="footer" class="modal-footer">
      <Button @click="close">Cancel</Button>
      <Button type="primary" @click="submitForm">Confirm</Button>
    </div>
  </Modal>
</template>

<script>
import { getCategoryListApi, moveApi, fileDelApi } from '@/api/uploadPictures';
import {
  uploadFile,
  scanQRCodeText,
  uploadOnlineFile,
  scanQRCodeImageList,
  removeQRCode,
  getWayData,
  setWayData
} from '@/api/upload';
import QRCode from 'qrcodejs2';
import compressImg from '@/utils/compressImg';

export default {
  data() {
    return {
      visible: false,
      zIndex: 1000,
      categoryData: [],
      formData: {
        type: 0,
        region: [],
        imgList: []
      },
      imgLink: '',
      spinShow: false,
      maxFileSize: 0
    };
  },
  computed: {
    cascaderData() {
      return this.mapCategoryList(this.categoryData);
    },
    previewImgList() {
      return this.formData.imgList.map((item) => ({
        url: URL.createObjectURL(item)
      }));
    },
    selectedCategoryId() {
      return this.formData.region[this.formData.region.length - 1] || 0;
    }
  },
  watch: {
    categories: {
      handler(value) {
        this.categoryData = value;
        this.findCategoryId(value);
      },
      immediate: true
    },
    // categoryList(value) {
    //   this.categoryData = value;
    //   this.findCategoryId(value);
    // },
    categoryId: {
      handler() {
        this.findCategoryId(this.categories);
      },
      immediate: true
    }
  },
  methods: {
    visibleChange(visible) {
      if (!visible) {
        this.$destroy();
        this.$el.parentNode.removeChild(this.$el);
      }
    },
    findCategoryId(list) {
      const region = [];
      const categoryId = this.categoryId || '';
      const result = list.find((item) => {
        if (item.id === categoryId) {
          return true;
        } else if (item.children) {
          return this.findCategoryId(item.children);
        } else {
          return false;
        }
      });
      if (result) {
        if (result.pid) {
          region.push(result.pid);
        }
        region.push(result.id);
        this.formData.region = region;
      }
    },
    mapCategoryList(list) {
      return list.map((item) => {
        item.value = item.id;
        item.label = item.title;
        if (item.children) {
          item.children = this.mapCategoryList(item.children);
        }
        return item;
      });
    },
    loadData(item, callback) {
      item.loading = true;
      getCategoryListApi({ pid: item.id, file_type: 1 }).then((res) => {
        item.children = res.data.list;
        item.loading = false;
        this.$nextTick(callback);
      });
    },
    // 上传方式改变
    typeChange(type) {
      this.formData.imgList = [];
      this.imgLink = '';
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (type === 2) {
        this.scanQRCodeText();
      } else {
        if (this.qrcode) {
          this.qrcode = null;
          removeQRCode();
        }
      }
    },
    // 上传分组改变
    regionChange() {
      if (this.formData.type === 2) {
        this.scanQRCodeText();
      }
    },
    // 取消对话框
    close() {
      this.visible = false;
      if (typeof this.onClose === 'function') {
        this.onClose(this);
      }
      this.formData.imgList = [];
      this.imgLink = '';
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      removeQRCode();
      setWayData(this.formData.type);
    },
    dragstart(index) {
      this.dragIndex = index;
    },
    dragenter(index, event) {
      event.preventDefault();
      if (index !== this.dragIndex) {
        const source = this.formData.imgList[this.dragIndex];
        this.formData.imgList.splice(this.dragIndex, 1);
        this.formData.imgList.splice(index, 0, source);
        this.dragIndex = index;
      }
    },
    // 上传文件之前
    async beforeUpload(file) {
      if (file.size > this.maxSize) {
        file = await compressImg(file);
      }
      this.formData.imgList.push(file);
      return false;
    },
    // 移除文件
    handleRemove(id) {
      if (this.formData.type === 2) {
        fileDelApi({ ids: id }).then(() => {
          this.scanQRCodeImageList();
        });
      } else {
        this.formData.imgList.splice(id, 1);
      }
    },
    scanQRCodeImageList() {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      scanQRCodeImageList(this.token).then((res) => {
        this.formData.imgList = res.data;
        this.timer = setTimeout(this.scanQRCodeImageList, 2000);
      });
    },
    uploadFile(file) {
      return new Promise((resolve) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('pid', this.selectedCategoryId);
        uploadFile(formData)
          .then(resolve)
          .catch((err) => {
            this.spinShow = false;
            this.$Message.error(err.msg);
          });
      });
    },
    // 二维码的信息
    scanQRCodeText() {
      scanQRCodeText({ pid: this.selectedCategoryId }).then((res) => {
        this.createQRCode(res.data.url);
      });
    },
    // 生成二维码
    createQRCode(text) {
      if (this.qrcode) {
        this.qrcode.makeCode(text);
      } else {
        this.qrcode = new QRCode(this.$refs.qrcode, {
          text,
          width: 160,
          height: 160,
          colorDark: '#000000',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.H
        });
      }
      this.token = text.split('token=')[1];
      this.scanQRCodeImageList();
    },
    // 网络图片
    uploadOnlineFile() {
      this.spinShow = true;
      uploadOnlineFile({
        pid: this.selectedCategoryId,
        images: this.formData.imgList.map((item) => item.url)
      })
        .then(() => {
          this.spinShow = false;
          this.$Message.success(this.$t('上传成功'));
          this.close();
        })
        .catch((res) => {
          this.spinShow = false;
          this.$Message.error(res.msg);
        });
    },
    submitForm() {
      switch (this.formData.type) {
        case 1:
          this.uploadOnlineFile();
          break;
        case 2:
          this.moveApi();
          break;
        default:
          this.batchUpload();
          break;
      }
    },
    async batchUpload() {
      this.spinShow = true;
      for (let i = 0; i < this.formData.imgList.length; i++) {
        await this.uploadFile(this.formData.imgList[i]);
        if (i === this.formData.imgList.length - 1) {
          this.spinShow = false;
          this.$Message.success('Upload Success');
          this.close();
        }
      }
    },
    moveApi() {
      const images = this.formData.imgList.map((item) => item.att_id);
      const data = {
        pid: this.selectedCategoryId,
        images: images.join()
      };
      // moveApi(data).then((res) => {
      this.spinShow = false;
      this.$Message.success(this.$t('上传成功'));
      removeQRCode();
      this.close();
      // });
    },
    pullImage() {
      if (this.imgLink) {
        this.formData.imgList.push({ url: this.imgLink });
      }
    }
  }
};
</script>
<style lang="stylus" scoped>
/deep/.ivu-modal-body {
  height: 528px;
  overflow: auto;
}

.input-wrapper {
  display: flex;

  .ivu-btn {
    color: #1890FF;
  }

  .ivu-btn:focus {
    box-shadow: none;
  }

  +.picture-list {
    margin-top: 20px;
  }
}

.tips {
  font-size: 12px;
  color: #BBBBBB;
}

.picture-list {
  display: flex;
  flex-wrap: wrap;

  .item {
    position: relative;
    width: 64px;
    height: 64px;
    margin: 0 10px 10px 0;
  }

  .image {
    width: 100%;
    height: 100%;
    border-radius: 4px;
  }

  .ivu-icon-ios-close-circle {
    position: absolute;
    top: 0;
    right: 0;
    transform: translate(30%, -30%);
    cursor: pointer;
  }

  .ivu-icon-ios-add {
    border: 1px dashed #DDDDDD;
    border-radius: 4px;

    &:hover {
      border-color: #57a3f3;
    }
  }
}

.scan-code-upload {
  display: flex;

  .qrcode {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 200px;
    height: 200px;
    border: 1px solid #DDDDDD;
    border-radius: 4px;
  }

  .qrcode-wrapper {
    .tips {
      text-align: center;
      line-height: 28px;

      &.large {
        font-size: 14px;
        color: #333333;
      }
    }
  }

  .picture-wrapper {
    flex: 1;
    padding-left: 20px;

    .tips {
      font-size: 12px;
      color: #BBBBBB;
    }
  }
}

/deep/.upload-img-modal {
  .ivu-radio-wrapper {
    margin-right: 30px;
  }

  .ivu-radio {
    margin-right: 10px;
  }

  .ivu-input {
    padding-left: 15px;
    border-color: #DDDDDD;
  }

  .ivu-modal-footer {
    border-top: none;

    button + button {
      margin-left: 14px;
    }
  }
}
</style>

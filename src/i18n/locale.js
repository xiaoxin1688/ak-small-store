// 导入自有语言包
// import zhCN from './locale/zh-CN';
import enUS from './locale/en-US';
import idID from '@/i18n/locale/id-ID';
import esES from '@/i18n/locale/es-ES';
// 导入 iView 语言包
// import zhCNiView from 'view-design/dist/locale/zh-CN';
import enUSiView from 'view-design/dist/locale/en-US';
import idIDiVIew from 'view-design/dist/locale/id-ID';
import esESVIew from 'view-design/dist/locale/es-ES';
// 导入布局语言包
import layoutLocale from '@/layouts/basic-layout/i18n';

// 合并语言包
export default {
  // 'zh-CN': Object.assign(zhCN, zhCNiView, layoutLocale['zh-CN'])
  'en-US': Object.assign(enUS, enUSiView, layoutLocale['en-US']),
  'id-ID': Object.assign(idID, idIDiVIew, layoutLocale['id-ID']),
  'es-ES': Object.assign(esES, esESVIew, layoutLocale['es-ES'])
};

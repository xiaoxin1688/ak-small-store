// +----------------------------------------------------------------------
// | CRMEB [ Empowering developers, helping enterprises grow ]
// +----------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed CRMEB is not free software; unauthorized removal of CRMEB copyright is prohibited.
// +----------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +----------------------------------------------------------------------

import BasicLayout from '@/layouts/basic-layout';
import Setting from '@/setting';

const pre = 'marketing_';

export default {
  path: `${Setting.routePre}/marketing/`,
  name: 'marketing',
  header: 'marketing',
  meta: {
    // Authorization
    auth: ['store-marketing']
  },
  redirect: {
    name: `${pre}shortVideo`
  },
  component: BasicLayout,
  children: [
    {
      path: 'short_video/index',
      name: `${pre}shortVideo`,
      meta: {
        auth: ['store-marketing-short_video-index'],
        title: 'Short Videos'
      },
      component: () => import('@/pages/marketing/shortVideo/index')
    },
    {
      path: 'short_video/create/:id?',
      name: `${pre}shortVideoCreate`,
      meta: {
        auth: ['store-marketing-short_video-create'],
        title: 'Add Short Video'
      },
      component: () => import('@/pages/marketing/shortVideo/create')
    },
    {
      path: 'short_video/comment',
      name: `${pre}comment`,
      meta: {
        auth: ['store-marketing-short_video-comment'],
        title: 'Short Video Comments'
      },
      component: () => import('@/pages/marketing/shortVideo/comment')
    }
  ]
};

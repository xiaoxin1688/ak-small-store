// +----------------------------------------------------------------------
// | CRMEB [ Empowering developers, helping enterprises grow ]
// +----------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed CRMEB is not free software; unauthorized removal of CRMEB copyright is prohibited.
// +----------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +----------------------------------------------------------------------

import index from './modules/index';
import product from './modules/product';
import order from './modules/order';
import staff from './modules/staff';
import BasicLayout from '@/layouts/basic-layout';
import frameOut from './modules/frameOut';
import capital from './modules/capital';
import user from './modules/user';
import marketing from './modules/marketing';
import set from './modules/set';
import Setting from '@/setting';

/**
 * Display within the main framework
 */

const frameIn = [
  {
    path: `/`,
    meta: {
      title: 'CRMEB'
    },
    redirect: {
      name: 'home_index'
    },
    component: BasicLayout,
    children: [
      // Refresh page - must be retained
      {
        path: 'refresh',
        name: 'refresh',
        hidden: true,
        component: {
          beforeRouteEnter(to, from, next) {
            next(instance => instance.$router.replace(from.fullPath));
          },
          render: h => h()
        }
      },
      // Page redirection - must be retained
      {
        path: 'redirect/:route*',
        name: 'redirect',
        hidden: true,
        component: {
          beforeRouteEnter(to, from, next) {
            next(instance => instance.$router.replace(JSON.parse(from.params.route)));
          },
          render: h => h()
        }
      }
    ],
    alias: `${Setting.routePre}/`
  },
  {
    path: `${Setting.routePre}/system/user`,
    name: `systemUser`,
    meta: {
      auth: true,
      title: 'Personal Center'
    },
    component: () => import('@/pages/setting/user/index')
  },
  {
    path: `${Setting.routePre}/order/create`,
    name: `${pre}offline`,
    meta: {
      auth: ['store-order-create'],
      title: 'Cashier'
    },
    component: () => import('@/pages/order/cashier/index')
  },
  {
    path: `${Setting.routePre}/order/distribution`,
    name: `distribution`,
    meta: {
      auth: true,
      title: 'Delivery Order'
    },
    component: () => import('@/pages/order/distribution')
  },
  {
    path: `${Setting.routePre}/video.shortVideo/index.html`,
    name: `shortVideo`,
    meta: {
      title: 'Select Video'
    },
    component: () => import('@/components/shortVideoList/index')
  },
  {
    path: `${Setting.routePre}/system.User/list.html`,
    name: `changeUser`,
    meta: {
      title: 'Select User'
    },
    component: () => import('@/components/userList/index')
  },
  {
    path: `${Setting.routePre}/widget.images/index.html`,
    name: `images`,
    meta: {
      auth: true,
      title: 'Upload Image'
    },
    component: () => import('@/components/uploadPictures/widgetImg')
  },
  index,
  product,
  order,
  staff,
  capital,
  set,
  user,
  marketing
];

/**
 * Display outside the main framework
 */
const pre = 'kefu_';

const frameOuts = frameOut;

/**
 * Error pages
 */

const errorPage = [
  {
    path: `${Setting.routePre}/other`,
    name: 'other',
    meta: {
      title: 'Other'
    },
    component: () => import('@/pages/system/error/other')
  },
  {
    path: `${Setting.routePre}/403`,
    name: '403',
    meta: {
      title: '403'
    },
    component: () => import('@/pages/system/error/403')
  },
  {
    path: `${Setting.routePre}/500`,
    name: '500',
    meta: {
      title: '500'
    },
    component: () => import('@/pages/system/error/500')
  },
  {
    path: `${Setting.routePre}/*`,
    name: '404',
    meta: {
      title: '404'
    },
    component: () => import('@/pages/system/error/404')
  }
];

// Export routes to display menus
export const frameInRoutes = frameIn;

// Reorganize and export
export default [
  ...frameIn,
  ...frameOuts,
  ...errorPage
];

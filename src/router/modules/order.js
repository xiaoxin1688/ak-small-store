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

const pre = 'order_';

export default {
  path: `${Setting.routePre}/order/`,
  name: 'order',
  header: 'order',
  meta: {
    // Authorization
    auth: ['store-order']
  },
  redirect: {
    name: `${pre}list`
  },
  component: BasicLayout,
  children: [
    {
      path: 'index',
      name: `${pre}list`,
      meta: {
        auth: ['store-order-index'],
        title: 'Order List'
      },
      component: () => import('@/pages/order/orderList/index')
    },
    {
      path: 'split_list',
      name: `${pre}split_list`,
      meta: {
        auth: ['order_split_order'],
        title: 'Sub-Order List'
      },
      component: () => import('@/pages/order/orderList/splitList.vue')
    },
    {
      path: 'refund',
      name: `${pre}refund`,
      meta: {
        auth: ['store-order-refund'],
        title: 'After-Sale Refund'
      },
      component: () => import('@/pages/order/refund/index')
    },
    {
      path: `${Setting.routePre}/recharge/index`,
      name: `${pre}recharge`,
      meta: {
        auth: ['store-recharge-index'],
        title: 'Recharge Orders'
      },
      component: () => import('@/pages/order/recharge/index')
    },
    {
      path: `${Setting.routePre}/vip/index`,
      name: `${pre}vip`,
      meta: {
        auth: ['store-vip-index'],
        title: 'Paid Membership Orders'
      },
      component: () => import('@/pages/order/vip/index')
    }
  ]
};

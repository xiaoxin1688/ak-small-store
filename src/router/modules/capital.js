// +----------------------------------------------------------------------
// | CRMEB [ Empowering developers, helping enterprises grow ]
// +----------------------------------------------------------------------
// | Copyright (c) 2016~2021 https://www.crmeb.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed CRMEB is not free software, unauthorized removal of CRMEB copyright is prohibited.
// +----------------------------------------------------------------------
// | Author: CRMEB Team <admin@crmeb.com>
// +----------------------------------------------------------------------

import BasicLayout from '@/layouts/basic-layout';
import Setting from '@/setting';

const pre = 'capital_';

export default {
  path: `${Setting.routePre}/finance/`,
  name: 'capital',
  header: 'capital',
  meta: {
    // Authorization
    auth: ['store-finance']
  },
  redirect: {
    name: `${pre}capital`
  },
  component: BasicLayout,
  children: [
    {
      path: `${Setting.routePre}/capital/index`,
      name: `${pre}capital`,
      meta: {
        title: 'Store Transactions',
        auth: ['store-capital-index']
      },
      component: () => import('@/pages/capital/index')
    },
    {
      path: `${Setting.routePre}/bill/index`,
      name: `${pre}bill`,
      meta: {
        title: 'Bill Records',
        auth: ['store-bill-index']
      },
      component: () => import('@/pages/capital/bill')
    },
    {
      path: `${Setting.routePre}/scan/index`,
      name: `${pre}scan`,
      meta: {
        title: 'Scan Records',
        auth: ['store-scan-index']
      },
      component: () => import('@/pages/capital/scan')
    },
    {
      path: `${Setting.routePre}/writeoff/index`,
      name: `${pre}bill`,
      meta: {
        title: 'writeoff Records',
        auth: ['store-writeoff-index']
      },
      component: () => import('@/pages/capital/writeoff')
    },
    {
      path: `${Setting.routePre}/cash/index`,
      name: `${pre}cash`,
      meta: {
        title: 'Transfer Applications',
        auth: ['store-cash-index']
      },
      component: () => import('@/pages/capital/cash')
    },
    {
      path: `${Setting.routePre}/finance/set`,
      name: `${pre}setting`,
      meta: {
        title: 'Finance Settings',
        auth: ['store-finance-set']
      },
      component: () => import('@/pages/capital/setting')
    }
  ]
};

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
import Setting from "@/setting";

const pre = 'staff_';

export default {
    path: `${Setting.routePre}/staff/`,
    name: 'staff',
    header: 'staff',
    meta: {
        // Authorization
        auth: ['store-staff']
    },
    redirect: {
        name: `${pre}clerkList`
    },
    component: BasicLayout,
    children: [
        {
            path: 'index',
            name: `${pre}clerkList`,
            meta: {
                auth: ['store-staff-index'],
                title: 'Clerk List'
            },
            component: () => import('@/pages/staff/clerkList')
        },
        {
            path: 'statistics',
            name: `${pre}achievement`,
            meta: {
                auth: ['store-staff-statistics'],
                title: 'Performance Statistics'
            },
            component: () => import('@/pages/staff/achievement')
        },
        {
            path: `${Setting.routePre}/delivery/index`,
            name: `${pre}deliveryClerk`,
            meta: {
                auth: ['store-delivery-index'],
                title: 'Delivery Personnel List'
            },
            component: () => import('@/pages/staff/deliveryClerk')
        },
        {
            path: `${Setting.routePre}/delivery/statistics`,
            name: `${pre}statistics`,
            meta: {
                auth: ['store-delivery-statistics'],
                title: 'Bill Statistics'
            },
            component: () => import('@/pages/staff/bill')
        },
    ]
};

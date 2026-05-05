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

const meta = {
    auth: true
};

const pre = 'home_';

export default {
    path: `${Setting.routePre}/home`,
    name: 'home',
    header: 'home',
    redirect: {
        name: `${pre}index`
    },
    meta,
    component: BasicLayout,
    children: [
        {
            path: 'index',
            name: `${pre}index`,
            meta: {
                auth: ['store-statistics-index'],
                title: 'Operational Overview'
            },
            component: () => import('@/pages/index/index')
        }
    ]
};

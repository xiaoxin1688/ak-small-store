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

const pre = 'set_';

export default {
	path: `${Setting.routePre}/set/`,
	name: 'set',
	header: 'set',
	meta: {
		// Authorization
		auth: ['store-set']
	},
	redirect: {
		name: `${pre}set`
	},
	component: BasicLayout,
	children: [
		{
			path: 'store',
			name: `${pre}set`,
			meta: {
				title: 'Store Settings',
				auth: ['store-set-store']
			},
			component: () => import('@/pages/setting/index')
		},
		{
			path: 'index',
			name: `${pre}setting`,
			meta: {
				title: 'Electronic Invoice Printing',
				auth: ['store-set-index']
			},
			props: {
				typeMole: 'third'
			},
			component: () => import('@/components/fromSubmit/commonForm.vue')
		},
		{
			path: 'hardware/ticket',
			name: `${pre}ticket`,
			meta: {
				title: 'Receipt Printing',
				auth: ['store-set-hardware-ticket']
			},
			component: () => import('@/pages/setting/ticket/index')
		},
		{
			path: 'delivery/record',
			name: `${pre}deliveryRecord`,
			meta: {
				title: 'Delivery Records',
				auth: ['store-set-delivery-record']
			},
			component: () => import('@/pages/setting/deliveryRecord/index')
		},
		{
			path: `${Setting.routePre}/admin/index`,
			name: `${pre}admin`,
			meta: {
				title: 'Admin List',
				auth: ['store-admin-index']
			},
			component: () => import('@/pages/setting/admin/index')
		},
		{
			path: `${Setting.routePre}/set/table_code/index`,
			name: `${pre}table_code`,
			meta: {
				title: 'Table Code Settings',
				auth: ['store-set-table_code-index']
			},
			component: () => import('@/pages/setting/tableCode/index')
		},
		{
			path: `${Setting.routePre}/set/table_code/classify`,
			name: `${pre}tableCodeClassify`,
			meta: {
				title: 'Table Code Categories',
				auth: ['store-set-table_code-classify']
			},
			component: () => import('@/pages/setting/tableCode/classify')
		},
		{
			path: `${Setting.routePre}/set/table_code/list`,
			name: `${pre}tableCodeList`,
			meta: {
				title: 'Table Code List',
				auth: ['store-set-table_code-list']
			},
			component: () => import('@/pages/setting/tableCode/list')
		},
		{
			path: 'hardware/content/:id',
			name: `${pre}content`,
			meta: {
				title: 'Receipt Configuration',
				auth: ['store-set-hardware-content']
			},
			component: () => import('@/pages/setting/ticket/content')
		}
	]
};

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

const pre = 'product_';

export default {
  path: `${Setting.routePre}/product/`,
  name: 'product',
  header: 'product',
  meta: {
    // Authorization
    auth: ['store-product']
  },
  redirect: {
    name: `${pre}productList`
  },
  component: BasicLayout,
  children: [
    {
      path: 'index',
      name: `${pre}productList`,
      meta: {
        title: 'Product List',
        auth: ['store-product-index']
      },
      component: () => import('@/pages/product/productList')
    },
    {
      path: 'product_attr',
      name: `${pre}productAttr`,
      meta: {
        auth: ['store-product-product-attr'],
        title: 'Product Attributes'
      },
      component: () => import('@/pages/product/productAttr')
    },
    {
      path: 'product_reply',
      name: `${pre}productReply`,
      meta: {
        title: 'Product Reviews',
        auth: ['store-product-product_reply']
      },
      component: () => import('@/pages/product/productReply')
    },
    {
      path: 'shipping_template',
      name: `${pre}shippingTemplate`,
      meta: {
        auth: ['store-shipping_template'],
        title: 'Shipping Templates'
      },
      component: () => import('@/pages/product/shippingTemplates')
    },
    {
      path: 'edit_product/:id?',
      name: `${pre}productEdit`,
      meta: {
        title: 'Edit Product',
        auth: ['store-product-product_reply']
      },
      component: () => import('@/pages/product/productEdit')
    },
    {
      path: 'category',
      name: `${pre}category`,
      meta: {
        title: 'Product Categories',
        auth: ['store-product-category-index']
      },
      component: () => import('@/pages/product/category')
    }
  ]
};

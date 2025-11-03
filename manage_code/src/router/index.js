	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import discussyisheng from '@/views/discussyisheng/list'
	import binglidangan from '@/views/binglidangan/list'
	import address from '@/views/address/list'
	import shangpinxinxi from '@/views/shangpinxinxi/list'
	import yuyuexinxi from '@/views/yuyuexinxi/list'
	import lingyangxinxi from '@/views/lingyangxinxi/list'
	import storeup from '@/views/storeup/list'
	import dongwuzhonglei from '@/views/dongwuzhonglei/list'
	import users from '@/views/users/list'
	import cart from '@/views/cart/list'
	import liulangdongwuxinxi from '@/views/liulangdongwuxinxi/list'
	import forum from '@/views/forum/list'
	import yonghu from '@/views/yonghu/list'
	import discussliulangdongwuxinxi from '@/views/discussliulangdongwuxinxi/list'
	import chat from '@/views/chat/list'
	import discussshangpinxinxi from '@/views/discussshangpinxinxi/list'
	import orders from '@/views/orders/list'
	import config from '@/views/config/list'
	import yisheng from '@/views/yisheng/list'
	import yishengRegister from '@/views/yisheng/register'
	import yishengCenter from '@/views/yisheng/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/yishengCenter',
			name: '医生个人中心',
			component: yishengCenter
		}
		,{
			path: '/news',
			name: '宠物资讯',
			component: news
		}
		,{
			path: '/discussyisheng',
			name: '医生评论',
			component: discussyisheng
		}
		,{
			path: '/binglidangan',
			name: '病历档案',
			component: binglidangan
		}
		,{
			path: '/address',
			name: '地址',
			component: address
		}
		,{
			path: '/shangpinxinxi',
			name: '商品信息',
			component: shangpinxinxi
		}
		,{
			path: '/yuyuexinxi',
			name: '预约信息',
			component: yuyuexinxi
		}
		,{
			path: '/lingyangxinxi',
			name: '领养信息',
			component: lingyangxinxi
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/dongwuzhonglei',
			name: '动物种类',
			component: dongwuzhonglei
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/cart',
			name: '购物车',
			component: cart
		}
		,{
			path: '/liulangdongwuxinxi',
			name: '流浪动物信息',
			component: liulangdongwuxinxi
		}
		,{
			path: '/forum',
			name: '我的发布',
			component: forum
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/discussliulangdongwuxinxi',
			name: '流浪动物信息评论',
			component: discussliulangdongwuxinxi
		}
		,{
			path: '/chat',
			name: '在线交流',
			component: chat
		}
		,{
			path: '/discussshangpinxinxi',
			name: '商品信息评论',
			component: discussshangpinxinxi
		}
		,{
			path: '/orders',
			name: '订单管理',
			component: orders
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/yisheng',
			name: '医生',
			component: yisheng
		}
		]
	},
	{
		path: '/yishengRegister',
		name: '医生注册',
		component: yishengRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router

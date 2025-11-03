const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '医生管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'医生',
							url:'/index/yishengList'
						},
					]
				},
				{
					name: '论坛交流',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'论坛交流',
							url:'/index/forumList'
						},
					]
				},
				{
					name: '商品信息',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'商品信息',
							url:'/index/shangpinxinxiList'
						},
					]
				},
				{
					name: '在线交流',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'在线交流',
							url:'chat'
						},
					]
				},
				{
					name: '宠物资讯',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'宠物资讯',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '流浪动物信息',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'流浪动物信息',
							url:'/index/liulangdongwuxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "宠物管理系统"
        } 
    }
}
export default config

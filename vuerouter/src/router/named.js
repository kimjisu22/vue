import MainNav from '@/components/MainNav.vue'
import NamedView from '@/components/NamedView.vue'
import ProfilePage from '@/components/ProfilePage.vue'
import RightNav from '@/components/RightNav.vue'


const routes = [{
    path:'/named',
    component: NamedView,
    children: [{
        path: '',
        components: {
            default: ProfilePage,
            LeftSidebar: MainNav,
            RightSidebar: RightNav
        }
    }]  
}, {
    path: '/settings',
    component: UserSettings,
    children: [{
        path: 'emails',
        components: {
            default: UserEmailsSubscriptions
        }
    }, {
        path: 'profile',
        components: {
            default: UserProfile,
            helper: UserProfilePreview
        }
    }]
}]

export default routes
    
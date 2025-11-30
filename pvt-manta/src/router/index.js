import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import MessageView from '@/views/message/MessageView.vue'
import MessageDetailView from '@/views/message/MessageDetailView.vue'
import MypageView from '@/views/mypage/MypageView.vue'
import MypageDetailView from '@/views/mypage/MypageDetailView.vue'
import HealthView from '@/views/health/HealthView.vue'
import MessageFormView from '@/views/message/MessageFormView.vue'
import SchoolCalendarView from '@/views/school/CalendarView.vue'
import SchoolView from '@/views/school/SchoolView.vue'
import SchoolDetailView from '@/views/school/DetailView.vue'
import HealthCalendarView from '@/views/health/CalendarView.vue'
import RoomView from '@/views/room/RoomView.vue'
import RoomDetailView from '@/views/room/RoomDetailView.vue'
import RoomThreadView from '@/views/room/RoomThreadView.vue'
import RoomNewThreadView from '@/views/room/RoomNewThreadView.vue'
import SignupView from '@/views/signup/SignupView.vue'
import SignupInputView from '@/views/signup/SignupInputView.vue'
import SignupSelectView from '@/views/signup/SignupSelectView.vue'
import SignupLineView from '@/views/signup/SignupLineView.vue'
import SignupMailView from '@/views/signup/SignupMailView.vue'
import GeneralView from '@/views/general/GeneralView.vue'
import GeneralSplashView from '@/views/general/GeneralSplashView.vue'
import GeneralLoadingInView from '@/views/general/GeneralLoadingInView.vue'
import GeneralLoadingAfterView from '@/views/general/GeneralLoadingAfterView.vue'
import GeneralAddressRemoveView from '@/views/general/GeneralAddressRemoveView.vue'
import GeneralPrivacyView from '@/views/general/GeneralPrivacyView.vue'
import GeneralRelationshipView from '@/views/general/GeneralRelationshipView.vue'
import GeneralTermsView from '@/views/general/GeneralTermsView.vue'
import ErrView from '@/views/err/ErrView.vue'
import ErrAppView from '@/views/err/ErrAppView.vue'
import ErrErrView from '@/views/err/ErrErrView.vue'
import ErrSigninView from '@/views/err/ErrSigninView.vue'
import ErrTimeoutView from '@/views/err/ErrTimeoutView.vue'
import ErrMaintenanceView from '@/views/err/ErrMaintenanceView.vue'
import AddContactView from '@/views/addContact//AddContactView.vue'
import AddLineView from '@/views/addContact/line/AddLineView.vue'
import AddMailView from '@/views/addContact/mailAddress/AddMailView.vue'
import AddAppView from '@/views/addContact/app/AddAppView.vue'
import MailCheckView from '@/views/addContact/mailAddress/MailCheckView.vue'
import LINECheckView from '@/views/addContact/line/LINECheckView.vue'
import AppCheckView from '@/views/addContact/app/AppCheckView.vue'
import MailInputView from '@/views/addContact/mailAddress/MailInputView.vue'
import LINEInputView from '@/views/addContact/line/LINEInputView.vue'
import AppInputView from '@/views/addContact/app/AppInputView.vue'
import HealthDetailView from '@/views/health/DetailView.vue'
import MessageNoQueView from '@/views/message/MessageNoQueView.vue'
import MessagePswView from '@/views/message/MessagePswView.vue'
import RoomTermsView from '@/views/room/RoomTermsView.vue'
import NewsView from '@/views/news/NewsView.vue'
import CallCenterView from '@/views/callcenter/CallCenterView.vue'
import SigninView from '@/views/signin/SigninView.vue'
import SignoutView from '@/views/signout/SignoutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dummy',
      component: HomeView,
    },
    {
      path: '/message',
      name: 'message',
      component: MessageView,
    },
    {
      path: '/message/detail',
      name: 'message_detail',
      component: MessageDetailView,
    },
    {
      path: '/message/form',
      name: 'message_form',
      component: MessageFormView,
    },
    {
      path: '/message/no-que',
      name: 'message_no-que',
      component: MessageNoQueView,
    },
    {
      path: '/message/psw',
      name: 'message_psw',
      component: MessagePswView,
    },

    {
      path: '/mypage',
      name: 'mypage',
      component: MypageView,
    },
    {
      path: '/mypage/detail',
      name: 'mypage_detail',
      component: MypageDetailView,
    },
    {
      path: '/health',
      name: 'health',
      component: HealthView,
    },
    {
      path: '/school/calendar',
      name: 'schoolCalendar',
      component: SchoolCalendarView,
    },
    {
      path: '/school',
      name: 'school',
      component: SchoolView,
    },
    {
      path: '/school/detail',
      name: 'schoolDetail',
      component: SchoolDetailView,
    },
    {
      path: '/health/calendar',
      name: 'healthCalendar',
      component: HealthCalendarView,
    },
    {
      path: '/room',
      name: 'room',
      component: RoomView,
    },
    {
      path: '/room/terms',
      name: 'room_terms',
      component: RoomTermsView,
    },
    {
      path: '/room/detail',
      name: 'room_detail',
      component: RoomDetailView,
    },
    {
      path: '/room/thread',
      name: 'room_thread',
      component: RoomThreadView,
    },
    {
      path: '/room/new-thread',
      name: 'room_new-thread',
      component: RoomNewThreadView,
    },
    {
      path: '/add-contact',
      name: 'addContact',
      component: AddContactView,
    },
    {
      path: '/add-mail',
      name: 'add-mail',
      component: AddMailView,
    },
    {
      path: '/add-line',
      name: 'add-line',
      component: AddLineView,
    },
    {
      path: '/add-app',
      name: 'add-app',
      component: AddAppView,
    },
    {
      path: '/add-mail/check',
      name: 'mail-check',
      component: MailCheckView,
    },
    {
      path: '/add-line/check',
      name: 'line-check',
      component: LINECheckView,
    },
    {
      path: '/add-app/check',
      name: 'app-check',
      component: AppCheckView,
    },
    {
      path: '/add-mail/input',
      name: 'mail-input',
      component: MailInputView,
    },
    {
      path: '/add-line/input',
      name: 'line-input',
      component: LINEInputView,
    },
    {
      path: '/add-app/input',
      name: 'app-input',
      component: AppInputView,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignupView,
    },
    {
      path: '/signup/input',
      name: 'signupInput',
      component: SignupInputView,
    },
    {
      path: '/signup/select',
      name: 'signupSelect',
      component: SignupSelectView,
    },
    {
      path: '/signup/line',
      name: 'signupLine',
      component: SignupLineView,
    },
    {
      path: '/signup/mail',
      name: 'signupMail',
      component: SignupMailView,
    },
    {
      path: '/general',
      name: 'general',
      component: GeneralView,
    },
    {
      path: '/general/splash',
      name: 'general_splash',
      component: GeneralSplashView,
    },
    {
      path: '/general/loading-in',
      name: 'general_loading-in',
      component: GeneralLoadingInView,
    },
    {
      path: '/general/loading-after',
      name: 'general_loading-after',
      component: GeneralLoadingAfterView,
    },
    {
      path: '/general/address-remove',
      name: 'general_address-remove',
      component: GeneralAddressRemoveView,
    },
    {
      path: '/general/privacy',
      name: 'general_privacy',
      component: GeneralPrivacyView,
    },
    {
      path: '/general/relationship',
      name: 'general_relationship',
      component: GeneralRelationshipView,
    },
    {
      path: '/general/terms',
      name: 'general_terms',
      component: GeneralTermsView,
    },
    {
      path: '/err',
      name: 'err',
      component: ErrView,
    },
    {
      path: '/err/app',
      name: 'err_app',
      component: ErrAppView,
    },
    {
      path: '/err/err',
      name: 'err_err',
      component: ErrErrView,
    },
    {
      path: '/err/signin',
      name: 'err_signin',
      component: ErrSigninView,
    },
    {
      path: '/err/timeout',
      name: 'err_timeout',
      component: ErrTimeoutView,
    },
    {
      path: '/err/maintenance',
      name: 'err_maintenance',
      component: ErrMaintenanceView,
    },
    {
      path: '/health/detail',
      name: 'healthDetail',
      component: HealthDetailView,
    },
    {
      path: '/news',
      name: 'news',
      component: NewsView,
    },
    {
      path: '/callcenter',
      name: 'callcenter',
      component: CallCenterView,
    },
    {
      path: '/signin',
      name: 'signin',
      component: SigninView,
    },
    {
      path: '/signout',
      name: 'signout',
      component: SignoutView,
    },
  ],
  scrollBehavior() {
    return {
      top: 0,
    }
  },
})

export default router

import { CoreMenu } from '@core/types';

//? DOC: http://localhost:7777/demo/vuexy-angular-admin-dashboard-template/documentation/guide/development/navigation-menus.html#interface

export const menu: CoreMenu[] = [
  // Dashboard
  {
    id: 'reports',
    title: 'Trang chủ',
    translate: 'Trang chủ',
    type: 'item',
    // role: ['Admin'], //? To hide collapsible based on user role
    icon: 'home',
    url: 'dashboard/home',
  },


  {
    id: 'transaction-management',
    type: 'section',
    title: 'Thanh toán',
    translate: '',
    icon: 'package',
    children: [
      // {
      //   id: 'users',
      //   title: 'Online Payment',
      //   translate: '',
      //   type: 'item',
      //   icon: 'credit-card',
      //   url: 'online-payment/qr'
      // },
      {
        id: 'users',
        title: 'Transactions',
        role: ['AIRTIME_TOPUP', 'VOICE_OTP'],
        translate: '',
        type: 'item',
        icon: 'box',
        url: 'payment/list'
      },

    ]
  },



  {
    id: 'users',
    type: 'section',
    title: 'Khác',
    translate: '',
    icon: 'package',
    children: [

      {
        id: 'balance_fluctuations',
        title: 'TT cá nhân',
        translate: '',
        type: 'item',
        icon: 'info',
        url: 'profile/user-info',
      },
    ]
  },


];

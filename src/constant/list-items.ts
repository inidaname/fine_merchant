import {
  RiBankLine,
  // RiBankLine,
  RiBriefcase4Line,
  // RiCalendarLine,
  // RiCustomerServiceLine,
  RiExchangeLine,
  RiGroupLine,
  // RiGuideLine,
  RiLayoutGridLine,
  // RiNotification3Line,
  // RiSecurePaymentLine,
  RiShape2Fill,
  RiWalletLine,
} from '@constant/other-icons';

export const dashboardList = [
  {
    link: '/',
    text: 'dashboard',
    Icon: RiLayoutGridLine,
  },
];

export const productList = [
  {
    link: '/accounts-wallets',
    text: 'accounts_wallets',
    children: [
      // {
      //   link: '/accounts-wallets/overview',
      //   text: 'overview',
      //   Icon: RiBankCard2Line,
      // },
      {
        link: '/accounts-wallets/accounts',
        text: 'accounts',
        Icon: RiBankLine,
      },
      {
        link: '/accounts-wallets/wallets',
        text: 'wallets',
        Icon: RiWalletLine,
      },
    ],
  },
  {
    link: '/payments',
    text: 'payments',
    // Icon: RiSecurePaymentLine,
    children: [
      {
        link: '/payments/transactions',
        text: 'transactions',
        Icon: RiExchangeLine,
      },
      // {
      //   link: '/payments/dispute-settlement',
      //   text: 'dispute-settlement',
      //   Icon: RiBankLine,
      // },
      // {
      //   link: '/payments/settings',
      //   text: 'settings',
      //   Icon: RiCalendarLine,
      // },
    ],
  },
  // {
  //   link: "/loans",
  //   text: "Loans",
  //   children: [
  //     {
  //       link: "",
  //       text: "",
  //       Icon: Square2StackIcon,
  //     },
  //   ],
  // },
  // {
  //   link: "/investments",
  //   text: "Investments",
  //   children: [
  //     {
  //       link: "",
  //       text: "",
  //       Icon: Square2StackIcon,
  //     },
  //   ],
  // },
  // {
  //   link: "/cards",
  //   text: "cards",
  //   Icon: RiBankCard2Line,
  //   // children: [
  //   //   {
  //   //     link: "",
  //   //     text: "",
  //   //     Icon: Square2StackIcon,
  //   //   },
  //   // ],
  // },
  // {
  //   link: "/complaince",
  //   text: "Complaince",
  //   children: [
  //     {
  //       link: "",
  //       text: "",
  //       Icon: Square2StackIcon,
  //     },
  //   ],
  // },
];

export const settingsNavList = [
  {
    link: '/business',
    text: 'manage_business',
    Icon: RiBriefcase4Line,
  },
  // {
  //   link: '/notifications',
  //   text: 'notifications',
  //   Icon: RiNotification3Line,
  // },
  {
    link: '/managers',
    text: 'roles_management',
    Icon: RiGroupLine,
  },
];

export const resourceNavList = [
  {
    link: '/api_integration',
    text: 'api_integration',
    Icon: RiShape2Fill,
  },
  // {
  //   link: '/take_tour',
  //   text: 'take_tour',
  //   Icon: RiGuideLine,
  // },
  // {
  //   link: '/support',
  //   text: 'support',
  //   Icon: RiCustomerServiceLine,
  // },
];

export const SIDESTEPS: (keyof BusinessLayout)[] = [
  'business_details',
  'address',
  'shareholder',
  'business_document',
];

export const LIST_SERVICES = [
  {
    name: 'accounts_wallets',
    description: 'accounts_wallets_description',
    isDisabled: false,
    isChecked: true,
  },
  {
    name: 'payments',
    description: 'payment_description',
    isDisabled: true,
    isChecked: false,
  },
  {
    name: 'loans',
    description: 'loans_description',
    isDisabled: true,
    isChecked: false,
  },
  {
    name: 'cards',
    description: 'cards_description',
    isDisabled: true,
    isChecked: false,
  },
  {
    name: 'complaince',
    description: 'complaince_description',
    isDisabled: true,
    isChecked: false,
  },
  {
    name: 'investments',
    description: 'investments_description',
    isDisabled: true,
    isChecked: false,
  },
];

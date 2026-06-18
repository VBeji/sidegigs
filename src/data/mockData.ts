import { User, Task, Transaction, Category } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Chinedu Okafor',
    phone: '+234 803 123 4567',
    email: 'chinedu@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ninVerified: true,
    bvnVerified: true,
    ninNumber: '21345678901',
    bvnNumber: '22345678901',
    walletBalance: 45000,
    escrowLocked: 15000,
    rating: 4.9,
    completedJobs: 24,
    role: 'poster',
    location: 'Lekki Phase 1, Lagos',
    virtualAccount: {
      bankName: 'PalmPay Virtual',
      accountNumber: '9031234567',
      accountName: 'OgaWork - Chinedu Okafor'
    }
  },
  {
    id: 'user-2',
    name: 'Amina Yusuf',
    phone: '+234 802 987 6543',
    email: 'amina.clean@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ninVerified: true,
    bvnVerified: true,
    ninNumber: '89345678123',
    bvnNumber: '88345678123',
    walletBalance: 8500,
    escrowLocked: 0,
    rating: 4.8,
    completedJobs: 42,
    role: 'artisan',
    location: 'Yaba / Akoka, Lagos',
    virtualAccount: {
      bankName: 'OPay Virtual',
      accountNumber: '8029876543',
      accountName: 'OgaWork - Amina Yusuf'
    }
  },
  {
    id: 'user-3',
    name: 'Babajide Owolabi',
    phone: '+234 814 555 7788',
    email: 'jide.repairs@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    ninVerified: true,
    bvnVerified: false,
    ninNumber: '55345678999',
    walletBalance: 2500,
    escrowLocked: 500,
    rating: 4.7,
    completedJobs: 19,
    role: 'artisan',
    location: 'Ikeja / Allen, Lagos',
    virtualAccount: {
      bankName: 'Moniepoint Virtual',
      accountNumber: '8145557788',
      accountName: 'OgaWork - Babajide Owolabi'
    }
  },
  {
    id: 'user-4',
    name: 'Ngozi Eze (New User)',
    phone: '+234 809 333 1122',
    email: 'ngozi@example.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    ninVerified: false,
    bvnVerified: false,
    walletBalance: 0,
    escrowLocked: 0,
    rating: 0,
    completedJobs: 0,
    role: 'both',
    location: 'Surulere, Lagos',
    virtualAccount: {
      bankName: 'Wema Bank Virtual',
      accountNumber: '8093331122',
      accountName: 'OgaWork - Ngozi Eze'
    }
  },
  {
    id: 'user-admin',
    name: 'System Admin (OgaWork)',
    phone: '+234 800 111 2233',
    email: 'admin@ogawork.ng',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    ninVerified: true,
    bvnVerified: true,
    ninNumber: '11111111111',
    bvnNumber: '22222222222',
    walletBalance: 1250000,
    escrowLocked: 0,
    rating: 5.0,
    completedJobs: 150,
    role: 'both',
    location: 'Lagos Headquarters',
    isAdmin: true,
    virtualAccount: {
      bankName: 'Providus Bank',
      accountNumber: '9900112233',
      accountName: 'OgaWork Admin Escrow'
    }
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'errands',
    name: 'Errands & Fuel',
    icon: 'Fuel',
    description: 'Buy fuel, market runs, pickup & delivery',
    color: 'bg-amber-500'
  },
  {
    id: 'cleaning',
    name: 'Cleaning & Party Cleanup',
    icon: 'Sparkles',
    description: 'Room cleaning, after-party cleanup, dish washing',
    color: 'bg-blue-500'
  },
  {
    id: 'laundry',
    name: 'Laundry & Drycleaning',
    icon: 'Shirt',
    description: 'Washing shoes, ironing clothes, dry cleaning',
    color: 'bg-indigo-500'
  },
  {
    id: 'repairs',
    name: 'Repairs & Artisan',
    icon: 'Wrench',
    description: 'Generator repair, plumbing, electrical, carpentry',
    color: 'bg-emerald-500'
  },
  {
    id: 'moving',
    name: 'Moving & Heavy Lifting',
    icon: 'Truck',
    description: 'Relocation help, carrying heavy items, offloading',
    color: 'bg-purple-500'
  },
  {
    id: 'other',
    name: 'Other Tasks',
    icon: 'MoreHorizontal',
    description: 'Any custom task or miscellaneous gig',
    color: 'bg-slate-500'
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Urgent: Get me 10 Litres of Fuel from NNPC',
    description: 'I need someone to queue at NNPC mega station along Lekki-Epe express, buy 10 litres of petrol, and bring it to my apartment in Lekki Phase 1. I will pay for the fuel separately upon receipt or transfer directly. This budget is for your stress and transport.',
    category: 'errands',
    location: 'Lekki Phase 1, Lagos',
    distance: '2.4 km away',
    budget: 4000,
    posterId: 'user-1',
    posterName: 'Chinedu Okafor',
    posterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.9,
    posterVerified: true,
    status: 'open',
    createdAt: '10 mins ago',
    bargainOffers: [
      {
        id: 'bargain-1',
        taskId: 'task-1',
        artisanId: 'user-3',
        artisanName: 'Babajide Owolabi',
        artisanAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        artisanRating: 4.7,
        proposedAmount: 6000,
        note: 'Bros, fuel queue is very long today at NNPC. Add ₦2,000 make I rush go get am now now.',
        createdAt: '5 mins ago',
        status: 'pending'
      }
    ]
  },
  {
    id: 'task-2',
    title: 'Clean 3-Bedroom Flat after Birthday Party',
    description: 'Had a house party last night. Need a thorough cleaning of the living room, kitchen, and 3 bedrooms. Mopping floors, packing empty bottles, and washing dishes. Cleaning supplies are available at the house.',
    category: 'cleaning',
    location: 'Yaba / Akoka, Lagos',
    distance: '4.1 km away',
    budget: 12000,
    posterId: 'user-1',
    posterName: 'Chinedu Okafor',
    posterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.9,
    posterVerified: true,
    status: 'open',
    createdAt: '1 hour ago',
    bargainOffers: []
  },
  {
    id: 'task-3',
    title: 'Wash 4 pairs of Sneakers & 1 Timberland boot',
    description: 'Need professional hand washing for my white sneakers and suede boots. Must be washed carefully without damaging the fabric and dried properly.',
    category: 'laundry',
    location: 'Ikeja GRA, Lagos',
    distance: '6.8 km away',
    budget: 5000,
    posterId: 'user-1',
    posterName: 'Chinedu Okafor',
    posterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.9,
    posterVerified: true,
    status: 'assigned',
    assignedArtisanId: 'user-2',
    assignedArtisanName: 'Amina Yusuf',
    assignedArtisanAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    assignedArtisanPhone: '+234 802 987 6543',
    commitmentFeePaid: 250,
    platformCommission: 300,
    createdAt: '3 hours ago',
    bargainOffers: []
  },
  {
    id: 'task-4',
    title: 'Fix Leaking Kitchen Sink Pipe & Tap',
    description: 'Water is dripping beneath the kitchen sink. Needs urgent plumber to replace the flex pipe or tighten the fittings.',
    category: 'repairs',
    location: 'Surulere, Lagos',
    distance: '5.5 km away',
    budget: 7000,
    posterId: 'user-4',
    posterName: 'Ngozi Eze',
    posterAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    posterRating: 0,
    posterVerified: false,
    status: 'completed',
    assignedArtisanId: 'user-3',
    assignedArtisanName: 'Babajide Owolabi',
    assignedArtisanAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    assignedArtisanPhone: '+234 814 555 7788',
    commitmentFeePaid: 350,
    platformCommission: 450,
    createdAt: '1 day ago',
    completionProof: {
      photoUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&auto=format&fit=crop&q=80',
      note: 'Replaced the PVC trap and tested with full water pressure. No more leaks oga.',
      submittedAt: 'Yesterday, 4:30 PM'
    },
    bargainOffers: []
  },
  {
    id: 'task-5',
    title: 'Iron 15 Corporate Shirts & 5 Trousers',
    description: 'Need crisp steam ironing for my work clothes for the week. Hangers are provided.',
    category: 'laundry',
    location: 'Victoria Island, Lagos',
    distance: '1.8 km away',
    budget: 6000,
    posterId: 'user-1',
    posterName: 'Chinedu Okafor',
    posterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.9,
    posterVerified: true,
    status: 'open',
    createdAt: '4 hours ago',
    bargainOffers: []
  },
  {
    id: 'task-6',
    title: 'Help me move furniture from 2nd floor apartment',
    description: 'I am relocating from Yaba to Surulere. Need 2-3 strong guys to help carry a bed frame, wardrobe, table, and 4 chairs down from the 2nd floor and load into a truck. Truck is already arranged.',
    category: 'moving',
    location: 'Yaba / Akoka, Lagos',
    distance: '3.2 km away',
    budget: 15000,
    posterId: 'user-2',
    posterName: 'Amina Yusuf',
    posterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.8,
    posterVerified: true,
    status: 'open',
    createdAt: '30 mins ago',
    bargainOffers: []
  },
  {
    id: 'task-7',
    title: 'Fix generator that is not starting',
    description: 'My Sumec Firman 3500 generator refuses to start after last night power outage. Needs experienced generator mechanic to diagnose and fix. Possibly spark plug or carburetor issue.',
    category: 'repairs',
    location: 'Ikeja / Allen, Lagos',
    distance: '2.1 km away',
    budget: 8000,
    posterId: 'user-3',
    posterName: 'Babajide Owolabi',
    posterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    posterRating: 4.7,
    posterVerified: true,
    status: 'open',
    createdAt: '15 mins ago',
    bargainOffers: []
  },
  {
    id: 'task-8',
    title: 'Buy me provisions from Shoprite Lekki',
    description: 'Need someone to do a quick grocery run at Shoprite Lekki Mall. List: 2 loaves of bread, 1 crate of eggs, 5L groundnut oil, 2 packs of spaghetti, and 1 bag of rice (5kg). I will transfer money for the items plus your fee.',
    category: 'errands',
    location: 'Lekki Phase 1, Lagos',
    distance: '1.5 km away',
    budget: 5000,
    posterId: 'user-4',
    posterName: 'Ngozi Eze',
    posterAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    posterRating: 0,
    posterVerified: false,
    status: 'open',
    createdAt: '5 mins ago',
    bargainOffers: []
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    userId: 'user-1',
    type: 'deposit',
    amount: 50000,
    description: 'Wallet Top-up via Paystack (GTBank)',
    date: '2026-05-10 10:15 AM',
    reference: 'PSTK-98237492',
    status: 'success'
  },
  {
    id: 'tx-2',
    userId: 'user-1',
    type: 'escrow_lock',
    amount: 5000,
    description: 'Escrow Lock for Task: Wash 4 pairs of Sneakers',
    date: '2026-05-12 02:30 PM',
    reference: 'ESC-TASK-3',
    status: 'success'
  },
  {
    id: 'tx-3',
    userId: 'user-2',
    type: 'commitment_fee',
    amount: 250,
    description: 'Commitment Fee deducted for selecting Task #3',
    date: '2026-05-12 02:35 PM',
    reference: 'COM-FEE-TASK-3',
    status: 'success'
  },
  {
    id: 'tx-4',
    userId: 'user-3',
    type: 'escrow_release',
    amount: 6550, // 7000 - 450 commission
    description: 'Payment Received for Task: Fix Leaking Kitchen Sink',
    date: '2026-05-11 05:00 PM',
    reference: 'REL-TASK-4',
    status: 'success'
  }
];

export type UserRole = 'poster' | 'artisan' | 'both';
export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  password?: string;
  avatar: string;
  ninVerified: boolean;
  bvnVerified: boolean;
  ninNumber?: string;
  bvnNumber?: string;
  walletBalance: number;
  escrowLocked: number;
  rating: number;
  completedJobs: number;
  role: UserRole;
  location: string;
  isAdmin?: boolean;
  referralCode?: string;
  referredBy?: string;
  referralEarnings?: number;
  virtualAccount?: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
}

export interface BargainOffer {
  id: string;
  taskId: string;
  artisanId: string;
  artisanName: string;
  artisanAvatar: string;
  artisanRating: number;
  proposedAmount: number;
  note: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export type TaskStatus = 'open' | 'bargaining' | 'assigned' | 'completed' | 'disputed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  distance?: string; // Simulated distance e.g. "3.2 km away"
  budget: number;
  posterId: string;
  posterName: string;
  posterAvatar: string;
  posterRating: number;
  posterVerified: boolean;
  status: TaskStatus;
  createdAt: string;
  assignedArtisanId?: string;
  assignedArtisanName?: string;
  assignedArtisanAvatar?: string;
  assignedArtisanPhone?: string;
  commitmentFeePaid?: number; // Fee deducted from artisan upon selection
  platformCommission?: number; // Fee deducted from poster
  completionProof?: {
    photoUrl: string;
    note: string;
    submittedAt: string;
  };
  disputeReason?: string;
  bargainOffers: BargainOffer[];
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'escrow_lock' | 'escrow_release' | 'commitment_fee' | 'commission_cut' | 'refund';
  amount: number;
  description: string;
  date: string;
  reference: string;
  status: 'success' | 'pending' | 'failed';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  taskId: string;
  taskTitle: string;
  participants: { id: string; name: string; avatar: string; phone: string }[];
  messages: ChatMessage[];
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
}

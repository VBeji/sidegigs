import React, { useState, useEffect } from 'react';
import { User, Task, Transaction, Theme, ChatThread } from './types';
import { INITIAL_USERS, INITIAL_TASKS, INITIAL_TRANSACTIONS, CATEGORIES } from './data/mockData';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { TaskCard } from './components/TaskCard';
import { TaskDetailModal } from './components/TaskDetailModal';
import { PostTaskModal } from './components/PostTaskModal';
import { WalletTab } from './components/WalletTab';
import { KYCVerification } from './components/KYCVerification';
import { BargainModal } from './components/BargainModal';
import { BusinessModelTab } from './components/BusinessModelTab';
import { PWAInstallModal } from './components/PWAInstallModal';
import { RegisterProModal } from './components/RegisterProModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactUsTab } from './components/ContactUsTab';
import { ChatPage } from './components/ChatPage';
import { AuthPage } from './components/AuthPage';
import { ProfileTab } from './components/ProfileTab';
import { RatingModal } from './components/RatingModal';
import { SettingsTab } from './components/SettingsTab';
import { PageHeader } from './components/PageHeader';
import { Search, Filter, Sparkles, MapPin, Plus, MessageCircle } from 'lucide-react';
import { signInUser, signUpUser, signOutUser, getProfile, getOpenTasks, createTask as dbCreateTask, updateTaskStatus, updateWalletBalance, recordTransaction, submitReview, supabase } from './lib/supabase';

// Add default passwords to seed users for login demo
const SEEDED_USERS: User[] = INITIAL_USERS.map(u => ({
  ...u,
  password: 'password123',
  referralCode: u.name.split(' ')[0].toUpperCase() + '-OW',
  referralEarnings: 0,
}));

const App: React.FC = () => {
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // State
  const [users, setUsers] = useState<User[]>(SEEDED_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>('user-1');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  
  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [bargainTask, setBargainTask] = useState<Task | null>(null);
  const [showPwaModal, setShowPwaModal] = useState<boolean>(false);
  const [showRegisterPro, setShowRegisterPro] = useState<boolean>(false);
  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [theme, setTheme] = useState<Theme>('dark');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [ratingTask, setRatingTask] = useState<Task | null>(null);

  // Chat State — seed with existing assigned task chat
  const [chatThreads, setChatThreads] = useState<ChatThread[]>([
    {
      id: 'chat-seed-1',
      taskId: 'task-3',
      taskTitle: 'Wash 4 pairs of Sneakers & 1 Timberland boot',
      participants: [
        { id: 'user-2', name: 'Amina Yusuf', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', phone: '+234 802 987 6543' },
        { id: 'user-1', name: 'Chinedu Okafor', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', phone: '+234 803 123 4567' }
      ],
      messages: [
        { id: 'msg-1', senderId: 'system', senderName: 'OgaWork', senderAvatar: '', text: 'Task "Wash 4 pairs of Sneakers & 1 Timberland boot" has been accepted. You can now communicate directly.', timestamp: '2:30 PM' },
        { id: 'msg-2', senderId: 'user-2', senderName: 'Amina Yusuf', senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', text: 'Good afternoon sir, I have accepted the task. Please where exactly in Ikeja GRA should I come pick up the sneakers?', timestamp: '2:32 PM' },
        { id: 'msg-3', senderId: 'user-1', senderName: 'Chinedu Okafor', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', text: 'Hello Amina! My address is 14B Joel Ogunnaike Street, near the GTBank. Call me when you get close.', timestamp: '2:35 PM' },
        { id: 'msg-4', senderId: 'user-2', senderName: 'Amina Yusuf', senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', text: 'Noted sir, I will be there by 4 PM today. The white sneakers — should I use any special detergent?', timestamp: '2:38 PM' }
      ],
      lastMessage: 'The white sneakers — should I use any special detergent?',
      lastMessageTime: '2:38 PM',
      unreadCount: 1
    }
  ]);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [locationRadius, setLocationRadius] = useState<string>('5km');
  const [showAllCategories, setShowAllCategories] = useState(false);

  // DB tasks (fetched from Supabase) vs local mock tasks
  const [dbTasks, setDbTasks] = useState<Task[]>([]);
  const [dbCompletedTasks, setDbCompletedTasks] = useState<Task[]>([]);
  const [dbTasksLoaded, setDbTasksLoaded] = useState(false);
  const [showMockData, setShowMockData] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // User geolocation
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [userLocationName, setUserLocationName] = useState('');

  // Fetch tasks from Supabase
  const refreshDbTasks = async () => {
    try {
      const data = await getOpenTasks();
      if (data && data.length > 0) {
        const mapped: Task[] = data.map((t: any) => ({
          id: t.id,
          title: t.title,
          description: t.description || '',
          category: t.category || 'other',
          location: t.location || 'Lagos',
          distance: '',
          budget: t.budget || 0,
          posterId: t.poster_id || '',
          posterName: 'User',
          posterAvatar: `https://ui-avatars.com/api/?name=U&background=10b981&color=fff&size=80&bold=true`,
          posterRating: 0,
          posterVerified: false,
          status: t.status || 'open',
          createdAt: new Date(t.created_at).toLocaleDateString(),
          bargainOffers: [],
          _fromDb: true,
        }));
        setDbTasks(mapped);
      }
      setDbTasksLoaded(true);
    } catch (err) {
      console.log('Could not fetch DB tasks, using fallback:', err);
      setDbTasksLoaded(true);
    }
  };

  // Fetch completed tasks from DB
  const refreshDbCompletedTasks = async () => {
    try {
      const { data } = await (await import('./lib/supabase')).supabase
        .from('tasks').select('*').in('status', ['completed','assigned']).order('created_at', { ascending: false }).limit(5);
      if (data && data.length > 0) {
        setDbCompletedTasks(data.map((t: any) => ({
          id: t.id, title: t.title, description: t.description || '', category: t.category || 'other',
          location: t.location || 'Lagos', distance: '', budget: t.budget || 0,
          posterId: t.poster_id || '', posterName: 'User',
          posterAvatar: `https://ui-avatars.com/api/?name=U&background=10b981&color=fff&size=80&bold=true`,
          posterRating: 0, posterVerified: false, status: t.status, createdAt: new Date(t.created_at).toLocaleDateString(),
          bargainOffers: [], _fromDb: true,
        })));
      }
    } catch {}
  };

  // Detect user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLat(pos.coords.latitude);
          setUserLng(pos.coords.longitude);
          // Reverse geocode to get city name (simple approach)
          setUserLocationName(`${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`);
        },
        () => { setUserLocationName('Lagos, Nigeria'); }
      );
    }
  }, []);

  // Fetch on mount
  useEffect(() => { 
    Promise.all([refreshDbTasks(), refreshDbCompletedTasks()]).finally(() => setIsLoading(false));
  }, []);

  // Current User Object
  const currentUser = users.find(u => u.id === currentUserId) || users[0];

  // Helper to update current user state
  const updateCurrentUser = (updater: (user: User) => User) => {
    setUsers(prev => prev.map(u => u.id === currentUserId ? updater(u) : u));
  };

  // Helper to update specific user state
  const updateUserById = (id: string, updater: (user: User) => User) => {
    setUsers(prev => prev.map(u => u.id === id ? updater(u) : u));
  };

  // Switch simulated user persona
  const handleSwitchUser = (userId: string) => {
    setCurrentUserId(userId);
    setSelectedTask(null);
    setBargainTask(null);
    setActiveTab('explore');
  };

  // ===== AUTH HANDLERS (Real Supabase) =====
  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    try {
      const { user } = await signInUser(email, password);
      if (!user) return false;

      // Fetch profile from Supabase
      const profile = await getProfile(user.id);
      
      // Add to local users state if not already there
      const localUser: User = {
        id: user.id,
        name: profile.name || email.split('@')[0],
        phone: profile.phone || '',
        email: profile.email || email,
        avatar: profile.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name || 'U')}&background=10b981&color=fff&size=150&bold=true`,
        ninVerified: profile.nin_verified || false,
        bvnVerified: profile.bvn_verified || false,
        walletBalance: profile.wallet_balance || 0,
        escrowLocked: profile.escrow_locked || 0,
        rating: profile.rating || 0,
        completedJobs: profile.completed_jobs || 0,
        role: profile.role || 'both',
        location: profile.location || '',
        referralCode: profile.referral_code || '',
        referredBy: profile.referred_by || undefined,
        referralEarnings: profile.referral_earnings || 0,
        isAdmin: profile.is_admin || false,
        virtualAccount: {
          bankName: 'Wema Bank Virtual',
          accountNumber: user.id.slice(0, 10).replace(/-/g, ''),
          accountName: `OgaWork - ${profile.name}`
        }
      };

      setUsers(prev => {
        const exists = prev.find(u => u.id === user.id);
        if (exists) return prev.map(u => u.id === user.id ? localUser : u);
        return [...prev, localUser];
      });
      setCurrentUserId(user.id);
      setIsLoggedIn(true);
      return true;
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  };

  const handleRegister = async (data: { name: string; email: string; phone: string; password: string; location: string; role: 'poster' | 'artisan' | 'both'; referralCode?: string }) => {
    try {
      const result = await signUpUser(data.email, data.password, {
        name: data.name,
        phone: data.phone,
        location: data.location,
        role: data.role,
        referralCode: data.referralCode,
      });

      const newUser: User = {
        id: result.userId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=10b981&color=fff&size=150&bold=true`,
        ninVerified: false,
        bvnVerified: false,
        walletBalance: 0,
        escrowLocked: 0,
        rating: 0,
        completedJobs: 0,
        role: data.role,
        location: data.location,
        referralCode: result.referralCode,
        referralEarnings: 0,
        virtualAccount: {
          bankName: 'Wema Bank Virtual',
          accountNumber: result.userId.slice(0, 10).replace(/-/g, ''),
          accountName: `OgaWork - ${data.name}`
        }
      };

      setUsers(prev => [...prev, newUser]);
      setCurrentUserId(result.userId);
      setIsLoggedIn(true);
    } catch (err) {
      console.error('Register error:', err);
      throw err;
    }
  };

  const handleLogout = async () => {
    await signOutUser();
    setIsLoggedIn(false);
    setActiveTab('explore');
  };

  // Create chat thread between two users for a task
  const createChatThread = (taskId: string, taskTitle: string, artisan: User, poster: User) => {
    // Check if thread already exists for this task
    const exists = chatThreads.find(t => t.taskId === taskId);
    if (exists) return;

    const newThread: ChatThread = {
      id: `chat-${Date.now()}`,
      taskId,
      taskTitle,
      participants: [
        { id: artisan.id, name: artisan.name, avatar: artisan.avatar, phone: artisan.phone },
        { id: poster.id, name: poster.name, avatar: poster.avatar, phone: poster.phone }
      ],
      messages: [
        {
          id: `msg-sys-${Date.now()}`,
          senderId: 'system',
          senderName: 'OgaWork',
          senderAvatar: '',
          text: `Task "${taskTitle}" has been accepted. You can now communicate directly. Be professional and stay safe!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ],
      lastMessage: 'Task accepted — start chatting!',
      lastMessageTime: 'Just now',
      unreadCount: 1
    };

    setChatThreads(prev => [newThread, ...prev]);
  };

  // Send message in a chat thread — saves to DB
  const handleSendMessage = async (threadId: string, text: string) => {
    const thread = chatThreads.find(t => t.id === threadId);
    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return { ...t, messages: [...t.messages, newMsg], lastMessage: text, lastMessageTime: 'Just now', unreadCount: 0 };
      }
      return t;
    }));

    // Save to DB
    if (thread) {
      try {
        await supabase.from('chat_messages').insert({
          task_id: thread.taskId,
          sender_id: currentUser.id,
          message: text,
        });
      } catch (e) { console.error('Chat DB error:', e); }
    }
  };

  // Post Task Handler — saves to Supabase DB
  const handlePostTask = async (taskData: { title: string; category: string; description: string; location: string; budget: number }) => {
    const platformCommission = Math.round(taskData.budget * 0.05);
    const totalRequired = taskData.budget + platformCommission;

    if (currentUser.walletBalance < totalRequired) {
      alert('Insufficient wallet balance to lock escrow for this job. Please fund your wallet.');
      return;
    }

    try {
      // Save task to Supabase DB
      const dbTask = await dbCreateTask({
        title: taskData.title,
        description: taskData.description,
        category: taskData.category,
        location: taskData.location,
        budget: taskData.budget,
        poster_id: currentUser.id,
        platform_commission: platformCommission,
      });

      // Update wallet in DB
      const newBalance = currentUser.walletBalance - totalRequired;
      const newEscrow = currentUser.escrowLocked + totalRequired;
      await updateWalletBalance(currentUser.id, newBalance);

      // Record transaction in DB
      await recordTransaction({
        user_id: currentUser.id,
        type: 'escrow_lock',
        amount: totalRequired,
        description: `Escrow Lock for Task: ${taskData.title}`,
        reference: `ESC-${Date.now().toString().slice(-6)}`,
      });

      // Update local state
      updateCurrentUser(u => ({ ...u, walletBalance: newBalance, escrowLocked: newEscrow }));

      const newTask: Task = {
        id: dbTask?.id || `task-${Date.now()}`,
        title: taskData.title,
        description: taskData.description,
        category: taskData.category,
        location: taskData.location,
        distance: '',
        budget: taskData.budget,
        posterId: currentUser.id,
        posterName: currentUser.name,
        posterAvatar: currentUser.avatar,
        posterRating: currentUser.rating,
        posterVerified: currentUser.ninVerified || currentUser.bvnVerified,
        status: 'open',
        createdAt: 'Just now',
        platformCommission,
        bargainOffers: []
      };

      setTasks(prev => [newTask, ...prev]);
      setTransactions(prev => [{
        id: `tx-${Date.now()}`, userId: currentUser.id, type: 'escrow_lock', amount: totalRequired,
        description: `Escrow Lock for Task: ${taskData.title}`, date: 'Just now',
        reference: `ESC-${Date.now().toString().slice(-6)}`, status: 'success'
      }, ...prev]);

      // Refresh DB tasks
      refreshDbTasks();
      alert(`✅ Task posted to OgaWork! ₦${totalRequired.toLocaleString()} locked in escrow.`);
      setActiveTab('explore');
    } catch (err: any) {
      console.error('Post task error:', err);
      alert(`Failed to post task: ${err.message || 'Unknown error'}. Check console.`);
    }
  };

  // Direct Accept Task Handler (Artisan) — saves to Supabase
  const handleDirectAccept = async (task: Task) => {
    if (!currentUser.ninVerified) {
      alert('You must verify your NIN before accepting tasks.');
      setActiveTab('kyc');
      return;
    }

    const commitmentFee = 300;
    if (currentUser.walletBalance < commitmentFee) {
      alert(`You need at least ₦${commitmentFee} wallet balance for the commitment fee.`);
      setActiveTab('wallet');
      return;
    }

    try {
      // Update task in DB
      await updateTaskStatus(task.id, 'assigned', {
        assigned_artisan_id: currentUser.id,
        commitment_fee_paid: commitmentFee,
      });

      // Deduct commitment fee and update wallet in DB
      const newBalance = currentUser.walletBalance - commitmentFee;
      await updateWalletBalance(currentUser.id, newBalance);

      // Record transaction in DB
      await recordTransaction({
        user_id: currentUser.id,
        type: 'commitment_fee',
        amount: commitmentFee,
        description: `Commitment Fee for: ${task.title}`,
        reference: `COM-${Date.now().toString().slice(-6)}`,
      });

      // Update local state
      updateCurrentUser(u => ({ ...u, walletBalance: newBalance }));

      setTasks(prev => prev.map(t => t.id === task.id ? {
        ...t, status: 'assigned', assignedArtisanId: currentUser.id,
        assignedArtisanName: currentUser.name, assignedArtisanAvatar: currentUser.avatar,
        assignedArtisanPhone: currentUser.phone, commitmentFeePaid: commitmentFee
      } : t));

      // Also update in dbTasks
      setDbTasks(prev => prev.filter(t => t.id !== task.id));

      setTransactions(prev => [{
        id: `tx-${Date.now()}`, userId: currentUser.id, type: 'commitment_fee', amount: commitmentFee,
        description: `Commitment Fee for: ${task.title}`, date: 'Just now',
        reference: `COM-${Date.now().toString().slice(-6)}`, status: 'success'
      }, ...prev]);

      // Create chat thread
      const posterUser = users.find(u => u.id === task.posterId);
      if (posterUser) createChatThread(task.id, task.title, currentUser, posterUser);
    } catch (err: any) {
      console.error('Accept task error:', err);
      alert(`Failed: ${err.message || 'Unknown error'}`);
      return;
    }

    alert(`Task accepted! ₦${commitmentFee} commitment fee deducted. You can now chat with the poster.`);
    setActiveTab('chats');
  };

  // Open Bargain Modal Handler
  const handleOpenBargain = (task: Task) => {
    if (!currentUser.ninVerified) {
      alert('You must verify your NIN before bargaining on tasks.');
      setActiveTab('kyc');
      return;
    }
    setBargainTask(task);
  };

  // Submit Bargain Offer Handler
  const handleSubmitBargain = (taskId: string, proposedAmount: number, note: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const newOffer = {
          id: `bargain-${Date.now()}`,
          taskId,
          artisanId: currentUser.id,
          artisanName: currentUser.name,
          artisanAvatar: currentUser.avatar,
          artisanRating: currentUser.rating,
          proposedAmount,
          note,
          createdAt: 'Just now',
          status: 'pending' as const
        };
        return {
          ...t,
          status: t.status === 'open' ? 'bargaining' : t.status,
          bargainOffers: [newOffer, ...t.bargainOffers]
        };
      }
      return t;
    }));
  };

  // Accept Bargain Counter-Offer (Poster)
  const handleAcceptBargainOffer = (taskId: string, offerId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const offer = task.bargainOffers.find(o => o.id === offerId);
    if (!offer) return;

    const diff = offer.proposedAmount - task.budget;
    const additionalCommission = Math.round(diff * 0.05);
    const totalAdditionalRequired = diff + additionalCommission;

    if (currentUser.walletBalance < totalAdditionalRequired) {
      alert(`Insufficient wallet balance to cover the bargain increase of ₦${totalAdditionalRequired.toLocaleString()} (including 5% escrow fee). Please fund your wallet.`);
      setActiveTab('wallet');
      return;
    }

    // Deduct additional funds from poster wallet
    updateCurrentUser(u => ({
      ...u,
      walletBalance: u.walletBalance - totalAdditionalRequired,
      escrowLocked: u.escrowLocked + totalAdditionalRequired
    }));

    // Find artisan user to deduct commitment fee
    const artisanUser = users.find(u => u.id === offer.artisanId);
    const commitmentFee = 300;

    if (artisanUser && artisanUser.walletBalance >= commitmentFee) {
      updateUserById(offer.artisanId, u => ({
        ...u,
        walletBalance: u.walletBalance - commitmentFee
      }));
    }

    // Update task
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          budget: offer.proposedAmount,
          status: 'assigned',
          assignedArtisanId: offer.artisanId,
          assignedArtisanName: offer.artisanName,
          assignedArtisanAvatar: offer.artisanAvatar,
          assignedArtisanPhone: artisanUser?.phone || '+234 800 000 0000',
          commitmentFeePaid: commitmentFee,
          platformCommission: (t.platformCommission || 0) + additionalCommission,
          bargainOffers: t.bargainOffers.map(o => o.id === offerId ? { ...o, status: 'accepted' } : { ...o, status: 'rejected' })
        };
      }
      return t;
    }));

    // Add Transaction for additional escrow lock
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      userId: currentUser.id,
      type: 'escrow_lock',
      amount: totalAdditionalRequired,
      description: `Escrow Lock Adjustment for Bargain: ${task.title}`,
      date: 'Just now',
      reference: `ESC-ADJ-${Date.now().toString().slice(-6)}`,
      status: 'success'
    };

    setTransactions(prev => [newTx, ...prev]);

    // Create chat thread between artisan and poster
    if (artisanUser) {
      createChatThread(taskId, task.title, artisanUser, currentUser);
    }

    alert(`Counter-offer of ₦${offer.proposedAmount.toLocaleString()} accepted! You can now chat with ${offer.artisanName}.`);
  };

  // Submit Completion Proof Handler (Artisan)
  const handleSubmitCompletionProof = (taskId: string, note: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? {
      ...t,
      completionProof: {
        photoUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80', // Simulated proof photo
        note,
        submittedAt: 'Just now'
      }
    } : t));
    alert('Completion proof submitted successfully! The poster has been notified to review and release your escrow payment.');
  };

  // Release Escrow Payout Handler (Poster) — syncs to DB
  const handleReleaseEscrow = async (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || !task.assignedArtisanId) return;

    const totalEscrowLocked = task.budget + (task.platformCommission || 0);
    const artisanPayout = task.budget;

    // Update local state
    const posterNewEscrow = Math.max(0, currentUser.escrowLocked - totalEscrowLocked);
    updateCurrentUser(u => ({ ...u, escrowLocked: posterNewEscrow, completedJobs: u.completedJobs + 1 }));
    updateUserById(task.assignedArtisanId, u => ({ ...u, walletBalance: u.walletBalance + artisanPayout, completedJobs: u.completedJobs + 1 }));
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));

    const ref = `PAY-${Date.now().toString().slice(-6)}`;
    setTransactions(prev => [{ id: `tx-${Date.now()}`, userId: task.assignedArtisanId!, type: 'escrow_release', amount: artisanPayout, description: `Escrow Payout for: ${task.title}`, date: 'Just now', reference: ref, status: 'success' }, ...prev]);

    // Sync all to DB
    try {
      await updateTaskStatus(taskId, 'completed');
      // Update poster escrow in DB
      await supabase.from('profiles').update({ escrow_locked: posterNewEscrow, completed_jobs: currentUser.completedJobs + 1 }).eq('id', currentUser.id);
      // Credit artisan in DB
      const artisan = users.find(u => u.id === task.assignedArtisanId);
      if (artisan) {
        await updateWalletBalance(task.assignedArtisanId!, artisan.walletBalance + artisanPayout);
        await supabase.from('profiles').update({ completed_jobs: artisan.completedJobs + 1 }).eq('id', task.assignedArtisanId);
      }
      await recordTransaction({ user_id: task.assignedArtisanId!, type: 'escrow_release', amount: artisanPayout, description: `Escrow Payout for: ${task.title}`, reference: ref });
    } catch (e) { console.error('Escrow release DB error:', e); }

    setRatingTask(task);
  };

  // Dispute Task Handler (Poster)
  const handleDisputeTask = (taskId: string, reason: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? {
      ...t,
      status: 'disputed',
      disputeReason: reason
    } : t));
    alert('Dispute filed successfully! Our admin escrow team will review the completion proof and contact both parties within 24 hours.');
  };

  // Wallet Deposit Handler — syncs to Supabase DB
  const handleDeposit = async (amount: number) => {
    const newBalance = currentUser.walletBalance + amount;
    updateCurrentUser(u => ({ ...u, walletBalance: newBalance }));

    const ref = `FLW-${Date.now().toString().slice(-6)}`;
    setTransactions(prev => [{ id: `tx-${Date.now()}`, userId: currentUser.id, type: 'deposit', amount, description: 'Wallet Top-up via Flutterwave', date: 'Just now', reference: ref, status: 'success' }, ...prev]);

    // Sync to DB
    try {
      await updateWalletBalance(currentUser.id, newBalance);
      await recordTransaction({ user_id: currentUser.id, type: 'deposit', amount, description: 'Wallet Top-up via Flutterwave', reference: ref });
    } catch (e) { console.error('Deposit DB sync error:', e); }

    // Referral bonus — also syncs to DB
    if (currentUser.referredBy) {
      const bonusAmount = Math.round(amount * 0.01);
      if (bonusAmount > 0) {
        updateUserById(currentUser.referredBy, u => ({
          ...u, walletBalance: u.walletBalance + bonusAmount, referralEarnings: (u.referralEarnings || 0) + bonusAmount
        }));
        try {
          const { creditReferralBonus } = await import('./lib/supabase');
          await creditReferralBonus(currentUser.id, amount);
        } catch (e) { console.error('Referral bonus DB error:', e); }
      }
    }
  };

  // Flutterwave Payment — opens Flutterwave checkout
  const handleFlutterwavePayment = (amount: number) => {
    // In production, replace with your real Flutterwave public key
    const FLW_PUBLIC_KEY = 'FLWPUBK-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-X';
    
    const paymentData = {
      public_key: FLW_PUBLIC_KEY,
      tx_ref: `OW-${Date.now()}`,
      amount: amount,
      currency: 'NGN',
      payment_options: 'card,mobilemoney,ussd,banktransfer',
      customer: {
        email: currentUser.email,
        phone_number: currentUser.phone.replace(/\s/g, ''),
        name: currentUser.name,
      },
      customizations: {
        title: 'OgaWork Naija',
        description: 'Wallet Top-up',
        logo: 'https://ui-avatars.com/api/?name=OW&background=f59e0b&color=0f172a&size=100&bold=true',
      },
      callback: () => {
        // On successful payment, credit wallet
        handleDeposit(amount);
      },
      onclose: () => {
        // User closed without paying
      },
    };

    // For demo: directly simulate successful payment
    // In production: use FlutterwaveCheckout(paymentData)
    if (typeof (window as any).FlutterwaveCheckout === 'function') {
      (window as any).FlutterwaveCheckout(paymentData);
    } else {
      // Simulated payment for demo
      handleDeposit(amount);
      alert(`✅ Flutterwave Payment Successful!\n\n₦${amount.toLocaleString()} has been credited to your OgaWork wallet.\n\nRef: ${paymentData.tx_ref}\n\n(In production, this will open the real Flutterwave checkout page with card, USSD, bank transfer options.)`);
    }
  };

  // KYC Verification Handlers
  const handleVerifyNIN = (nin: string) => {
    updateCurrentUser(u => ({
      ...u,
      ninVerified: true,
      ninNumber: nin
    }));
  };

  const handleVerifyBVN = (bvn: string) => {
    updateCurrentUser(u => ({
      ...u,
      bvnVerified: true,
      bvnNumber: bvn
    }));
  };

  // Withdrawal Handler — syncs to DB
  const handleWithdraw = async (amount: number, bank: string, accNo: string) => {
    const newBalance = currentUser.walletBalance - amount;
    updateCurrentUser(u => ({ ...u, walletBalance: newBalance }));

    const ref = `WTD-${Date.now().toString().slice(-6)}`;
    setTransactions(prev => [{ id: `tx-${Date.now()}`, userId: currentUser.id, type: 'withdrawal', amount, description: `Withdrawal to ${bank} (${accNo})`, date: 'Just now', reference: ref, status: 'success' }, ...prev]);

    try {
      await updateWalletBalance(currentUser.id, newBalance);
      await recordTransaction({ user_id: currentUser.id, type: 'withdrawal', amount, description: `Withdrawal to ${bank} (${accNo})`, reference: ref });
    } catch (e) { console.error('Withdraw DB sync error:', e); }

    alert(`₦${amount.toLocaleString()} withdrawn to ${bank} (${accNo}).`);
  };

  // Dispute Resolution Handler (Admin)
  const handleResolveDispute = (taskId: string, resolution: 'poster' | 'artisan') => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const totalEscrowLocked = task.budget + (task.platformCommission || 0);

    if (resolution === 'poster') {
      // Refund poster wallet
      updateUserById(task.posterId, u => ({
        ...u,
        walletBalance: u.walletBalance + totalEscrowLocked,
        escrowLocked: Math.max(0, u.escrowLocked - totalEscrowLocked)
      }));

      const refundTx: Transaction = {
        id: `tx-${Date.now()}`,
        userId: task.posterId,
        type: 'refund',
        amount: totalEscrowLocked,
        description: `Dispute Refund for Task: ${task.title}`,
        date: 'Just now',
        reference: `REF-${Date.now().toString().slice(-6)}`,
        status: 'success'
      };
      setTransactions(prev => [refundTx, ...prev]);
      alert(`Dispute resolved in favor of Poster. ₦${totalEscrowLocked.toLocaleString()} refunded to ${task.posterName}.`);
    } else {
      // Pay artisan
      if (task.assignedArtisanId) {
        updateUserById(task.assignedArtisanId, u => ({
          ...u,
          walletBalance: u.walletBalance + task.budget,
          completedJobs: u.completedJobs + 1
        }));
        updateUserById(task.posterId, u => ({
          ...u,
          escrowLocked: Math.max(0, u.escrowLocked - totalEscrowLocked),
          completedJobs: u.completedJobs + 1
        }));

        const payoutTx: Transaction = {
          id: `tx-${Date.now()}`,
          userId: task.assignedArtisanId,
          type: 'escrow_release',
          amount: task.budget,
          description: `Dispute Payout for Task: ${task.title}`,
          date: 'Just now',
          reference: `PAY-${Date.now().toString().slice(-6)}`,
          status: 'success'
        };
        setTransactions(prev => [payoutTx, ...prev]);
        alert(`Dispute resolved in favor of Artisan. ₦${task.budget.toLocaleString()} credited to ${task.assignedArtisanName}.`);
      }
    }

    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'completed' } : t));
  };

  // Register Pro Success Handler
  const handleRegisterProSuccess = (data: { name: string; phone: string; email: string; role: 'artisan' | 'both' | 'poster'; location: string }) => {
    updateCurrentUser(u => ({
      ...u,
      name: data.name,
      phone: data.phone,
      email: data.email,
      role: data.role,
      location: data.location,
      ninVerified: true, // Auto verify for demo convenience
      virtualAccount: u.virtualAccount || {
        bankName: 'PalmPay Virtual',
        accountNumber: '90' + Math.floor(10000000 + Math.random() * 90000000),
        accountName: `OgaWork - ${data.name}`
      }
    }));
  };

  // Merge DB tasks + fallback mock tasks
  const allDisplayTasks = (() => {
    const realTasks: Task[] = [...dbTasks];
    
    // Add locally created tasks (posted in this session)
    const localCreated = tasks.filter(t => !(INITIAL_TASKS.some(m => m.id === t.id)));
    realTasks.push(...localCreated);
    
    // If DB open tasks < 2 and showMockData is on, add mock tasks as demo
    if (showMockData && dbTasksLoaded && dbTasks.length < 2) {
      const mockTasks = INITIAL_TASKS.map(t => ({ ...t, _isMock: true }));
      realTasks.push(...mockTasks);
    }
    
    return realTasks;
  })();

  // Filter for Explore Tab
  const activeTasks = allDisplayTasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    const isActive = t.status === 'open' || t.status === 'bargaining';
    
    let matchesRadius = true;
    if (locationRadius === '5km') matchesRadius = t.distance ? parseFloat(t.distance) <= 5.0 : true;
    if (locationRadius === '10km') matchesRadius = t.distance ? parseFloat(t.distance) <= 10.0 : true;

    return matchesSearch && matchesCategory && isActive && matchesRadius;
  });

  // Past completed/disputed tasks — DB completed first, then local, limit 5
  const pastTasks = [...dbCompletedTasks, ...allDisplayTasks.filter(t => t.status === 'completed' || t.status === 'disputed')]
    .filter((t, i, arr) => arr.findIndex(x => x.id === t.id) === i) // dedupe
    .slice(0, 5);

  // Slider tasks
  const sliderTasks = allDisplayTasks.filter(t => t.status === 'open' || t.status === 'bargaining').slice(0, 6);

  // Sort by proximity — tasks matching user location appear first
  const sortedActiveTasks = [...activeTasks].sort((a, b) => {
    const userLoc = (userLocationName || currentUser.location || '').toLowerCase();
    const aMatch = a.location.toLowerCase().includes(userLoc.split(',')[0]?.trim() || '') ? 0 : 1;
    const bMatch = b.location.toLowerCase().includes(userLoc.split(',')[0]?.trim() || '') ? 0 : 1;
    if (aMatch !== bMatch) return aMatch - bMatch;
    // Then sort DB tasks before mock
    const aDb = (a as any)._fromDb ? 0 : (a as any)._isMock ? 2 : 1;
    const bDb = (b as any)._fromDb ? 0 : (b as any)._isMock ? 2 : 1;
    return aDb - bDb;
  });
  const filteredExploreTasks = sortedActiveTasks;

  // Geo coords available for future distance calculations
  void userLat; void userLng;

  // Filter Tasks for My Jobs Tab
  const myJobsTasks = tasks.filter(t => t.posterId === currentUser.id || t.assignedArtisanId === currentUser.id);
  const myPendingJobs = myJobsTasks.filter(t => t.status === 'assigned' || t.status === 'bargaining');
  const pendingJobsCount = myPendingJobs.length;

  const isDark = theme === 'dark';

  // Featured Slider with auto-play
  const FeaturedSlider = ({ sliderTasks: st, categories: cats, isDark: dk, onSelect }: { sliderTasks: Task[]; categories: typeof CATEGORIES; isDark: boolean; onSelect: (t: Task) => void }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
      if (st.length <= 1) return;
      const timer = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % st.length);
      }, 3500);
      return () => clearInterval(timer);
    }, [st.length]);

    const goTo = (i: number) => setCurrentSlide(i);
    const task = st[currentSlide];
    if (!task) return null;
    const cat = cats.find(c => c.id === task.category);

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className={`text-xs font-bold uppercase tracking-wider ${dk ? 'text-amber-400' : 'text-amber-700'}`}>
            🔥 Featured Gigs
          </h2>
          <span className={`text-[10px] ${dk ? 'text-slate-500' : 'text-slate-400'}`}>{currentSlide + 1}/{st.length}</span>
        </div>

        {/* Slide Card */}
        <button
          onClick={() => onSelect(task)}
          className={`w-full p-4 rounded-xl border shadow-lg text-left transition-all ${
            dk ? 'bg-blue-950 border-blue-800 hover:border-emerald-500' : 'bg-white border-slate-200 hover:border-emerald-400'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={`text-[9px] font-bold text-white px-2 py-0.5 rounded ${cat?.color || 'bg-slate-500'}`}>
              {cat?.name?.split('&')[0] || task.category}
            </span>
            <span className={`text-sm font-black ${dk ? 'text-emerald-400' : 'text-emerald-800'}`}>₦{task.budget.toLocaleString()}</span>
          </div>
          <p className={`text-sm font-bold line-clamp-1 ${dk ? 'text-white' : 'text-slate-900'}`}>{task.title}</p>
          <p className={`text-[11px] line-clamp-1 mt-1 ${dk ? 'text-slate-400' : 'text-slate-500'}`}>{task.description}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <MapPin size={11} className="text-amber-500" />
              <span className={`text-[10px] ${dk ? 'text-slate-300' : 'text-slate-600'}`}>{task.location}</span>
            </div>
            <span className="text-[9px] text-slate-400">{task.createdAt}</span>
          </div>
        </button>

        {/* Dots */}
        <div className="flex items-center justify-center gap-1.5">
          {st.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all ${
                i === currentSlide 
                  ? `w-5 h-1.5 ${dk ? 'bg-emerald-400' : 'bg-emerald-600'}` 
                  : `w-1.5 h-1.5 ${dk ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-300 hover:bg-slate-400'}`
              }`}
            />
          ))}
        </div>
      </div>
    );
  };

  // Helper: require login for protected actions  
  const requireAuth = (action: () => void) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    action();
  };

  // Wrapped handlers that require auth
  const guardedDirectAccept = (task: Task) => requireAuth(() => handleDirectAccept(task));
  const guardedOpenBargain = (task: Task) => requireAuth(() => handleOpenBargain(task));
  const guardedPostTab = () => requireAuth(() => setActiveTab('post'));
  const guardedChatsTab = () => requireAuth(() => setActiveTab('chats'));

  return (
    <div className={`min-h-screen flex flex-col font-sans pb-16 relative selection:bg-emerald-500 selection:text-slate-950 transition-colors ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
    }`}>
      {/* Top Navbar */}
      <Navbar 
        currentUser={currentUser} 
        users={users} 
        showBalance={showBalance}
        theme={theme}
        isLoggedIn={isLoggedIn}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        onToggleBalance={() => setShowBalance(!showBalance)}
        onSwitchUser={handleSwitchUser}
        onOpenPwaModal={() => {}}
        onOpenRegisterPro={() => setShowRegisterPro(true)}
        onGoToAdmin={() => setActiveTab('admin')}
        onGoToContact={() => setActiveTab('contact')}
        onLogout={handleLogout}
        onOpenLogin={() => setShowAuthModal(true)}
        onGoToProfile={() => requireAuth(() => setActiveTab('profile'))}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-md w-full mx-auto p-4">
        {/* Active Tab View */}
        {activeTab === 'explore' && (
          <div className="space-y-4 animate-fade-in">
              {/* Search & Location Bar */}
            <div className={`p-3 rounded-2xl shadow-xl border space-y-2.5 ${
              isDark ? 'bg-slate-900 border-blue-900/60' : 'bg-white border-slate-200'
            }`}>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks (e.g. fuel, clean, wash)..."
                  className={`w-full pl-9 pr-4 py-2 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                    isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
                  }`}
                />
              </div>

              {/* Location Radius — Simple Pill Buttons */}
              <div className={`flex items-center gap-1.5 flex-wrap`}>
                <div className={`flex items-center space-x-1 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-900'}`}>
                  <MapPin size={13} className="text-amber-500" />
                  <span className="text-[10px] font-bold">Nearby:</span>
                </div>
                {[
                  { value: '5km', label: '5 km' },
                  { value: '10km', label: '10 km' },
                  { value: 'all', label: 'All' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setLocationRadius(opt.value)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                      locationRadius === opt.value
                        ? (isDark ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-amber-500 text-white border-amber-500')
                        : (isDark ? 'bg-slate-950 text-slate-400 border-blue-800 hover:text-white' : 'bg-white text-slate-500 border-slate-200 hover:text-slate-900')
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Category Filter Pills — no scrollbar, wrap with More */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all border ${
                    selectedCategory === 'all' 
                      ? (isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-700 text-white border-emerald-700') 
                      : (isDark ? 'bg-blue-950 text-slate-300 hover:bg-blue-900 border-blue-800/60' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200')
                  }`}
                >
                  🔥 All
                </button>
                {CATEGORIES.slice(0, showAllCategories ? CATEGORIES.length : 3).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all border ${
                      selectedCategory === cat.id 
                        ? (isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-700 text-white border-emerald-700') 
                        : (isDark ? 'bg-blue-950 text-slate-300 hover:bg-blue-900 border-blue-800/60' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200')
                    }`}
                  >
                    {cat.name.split('&')[0].trim()}
                  </button>
                ))}
                {CATEGORIES.length > 3 && (
                  <button
                    onClick={() => setShowAllCategories(!showAllCategories)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                      isDark ? 'bg-slate-800 text-amber-400 border-blue-800 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 border-slate-300 hover:bg-slate-300'
                    }`}
                  >
                    {showAllCategories ? 'Less ▲' : 'More ▼'}
                  </button>
                )}
              </div>
            </div>

            {/* Banner explaining Escrow & Commitment Fee */}
            <div className={`p-4 rounded-2xl shadow-xl flex items-center justify-between border ${
              isDark ? 'bg-gradient-to-r from-blue-950 to-indigo-950 text-white border-blue-800' : 'bg-gradient-to-r from-emerald-900 to-emerald-800 text-white border-emerald-700'
            }`}>
              <div className="space-y-1">
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider border ${
                  isDark ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-amber-400 text-emerald-950 border-amber-200'
                }`}>
                  100% Escrow Secured
                </span>
                <h3 className="font-black text-xs leading-tight text-white">No Scams • No Ghost Artisans</h3>
                <p className={`text-[10px] max-w-[260px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-emerald-200'}`}>
                  Posters lock funds upfront. Artisans pay a small commitment fee on selection to guarantee attendance.
                </p>
              </div>
              <Sparkles size={28} className="text-amber-400 shrink-0 hidden sm:block animate-pulse" />
            </div>

            {/* Featured Tasks Auto-Slider */}
            {sliderTasks.length > 0 && (
              <FeaturedSlider sliderTasks={sliderTasks} categories={CATEGORIES} isDark={isDark} onSelect={(t) => setSelectedTask(t)} />
            )}

            {/* Task List */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center px-1">
                <h2 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Available Gigs ({filteredExploreTasks.length})
                </h2>
                <div className={`flex items-center gap-1 text-[11px] font-bold ${isDark ? 'text-amber-400' : 'text-slate-500'}`}>
                  <MapPin size={12} className="text-amber-500" /> {userLocationName || 'Near you'} ({locationRadius === 'all' ? 'All' : locationRadius})
                </div>
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-3">
                  <div className={`w-8 h-8 border-3 rounded-full animate-spin ${isDark ? 'border-blue-800 border-t-emerald-400' : 'border-slate-200 border-t-emerald-600'}`} style={{ borderWidth: 3 }} />
                  <p className={`text-xs font-bold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Loading tasks from database...</p>
                </div>
              ) : filteredExploreTasks.length === 0 ? (
                <div className={`p-8 rounded-2xl border text-center space-y-3 shadow-lg ${
                  isDark ? 'bg-slate-900 border-blue-900/60' : 'bg-white border-slate-200'
                }`}>
                  <Filter size={32} className="mx-auto text-slate-400" />
                  <p className={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>No tasks found.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setLocationRadius('all'); }} 
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold shadow border ${
                      isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
                    }`}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredExploreTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    categories={CATEGORIES}
                    currentUser={currentUser}
                    onSelectTask={(t) => setSelectedTask(t)}
                    onDirectAccept={guardedDirectAccept}
                    onOpenBargain={guardedOpenBargain}
                    theme={theme}
                  />
                ))
              )}
            </div>

            {/* Past/Completed Tasks — max 5 */}
            {pastTasks.length > 0 && (
              <div className="space-y-3 mb-20">
                <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  Recent Completed ({pastTasks.length})
                </h2>
                {pastTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    categories={CATEGORIES}
                    currentUser={currentUser}
                    onSelectTask={(t) => setSelectedTask(t)}
                    onDirectAccept={guardedDirectAccept}
                    onOpenBargain={guardedOpenBargain}
                    theme={theme}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Post Task Tab */}
        {activeTab === 'post' && (
          <div className="animate-fade-in">
            <PageHeader title="Post a Task" subtitle="Create a new job listing" theme={theme} onBack={() => setActiveTab('explore')} />
            <PostTaskModal
              categories={CATEGORIES}
              currentUser={currentUser}
              onPostTask={handlePostTask}
              onGoToWallet={() => setActiveTab('wallet')}
              theme={theme}
            />
          </div>
        )}

        {/* My Jobs Tab */}
        {activeTab === 'myjobs' && (
          <div className="space-y-4 animate-fade-in mb-20">
            <PageHeader title="My Jobs" subtitle="Active & past tasks" theme={theme} onBack={() => setActiveTab('profile')} />

            {myJobsTasks.length === 0 ? (
              <div className={`p-8 rounded-2xl border text-center space-y-2 shadow-lg ${
                isDark ? 'bg-slate-900 border-blue-900/60' : 'bg-white border-slate-200'
              }`}>
                <p className={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>You have no active or past jobs yet.</p>
                <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Post a task or explore available gigs to get started.</p>
                <button 
                  onClick={() => setActiveTab('explore')} 
                  className={`mt-2 px-4 py-1.5 rounded-xl text-xs font-bold shadow border ${
                    isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
                  }`}
                >
                  Explore Gigs Now
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {myJobsTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    categories={CATEGORIES}
                    currentUser={currentUser}
                    onSelectTask={(t) => setSelectedTask(t)}
                    onDirectAccept={guardedDirectAccept}
                    onOpenBargain={guardedOpenBargain}
                    theme={theme}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wallet Tab */}
        {activeTab === 'wallet' && (
          <div className="animate-fade-in">
            <PageHeader title="Wallet" subtitle="Deposits, withdrawals & transactions" theme={theme} onBack={() => setActiveTab('profile')} />
            <WalletTab
              currentUser={currentUser}
              transactions={transactions}
              showBalance={showBalance}
              onDeposit={handleFlutterwavePayment}
              onWithdraw={handleWithdraw}
              theme={theme}
            />
          </div>
        )}

        {/* Business Model / Feasibility Pitch Tab */}
        {activeTab === 'business' && (
          <div className="animate-fade-in">
            <PageHeader title="Business Model" subtitle="Feasibility & revenue analysis" theme={theme} onBack={() => setActiveTab('explore')} />
            <BusinessModelTab theme={theme} />
          </div>
        )}

        {/* KYC Verification Tab */}
        {activeTab === 'kyc' && (
          <div className="animate-fade-in">
            <PageHeader title="Identity Verification" subtitle="NIN & BVN" theme={theme} onBack={() => setActiveTab('profile')} />
            <KYCVerification 
              currentUser={currentUser}
              onVerifyNIN={handleVerifyNIN}
              onVerifyBVN={handleVerifyBVN}
              theme={theme}
            />
          </div>
        )}

        {/* Admin Dashboard Tab */}
        {activeTab === 'admin' && (
          <div className="animate-fade-in">
            <PageHeader title="Admin Panel" subtitle="System controls & data" theme={theme} onBack={() => setActiveTab('explore')} />
            <AdminDashboard
              tasks={tasks}
              users={users}
              transactions={transactions}
              onResolveDispute={handleResolveDispute}
              theme={theme}
              showMockData={showMockData}
              onToggleMockData={() => setShowMockData(!showMockData)}
            />
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <SettingsTab
            currentUser={currentUser}
            theme={theme}
            onBack={() => setActiveTab('profile')}
            onSave={(data) => {
              updateCurrentUser(u => ({ ...u, name: data.name, phone: data.phone, email: data.email }));
            }}
            onChangePassword={() => {
              alert('Password change would be processed via Supabase auth.updateUser()');
            }}
            onInstallPwa={() => setShowPwaModal(true)}
          />
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <ProfileTab
            currentUser={currentUser}
            theme={theme}
            showBalance={showBalance}
            onDeposit={() => setActiveTab('wallet')}
            onWithdraw={() => setActiveTab('wallet')}
            onRefresh={async () => {
              try {
                const profile = await getProfile(currentUser.id);
                if (profile) {
                  updateCurrentUser(u => ({
                    ...u,
                    walletBalance: profile.wallet_balance || u.walletBalance,
                    escrowLocked: profile.escrow_locked || u.escrowLocked,
                    rating: profile.rating || u.rating,
                    completedJobs: profile.completed_jobs || u.completedJobs,
                    referralEarnings: profile.referral_earnings || u.referralEarnings,
                  }));
                }
                await refreshDbTasks();
              } catch {}
            }}
            onGoTo={(tab) => {
              if (['wallet', 'myjobs', 'kyc'].includes(tab)) requireAuth(() => setActiveTab(tab));
              else setActiveTab(tab);
            }}
          />
        )}

        {/* Contact Us Tab */}
        {activeTab === 'contact' && (
          <div className="animate-fade-in">
            <PageHeader title="Help & Support" subtitle="Contact us, FAQs" theme={theme} onBack={() => setActiveTab('profile')} />
            <ContactUsTab theme={theme} />
          </div>
        )}

        {/* Chat Tab */}
        {activeTab === 'chats' && (
          <ChatPage
            threads={chatThreads}
            currentUser={currentUser}
            theme={theme}
            onSendMessage={handleSendMessage}
            onBack={() => setActiveTab('explore')}
          />
        )}
      </main>

      {/* Floating Action Buttons */}
      <div className="fixed right-4 bottom-20 z-50 flex flex-col items-center space-y-3">
        {/* Chat FAB — shows unread count */}
        <button
          onClick={guardedChatsTab}
          className={`p-3 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center border-2 relative ${
            isDark ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-400' : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400'
          }`}
          title="Messages / Chats"
        >
          <MessageCircle size={22} />
          {chatThreads.filter(t => t.participants.some(p => p.id === currentUser.id) && t.unreadCount > 0).length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow">
              {chatThreads.filter(t => t.participants.some(p => p.id === currentUser.id) && t.unreadCount > 0).length}
            </span>
          )}
        </button>

        {/* Post Task FAB */}
        <button
          onClick={guardedPostTab}
          className={`p-4 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 flex items-center justify-center border-2 ${
            isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-200' : 'bg-amber-500 hover:bg-amber-400 text-emerald-950 border-emerald-900'
          }`}
          title="Quick Post Task"
        >
          <Plus size={28} className="stroke-[3]" />
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          if (['post', 'profile'].includes(tab)) {
            requireAuth(() => setActiveTab(tab));
          } else {
            setActiveTab(tab);
          }
        }} 
        pendingJobsCount={pendingJobsCount}
        theme={theme}
        isAdmin={isLoggedIn && currentUser.isAdmin}
      />

      {/* Modals */}
      <TaskDetailModal
        task={selectedTask}
        categories={CATEGORIES}
        currentUser={currentUser}
        onClose={() => setSelectedTask(null)}
        onDirectAccept={guardedDirectAccept}
        onOpenBargain={guardedOpenBargain}
        onAcceptBargainOffer={handleAcceptBargainOffer}
        onSubmitCompletionProof={handleSubmitCompletionProof}
        onReleaseEscrow={handleReleaseEscrow}
        onDisputeTask={handleDisputeTask}
        theme={theme}
      />

      <BargainModal
        task={bargainTask}
        onClose={() => setBargainTask(null)}
        onSubmitBargain={handleSubmitBargain}
        theme={theme}
      />

      {showRegisterPro && (
        <RegisterProModal 
          currentUser={currentUser} 
          onClose={() => setShowRegisterPro(false)} 
          onRegisterSuccess={handleRegisterProSuccess} 
          theme={theme}
        />
      )}

      {showPwaModal && (
        <PWAInstallModal onClose={() => setShowPwaModal(false)} theme={theme} />
      )}

      {/* Rating Modal — shown after escrow release */}
      {ratingTask && ratingTask.assignedArtisanId && (
        <RatingModal
          taskTitle={ratingTask.title}
          revieweeName={ratingTask.assignedArtisanName || 'Artisan'}
          revieweeAvatar={ratingTask.assignedArtisanAvatar || ''}
          theme={theme}
          onSubmit={async (rating, comment) => {
            // Update artisan rating locally
            if (ratingTask.assignedArtisanId) {
              updateUserById(ratingTask.assignedArtisanId, u => {
                const totalRatings = u.completedJobs || 1;
                const newAvg = ((u.rating * (totalRatings - 1)) + rating) / totalRatings;
                return { ...u, rating: Math.round(newAvg * 10) / 10 };
              });
              // Save review to Supabase DB
              try {
                await submitReview({
                  task_id: ratingTask.id,
                  reviewer_id: currentUser.id,
                  reviewee_id: ratingTask.assignedArtisanId,
                  rating,
                  comment: comment || '',
                });
              } catch (e) { console.error('Review DB error:', e); }
            }
            setRatingTask(null);
            alert(`Thank you! You rated ${ratingTask.assignedArtisanName} ${rating}/5 stars.`);
          }}
          onClose={() => setRatingTask(null)}
        />
      )}

      {/* Auth Modal Popup — shown over the main page */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto no-scrollbar animate-fade-in" onClick={() => setShowAuthModal(false)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm mb-8">
            <AuthPage 
              theme={theme} 
              users={users} 
              onLogin={async (email, pw) => {
                const ok = await handleLogin(email, pw);
                if (ok) setShowAuthModal(false);
                return ok;
              }} 
              onRegister={async (data) => {
                await handleRegister(data);
                setShowAuthModal(false);
              }} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

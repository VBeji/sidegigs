import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mngtvuzialtlcbmompcm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1uZ3R2dXppYWx0bGNibW9tcGNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NTgxMDMsImV4cCI6MjA5NjUzNDEwM30.lt7ttiT606qXpb0CyAEh1YvRxKmKfHfVStILvE5BNd4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============ AUTH FUNCTIONS ============

/** Sign up a new user */
export async function signUpUser(email: string, password: string, profile: {
  name: string;
  phone: string;
  location: string;
  role: string;
  referralCode?: string;
}) {
  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) throw authError;
  if (!authData.user) throw new Error('Signup failed — no user returned');

  const userId = authData.user.id;
  const myRefCode = profile.name.split(' ')[0].toUpperCase() + '-' + userId.slice(0, 4).toUpperCase();

  // 2. Check if referral code is valid
  let referredById: string | null = null;
  if (profile.referralCode) {
    const { data: referrer } = await supabase
      .from('profiles')
      .select('id')
      .eq('referral_code', profile.referralCode)
      .single();
    if (referrer) referredById = referrer.id;
  }

  // 3. Create profile
  const { error: profileError } = await supabase.from('profiles').insert({
    id: userId,
    name: profile.name,
    email,
    phone: profile.phone,
    location: profile.location,
    role: profile.role,
    referral_code: myRefCode,
    referred_by: referredById,
    wallet_balance: 0,
    escrow_locked: 0,
    rating: 0,
    completed_jobs: 0,
    referral_earnings: 0,
    nin_verified: false,
    bvn_verified: false,
    is_admin: false,
  });

  if (profileError) throw profileError;

  // 4. Record referral
  if (referredById) {
    await supabase.from('referrals').insert({
      referrer_id: referredById,
      referred_id: userId,
      bonus_earned: 0,
    });
  }

  return { user: authData.user, userId, referralCode: myRefCode };
}

/** Sign in existing user */
export async function signInUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/** Sign out */
export async function signOutUser() {
  await supabase.auth.signOut();
}

/** Get current session */
export async function getCurrentSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

/** Get user profile by ID */
export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

// ============ TASK FUNCTIONS ============

/** Post a new task */
export async function createTask(task: {
  title: string;
  description: string;
  category: string;
  location: string;
  budget: number;
  poster_id: string;
  platform_commission: number;
}) {
  const { data, error } = await supabase
    .from('tasks')
    .insert({ ...task, status: 'open' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Fetch all open tasks */
export async function getOpenTasks() {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .in('status', ['open', 'bargaining'])
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

/** Fetch all tasks (for admin) */
export async function getAllTasks() {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

/** Update task status */
export async function updateTaskStatus(taskId: string, status: string, extra?: Record<string, any>) {
  const { error } = await supabase
    .from('tasks')
    .update({ status, ...extra })
    .eq('id', taskId);
  if (error) throw error;
}

// ============ WALLET & TRANSACTIONS ============

/** Update wallet balance */
export async function updateWalletBalance(userId: string, newBalance: number) {
  const { error } = await supabase
    .from('profiles')
    .update({ wallet_balance: newBalance })
    .eq('id', userId);
  if (error) throw error;
}

/** Record a transaction */
export async function recordTransaction(tx: {
  user_id: string;
  type: string;
  amount: number;
  description: string;
  reference: string;
}) {
  const { error } = await supabase
    .from('transactions')
    .insert({ ...tx, status: 'success' });
  if (error) throw error;
}

/** Get user transactions */
export async function getUserTransactions(userId: string) {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

// ============ REFERRAL BONUS ============

/** Credit referral bonus (1% of deposit) */
export async function creditReferralBonus(referredUserId: string, depositAmount: number) {
  // Get the referrer
  const { data: profile } = await supabase
    .from('profiles')
    .select('referred_by')
    .eq('id', referredUserId)
    .single();

  if (!profile?.referred_by) return;

  const bonus = Math.round(depositAmount * 0.01);
  if (bonus <= 0) return;

  // Get referrer current balance
  const { data: referrer } = await supabase
    .from('profiles')
    .select('wallet_balance, referral_earnings')
    .eq('id', profile.referred_by)
    .single();

  if (!referrer) return;

  // Credit referrer
  await supabase.from('profiles').update({
    wallet_balance: (referrer.wallet_balance || 0) + bonus,
    referral_earnings: (referrer.referral_earnings || 0) + bonus,
  }).eq('id', profile.referred_by);

  // Record bonus transaction
  await recordTransaction({
    user_id: profile.referred_by,
    type: 'deposit',
    amount: bonus,
    description: `Referral bonus (1%) from deposit`,
    reference: `REF-${Date.now().toString().slice(-6)}`,
  });

  // Update referrals table
  await supabase.from('referrals').update({
    bonus_earned: bonus,
  }).eq('referred_id', referredUserId).eq('referrer_id', profile.referred_by);
}

// ============ REVIEWS ============

/** Submit a review after task completion */
export async function submitReview(review: {
  task_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment: string;
}) {
  const { error } = await supabase.from('reviews').insert(review);
  if (error) throw error;

  // Update reviewee average rating
  const { data: reviews } = await supabase
    .from('reviews')
    .select('rating')
    .eq('reviewee_id', review.reviewee_id);

  if (reviews && reviews.length > 0) {
    const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
    await supabase.from('profiles').update({
      rating: Math.round(avg * 10) / 10,
    }).eq('id', review.reviewee_id);
  }
}

// ============ ALL PROFILES (admin) ============

/** Get all profiles */
export async function getAllProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

// ============ APP SETTINGS (admin) ============

/** Get app settings */
export async function getAppSettings() {
  const { data } = await supabase.from('app_settings').select('*');
  if (!data) return {};
  return Object.fromEntries(data.map((s: any) => [s.key, s.value]));
}

/** Toggle a setting */
export async function toggleSetting(key: string, value: boolean) {
  await supabase.from('app_settings').update({ value: JSON.stringify(value) }).eq('key', key);
}

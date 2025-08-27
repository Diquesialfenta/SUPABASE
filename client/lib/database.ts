import { supabase } from './supabase'

// User profile functions
export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single()
  
  return { data, error }
}

export const updateUserProfile = async (userId: string, updates: any) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('user_id', userId)
    .select()
    .single()
  
  return { data, error }
}

// Child information functions
export const getChildInfo = async (userId: string) => {
  const { data, error } = await supabase
    .from('children')
    .select('*')
    .eq('parent_id', userId)
  
  return { data, error }
}

export const addChild = async (childData: any) => {
  const { data, error } = await supabase
    .from('children')
    .insert(childData)
    .select()
    .single()
  
  return { data, error }
}

// Orders functions
export const getUserOrders = async (userId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        menu_items (*)
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  
  return { data, error }
}

// Subscription functions
export const getUserSubscription = async (userId: string) => {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .single()
  
  return { data, error }
}

// Activity history functions
export const getUserActivity = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_activities')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(50)
  
  return { data, error }
}

export const logUserActivity = async (userId: string, activity: string, details?: any) => {
  const { data, error } = await supabase
    .from('user_activities')
    .insert({
      user_id: userId,
      activity,
      details,
      created_at: new Date().toISOString()
    })
  
  return { data, error }
}

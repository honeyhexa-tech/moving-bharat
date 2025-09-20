import { createServerSupabaseClient } from './supabase'
import { Database } from './database.types'

type User = Database['public']['Tables']['users']['Row']
type Profile = Database['public']['Tables']['profiles']['Row']

export interface AuthUser extends User {
  profile?: Profile
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const supabase = await createServerSupabaseClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return null
    }

    // Get user data from users table
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    if (userError || !userData) {
      return null
    }

    // Type assertion to ensure userData is properly typed
    const typedUserData = userData as User

    // Get profile data
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    return {
      id: typedUserData.id,
      phone: typedUserData.phone,
      role: typedUserData.role,
      created_at: typedUserData.created_at,
      updated_at: typedUserData.updated_at,
      profile: profileError ? undefined : profileData,
    }
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser()

  if (!user) {
    throw new Error('Authentication required')
  }

  return user
}

export async function requireShipper(): Promise<AuthUser> {
  const user = await requireAuth()

  if (user.role !== 'shipper') {
    throw new Error('Shipper role required')
  }

  return user
}

export async function requireProvider(): Promise<AuthUser> {
  const user = await requireAuth()

  if (user.role !== 'provider') {
    throw new Error('Provider role required')
  }

  return user
}

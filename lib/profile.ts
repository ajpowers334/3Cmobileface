// Profile management functions for React Native
import { supabase } from '@/lib/supabaseClient';

export async function createProfile(userId: string, email: string) {
  try {
    // Direct Supabase client call in React Native
    const { data, error } = await supabase
      .from("profiles")
      .insert({
        id: userId,
        email: email,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()
    
    if (error) {
      // If the profile already exists, that's okay (idempotent)
      if (error.code === "23505") {
        // Unique constraint violation - profile already exists
        return {
          success: true,
          message: "Profile already exists",
        }
      }
      
      return {
        success: false,
        error: error.message,
      }
    }
    
    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}

export async function updateUserType(userId: string, type: string) {
  try {
    // Update the type column for the specific user
    const { data, error } = await supabase
      .from("profiles")
      .update({ type: type })
      .eq("id", userId)
      .select()
      .single()
    
    if (error) {
      return {
        success: false,
        error: error.message,
      }
    }
    
    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}

export async function getUserType(userId: string) {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("type")
      .eq("id", userId)
      .single()
    
    if (error) {
      return {
        success: false,
        error: error.message,
        type: null,
      }
    }
    
    return {
      success: true,
      type: data?.type || null,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
      type: null,
    }
  }
}

// Ensure profile exists for the currently authenticated user
export async function ensureProfileExists() {
  try {
    // Get the authenticated user from the session
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      return {
        success: false,
        error: userError?.message || "No authenticated user found",
      }
    }
    
    // Check if profile already exists
    const { data: existingProfile, error: fetchError } = await supabase
      .from("profiles")
      .select("id, email")
      .eq("id", user.id)
      .single()
    
    // If profile exists, return success
    if (existingProfile && !fetchError) {
      return {
        success: true,
        message: "Profile already exists",
        data: existingProfile,
      }
    }
    
    // Profile doesn't exist, create it
    const userEmail = user.email
    if (!userEmail) {
      return {
        success: false,
        error: "User email not found",
      }
    }
    
    const { data, error } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        email: userEmail,
        created_at: new Date().toISOString(),
      })
      .select()
      .single()
    
    if (error) {
      // If the profile already exists (race condition), that's okay
      if (error.code === "23505") {
        return {
          success: true,
          message: "Profile already exists",
        }
      }
      
      return {
        success: false,
        error: error.message,
      }
    }
    
    return {
      success: true,
      data,
      message: "Profile created successfully",
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    }
  }
}
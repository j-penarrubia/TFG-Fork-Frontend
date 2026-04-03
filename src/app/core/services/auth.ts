import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  async login(email: string, password: string) {
    return await this.supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
  }

  async loginWithSocial(provider: 'google' | 'apple' | 'facebook') {
    return await this.supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: 'http://localhost:4200/app'
      }
    });
  }

  async getCurrentUser() {
    return await this.supabase.auth.getUser();
  }

  async logout() {
    return await this.supabase.auth.signOut();
  }
}
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jklniiwdxhkmzcxvtnzd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImprbG5paXdkeGhrbXpjeHZ0bnpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg1NzM5MzUsImV4cCI6MjA2NDE0OTkzNX0.tyOB_HdDbc7n4INyviQkg0bfMKR-DQdPYAKVJcVKniE'

const supabase = createClient(supabaseUrl, supabaseKey)

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.provide('supabase', supabase)
})

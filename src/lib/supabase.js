import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://ilwviqfvjgeenmfubyyf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlsd3ZpcWZ2amdlZW5tZnVieXlmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExODc1MjYsImV4cCI6MjA5Njc2MzUyNn0.kENiOKNncJwZIex3FnpT7iBby-AqA-7LQgRiW3Pc2Ck'
)

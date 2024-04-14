import { createClient } from '@/utils/supabase/server'

export default async function Page() {
  const supabase = createClient()
  const { data: ormos_profile } = await supabase.from('ormos_profile').select()

  return <pre>{JSON.stringify(ormos_profile, null, 2)}</pre>
}
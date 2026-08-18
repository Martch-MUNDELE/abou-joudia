import Navbar from '@/components/Navbar'
import BackgroundSmoke from '@/components/BackgroundSmoke'
import FooterHero from '@/components/FooterHero'
import { createClient } from '@/lib/supabase/server'

export const revalidate = 0
export const dynamic = 'force-dynamic'

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const [{ data: settings }, { data: menuCats }] = await Promise.all([
    supabase.from('settings').select('key, value'),
    supabase
      .from('menu_categories')
      .select(
        'id, slug, name, parent_id, display_order, active, icon_type, icon_value, level, is_visible'
      )
      .order('display_order'),
  ])

  const initialSettings =
    (settings as { key: string; value: string | null }[] | null) ?? []

  const initialMenuCats =
    (menuCats as {
      id: string
      slug: string
      name: string
      parent_id: string | null
      display_order: number
      active: boolean
      icon_type: string
      icon_value: string | null
      level: number
      is_visible?: boolean
    }[] | null) ?? []

  return (
    <>
      <Navbar
        initialSettings={initialSettings}
        initialMenuCats={initialMenuCats}
      />

      <main
        style={{
          maxWidth: 600,
          margin: '0 auto',
          padding: '0 0 clamp(64px, 12vh, 100px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {children}
      </main>

      <BackgroundSmoke initialSettings={initialSettings} />
      <FooterHero initialSettings={initialSettings} />
    </>
  )
}

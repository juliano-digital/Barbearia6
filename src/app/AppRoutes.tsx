import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AdminLayout } from '@/layouts/AdminLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { AdminDataPage, moduleConfigs } from '@/pages/admin/AdminDataPage'
import { ContentPage, DashboardPage, InstitutionalPage, LoginPage, SettingsPage } from '@/pages/admin/AdminSpecialPages'

const HomePage = lazy(() =>
  import('@/pages/public/HomePage').then((module) => ({ default: module.HomePage })),
)
const AboutPage = lazy(() =>
  import('@/pages/public/AboutPage').then((module) => ({ default: module.AboutPage })),
)
const ServicesPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.ServicesPage,
  })),
)
const ServiceDetailPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.ServiceDetailPage,
  })),
)
const ProfessionalsPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.ProfessionalsPage,
  })),
)
const StorePage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({ default: module.StorePage })),
)
const ProductDetailPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.ProductDetailPage,
  })),
)
const GalleriesPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.GalleriesPage,
  })),
)
const GalleryDetailPage = lazy(() =>
  import('@/pages/public/ContentPages').then((module) => ({
    default: module.GalleryDetailPage,
  })),
)
const ContactPage = lazy(() =>
  import('@/pages/public/ContactPages').then((module) => ({
    default: module.ContactPage,
  })),
)
const BookingPage = lazy(() =>
  import('@/pages/public/ContactPages').then((module) => ({
    default: module.BookingPage,
  })),
)
const PolicyPage = lazy(() =>
  import('@/pages/public/PolicyPages').then((module) => ({
    default: module.PolicyPage,
  })),
)
const CartPage = lazy(() =>
  import('@/pages/public/CommercePages').then((module) => ({ default: module.CartPage })),
)
const CheckoutPage = lazy(() =>
  import('@/pages/public/CommercePages').then((module) => ({
    default: module.CheckoutPage,
  })),
)
const OrderStatusPage = lazy(() =>
  import('@/pages/public/CommercePages').then((module) => ({
    default: module.OrderStatusPage,
  })),
)
const DesignSystemPreviewPage = import.meta.env.DEV
  ? lazy(() =>
      import('@/pages/dev/DesignSystemPreviewPage').then((module) => ({
        default: module.DesignSystemPreviewPage,
      })),
    )
  : null

export function AppRoutes() {
  return (
    <Routes>
      {DesignSystemPreviewPage && (
        <Route
          path="__design-system"
          element={
            <PublicLayout>
              <DesignSystemPreviewPage />
            </PublicLayout>
          }
        />
      )}
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="servicos" element={<ServicesPage />} />
        <Route path="servicos/:slug" element={<ServiceDetailPage />} />
        <Route path="profissionais" element={<ProfessionalsPage />} />
        <Route path="loja" element={<StorePage />} />
        <Route path="loja/:slug" element={<ProductDetailPage />} />
        <Route path="galerias" element={<GalleriesPage />} />
        <Route path="galerias/:slug" element={<GalleryDetailPage />} />
        <Route path="contato" element={<ContactPage />} />
        <Route path="agendar" element={<BookingPage />} />
        <Route path="carrinho" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="pedido/:id" element={<OrderStatusPage />} />
        <Route path="privacidade" element={<PolicyPage kind="privacy" />} />
        <Route path="termos" element={<PolicyPage kind="terms" />} />
        <Route path="cancelamentos" element={<PolicyPage kind="cancellation" />} />
        <Route path="entrega-e-devolucao" element={<PolicyPage kind="delivery" />} />
      </Route>

      <Route path="admin/login" element={<LoginPage />} />
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="agendamentos" element={<AdminDataPage config={moduleConfigs.agendamentos!} />} />
        <Route path="servicos" element={<AdminDataPage config={moduleConfigs.servicos!} />} />
        <Route path="profissionais" element={<AdminDataPage config={moduleConfigs.profissionais!} />} />
        <Route path="produtos" element={<AdminDataPage config={moduleConfigs.produtos!} />} />
        <Route path="categorias" element={<AdminDataPage config={moduleConfigs.categorias!} />} />
        <Route path="estoque" element={<AdminDataPage config={moduleConfigs.estoque!} />} />
        <Route path="pedidos" element={<AdminDataPage config={moduleConfigs.pedidos!} />} />
        <Route path="paginas" element={<AdminDataPage config={moduleConfigs.paginas!} />} />
        <Route path="conteudo" element={<ContentPage />} />
        <Route path="imagens" element={<AdminDataPage config={moduleConfigs.imagens!} />} />
        <Route path="institucional" element={<InstitutionalPage />} />
        <Route path="configuracoes" element={<SettingsPage />} />
        <Route path="usuarios" element={<AdminDataPage config={moduleConfigs.usuarios!} />} />
      </Route>
    </Routes>
  )
}

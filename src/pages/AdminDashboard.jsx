import { useState } from 'react';
import AdminGate from '@/components/admin/AdminGate';
import AdminShell from '@/components/admin/AdminShell';
import OverviewPanel from '@/components/admin/OverviewPanel';
import EnquiriesPanel from '@/components/admin/EnquiriesPanel';
import MessagesPanel from '@/components/admin/MessagesPanel';
import ProductsPanel from '@/components/admin/ProductsPanel';
import CategoriesPanel from '@/components/admin/CategoriesPanel';
import ContentPanel from '@/components/admin/ContentPanel';
import SettingsPanel from '@/components/admin/SettingsPanel';
import TeamPanel from '@/components/admin/TeamPanel';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'messages', label: 'Messages' },
  { id: 'products', label: 'Products' },
  { id: 'categories', label: 'Categories' },
  { id: 'content', label: 'Content' },
  { id: 'settings', label: 'Settings', adminOnly: true },
  { id: 'team', label: 'Team & roles', adminOnly: true },
];

export default function AdminDashboard() {
  const initial = new URLSearchParams(window.location.search).get('tab') || 'overview';
  const [tab, setTab] = useState(initial);

  const change = (next) => {
    setTab(next);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', next);
    window.history.replaceState(null, '', url.toString());
  };

  return (
    <AdminGate>
      <AdminShell tabs={TABS} active={tab} onChange={change}>
        {tab === 'overview' && <OverviewPanel />}
        {tab === 'enquiries' && <EnquiriesPanel />}
        {tab === 'messages' && <MessagesPanel />}
        {tab === 'products' && <ProductsPanel />}
        {tab === 'categories' && <CategoriesPanel />}
        {tab === 'content' && <ContentPanel />}
        {tab === 'settings' && <SettingsPanel />}
        {tab === 'team' && <TeamPanel />}
      </AdminShell>
    </AdminGate>
  );
}
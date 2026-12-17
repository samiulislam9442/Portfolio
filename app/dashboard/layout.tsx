import AdminShell from '@/components/layout/dashboard/dashboard'
import { ReactNode } from 'react'


export default async function DashboardLayout({ children }: { children: ReactNode }) {

    return (
        <div>
            <AdminShell>
                {children}
            </AdminShell>
        </div>
    )
}

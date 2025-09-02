
import React from 'react';
import Header from './Header';
import KpiCard from './KpiCard';
import { KPI_CARDS } from '../constants';
import MeetingComplianceSection from './sections/MeetingComplianceSection';
import FeePaymentSection from './sections/FeePaymentSection';
import MemberDevelopmentSection from './sections/MemberDevelopmentSection';
import CommitteeSummarySection from './sections/CommitteeSummarySection';
import KeyInsightsSection from './sections/KeyInsightsSection';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 md:p-8 bg-slate-50">
        <Header />

        {/* --- Key Insights Section --- */}
        <KeyInsightsSection />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {KPI_CARDS.map((kpi) => (
                <KpiCard key={kpi.title} data={kpi} />
            ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main column */}
            <div className="lg:col-span-2 space-y-6">
                <MeetingComplianceSection />
                <MemberDevelopmentSection />
            </div>

            {/* Side column */}
            <div className="lg:col-span-1 space-y-6">
                <FeePaymentSection />
                <CommitteeSummarySection />
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
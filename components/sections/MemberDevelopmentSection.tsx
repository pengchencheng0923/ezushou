import React from 'react';
import SectionCard from '../shared/SectionCard';

const tableData = [
  { name: '第一党支部', members: 35, developing: 2, activists: 5, applicants: 8 },
  { name: '第二党支部', members: 42, developing: 3, activists: 4, applicants: 6 },
  { name: '机关党支部', members: 28, developing: 1, activists: 3, applicants: 5 },
  { name: '好望角事业部党总支', members: 55, developing: 4, activists: 6, applicants: 10 },
  { name: '共享中心第一党支部', members: 31, developing: 2, activists: 2, applicants: 4 },
];

const MemberDevelopmentSection: React.FC = () => {
  return (
    <SectionCard title="三、各支部党员发展情况统计" icon="fas fa-user-plus">
      <div className="overflow-x-auto">
        <table className="w-full text-base text-left text-slate-600">
          <thead className="text-sm text-slate-700 uppercase bg-slate-100 border-b-2 border-slate-200">
            <tr>
              <th scope="col" className="px-6 py-3 font-semibold">支部名称</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">党员人数</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">发展对象</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">积极分子</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">入党申请人</th>
              <th scope="col" className="px-6 py-3 font-semibold text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.name} className="bg-white border-b border-slate-200/80 hover:bg-red-500/5 transition-colors">
                <th scope="row" className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                  {row.name}
                </th>
                <td className="px-6 py-4 text-center">{row.members}</td>
                <td className="px-6 py-4 text-center">{row.developing}</td>
                <td className="px-6 py-4 text-center">{row.activists}</td>
                <td className="px-6 py-4 text-center">{row.applicants}</td>
                <td className="px-6 py-4 text-center">
                  <button className="font-medium text-red-600 hover:text-red-800 hover:underline focus:outline-none">查看详情</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
};

export default MemberDevelopmentSection;
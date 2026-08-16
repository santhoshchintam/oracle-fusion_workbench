import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  CheckCircle2, 
  Building, 
  Briefcase, 
  Mail, 
  MapPin, 
  DollarSign, 
  Layers 
} from 'lucide-react';

export default function HCMWorkarea({ workers, setWorkers }) {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'hire'
  const [searchQuery, setSearchQuery] = useState('');

  // Hire Form State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('Oracle Fusion Developer');
  const [department, setDepartment] = useState('Enterprise Applications');
  const [salary, setSalary] = useState('125000');
  const [location, setLocation] = useState('Redwood Shores, CA');
  const [hireSuccess, setHireSuccess] = useState(false);

  const filteredWorkers = workers.filter(w => 
    w.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.personNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleHireSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName) return;

    const newWorker = {
      personId: `1000${Math.floor(2000 + Math.random() * 8000)}`,
      personNumber: `EMP-${Math.floor(9100 + Math.random() * 800)}`,
      firstName,
      lastName,
      email: email || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@fusionenterprise.com`,
      jobTitle,
      department,
      businessUnit: 'US1 Business Unit',
      managerName: 'Sarah Jenkins',
      hireDate: new Date().toISOString().split('T')[0],
      assignmentStatus: 'ACTIVE_PROCESS',
      salary: parseFloat(salary),
      location
    };

    setWorkers([newWorker, ...workers]);
    setHireSuccess(true);
    setTimeout(() => {
      setHireSuccess(false);
      setActiveTab('directory');
      setFirstName('');
      setLastName('');
      setEmail('');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-inner">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Global Human Resources Workarea (HCM)
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-mono font-normal">
                PER_ALL_PEOPLE_F
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Manage worker records, explore job assignments, and run the Hire Employee Wizard.
            </p>
          </div>
        </div>

        {/* Subtabs */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'directory' ? 'bg-indigo-600 text-white shadow' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Worker Directory ({workers.length})
          </button>
          <button
            onClick={() => setActiveTab('hire')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'hire' ? 'bg-indigo-600 text-white shadow' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            Hire an Employee
          </button>
        </div>
      </div>

      {activeTab === 'directory' && (
        <div className="space-y-4">
          
          {/* Search bar */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
            <input
              type="text"
              placeholder="Search by name, person number, or job title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-lg pl-9 pr-4 py-2 text-xs focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Directory Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredWorkers.map((w) => (
              <div key={w.personId} className="redwood-card p-5 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center border border-indigo-200">
                        {w.firstName[0]}{w.lastName[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm leading-snug">
                          {w.firstName} {w.lastName}
                        </h3>
                        <span className="text-xs font-mono text-stone-500">{w.personNumber}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      ACTIVE
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-stone-400" />
                      <span className="font-semibold text-stone-800">{w.jobTitle}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-stone-400" />
                      <span>{w.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-stone-400" />
                      <span className="font-mono text-indigo-700">{w.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      <span>{w.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-mono">
                  <span>Hire Date: {w.hireDate}</span>
                  <span className="font-bold text-stone-800">${w.salary.toLocaleString()}/yr</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'hire' && (
        <div className="max-w-2xl mx-auto redwood-card p-6 space-y-5">
          <div className="border-b border-stone-200 pb-3">
            <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-indigo-600" />
              Hire Employee Wizard (Oracle HCM Flow)
            </h2>
            <p className="text-xs text-stone-500">
              Populate <code className="font-mono text-indigo-700">PER_ALL_PEOPLE_F</code> and <code className="font-mono text-indigo-700">PER_ALL_ASSIGNMENTS_M</code> tables.
            </p>
          </div>

          {hireSuccess ? (
            <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-900">Worker Hired Successfully!</h3>
              <p className="text-xs text-emerald-700 font-mono">Person Record Created & Assignment Active.</p>
            </div>
          ) : (
            <form onSubmit={handleHireSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Corporate Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. firstname.lastname@fusionenterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs font-mono focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Job Title</label>
                  <select
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs focus:bg-white"
                  >
                    <option value="Oracle Fusion ERP Developer">Oracle Fusion ERP Developer</option>
                    <option value="Senior Oracle Functional Consultant">Senior Oracle Functional Consultant</option>
                    <option value="HCM Solutions Specialist">HCM Solutions Specialist</option>
                    <option value="Supply Chain Analyst">Supply Chain Analyst</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs focus:bg-white"
                  >
                    <option value="Enterprise Applications">Enterprise Applications</option>
                    <option value="Cloud Integrations">Cloud Integrations</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Global Procurement">Global Procurement</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Annual Salary ($)</label>
                  <input
                    type="number"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs font-mono focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Work Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded px-3 py-2 text-xs focus:bg-white"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg shadow transition-colors"
                >
                  Complete Hire & Generate Assignment Number
                </button>
              </div>
            </form>
          )}

        </div>
      )}

    </div>
  );
}

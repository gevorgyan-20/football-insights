/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayerTransfer } from '../types/tactical';
import { 
  Search, 
  ArrowRight, 
  Plus, 
  X, 
  ArrowUpDown, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Users, 
  Award, 
  Globe, 
  FileText,
  Activity,
  UserPlus,
  Compass,
  AlertCircle
} from 'lucide-react';
import { triggerScoutingToast } from './AppShell';

interface TransferTrackerProps {
  initialTransfers: PlayerTransfer[];
}

export default function TransferTracker({ initialTransfers }: TransferTrackerProps) {
  const [transfers, setTransfers] = useState<PlayerTransfer[]>(initialTransfers);
  
  // Search, filter, and sorting states
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState<'All' | 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward'>('All');
  const [sortBy, setSortBy] = useState<'fee-desc' | 'fee-asc' | 'age-asc' | 'age-desc'>('fee-desc');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Negotiating' | 'Rumor'>('All');
  const [groupByClub, setGroupByClub] = useState(false);

  // New transfer modal/drawer state
  const [isAdding, setIsAdding] = useState(false);
  const [newTransfer, setNewTransfer] = useState({
    name: '',
    fee: '',
    position: 'Midfielder' as PlayerTransfer['position'],
    previousClub: '',
    newClub: '',
    age: '',
    nationality: '',
    status: 'Confirmed' as PlayerTransfer['status'],
    marketValue: '',
  });
  const [formError, setFormError] = useState('');

  // Handle addition of a transfer
  const handleAddTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTransfer.name || !newTransfer.fee || !newTransfer.previousClub || !newTransfer.newClub || !newTransfer.age) {
      setFormError('Please fill in all mandatory fields.');
      return;
    }

    const feeNum = parseFloat(newTransfer.fee);
    const ageNum = parseInt(newTransfer.age, 10);
    const mValueNum = parseFloat(newTransfer.marketValue) || feeNum;

    if (isNaN(feeNum) || feeNum < 0) {
      setFormError('Transfer fee must be a valid positive number.');
      return;
    }
    if (isNaN(ageNum) || ageNum <= 0 || ageNum > 100) {
      setFormError('Please enter a valid age.');
      return;
    }

    const transferObj: PlayerTransfer = {
      id: `t-${Date.now()}`,
      name: newTransfer.name,
      fee: feeNum,
      position: newTransfer.position,
      previousClub: newTransfer.previousClub,
      newClub: newTransfer.newClub,
      age: ageNum,
      nationality: newTransfer.nationality || 'Unknown',
      marketValue: mValueNum,
      status: newTransfer.status || 'Confirmed',
      imageUrl: newTransfer.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      transferDate: 'June 2026',
    };

    setTransfers(prev => [transferObj, ...prev]);
    
    // Trigger scouting toast notification
    triggerScoutingToast(
      'Transfer Registered', 
      `${transferObj.name} signed by ${transferObj.newClub} for €${transferObj.fee}M.`, 
      'success'
    );

    // Reset form and close
    setNewTransfer({
      name: '',
      fee: '',
      position: 'Midfielder',
      previousClub: '',
      newClub: '',
      age: '',
      nationality: '',
      status: 'Confirmed',
      marketValue: '',
    });
    setFormError('');
    setIsAdding(false);
  };

  // Helper colors for positions
  const getPositionBadgeClass = (pos: PlayerTransfer['position']) => {
    switch (pos) {
      case 'Goalkeeper': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Defender': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Midfielder': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Forward': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  // Helper colors for deal status
  const getStatusBadgeClass = (status?: PlayerTransfer['status']) => {
    switch (status) {
      case 'Confirmed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Negotiating': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Rumor': return 'bg-white/5 text-white/50 border-white/10';
      default: return 'bg-white/5 text-white/50 border-white/10';
    }
  };

  // Calculate live summary stats based on current visible/all transfers
  const metrics = useMemo(() => {
    const totalExpenditure = transfers.reduce((acc, t) => acc + t.fee, 0);
    const averageAge = transfers.length ? parseFloat((transfers.reduce((acc, t) => acc + t.age, 0) / transfers.length).toFixed(1)) : 0;
    const confirmedCount = transfers.filter(t => t.status === 'Confirmed').length;
    
    // Most expensive transfer
    const topTransfer = transfers.length ? [...transfers].sort((a, b) => b.fee - a.fee)[0] : null;

    return {
      totalExpenditure,
      averageAge,
      confirmedCount,
      topTransfer
    };
  }, [transfers]);

  // Calculate spending by position category
  const spendingByPosition = useMemo(() => {
    const summary = {
      Goalkeeper: 0,
      Defender: 0,
      Midfielder: 0,
      Forward: 0
    };
    transfers.forEach(t => {
      if (summary[t.position] !== undefined) {
        summary[t.position] += t.fee;
      }
    });
    return summary;
  }, [transfers]);

  // Filter and sort the array
  const filteredAndSortedTransfers = useMemo(() => {
    let result = transfers.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.previousClub.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.newClub.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPosition = positionFilter === 'All' || item.position === positionFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

      return matchesSearch && matchesPosition && matchesStatus;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'fee-desc') return b.fee - a.fee;
      if (sortBy === 'fee-asc') return a.fee - b.fee;
      if (sortBy === 'age-desc') return b.age - a.age;
      if (sortBy === 'age-asc') return a.age - b.age;
      return 0;
    });

    return result;
  }, [transfers, searchQuery, positionFilter, statusFilter, sortBy]);

  // Group transfers by newClub
  const transfersGroupedByClub = useMemo(() => {
    const groups: { [club: string]: PlayerTransfer[] } = {};
    filteredAndSortedTransfers.forEach(t => {
      if (!groups[t.newClub]) {
        groups[t.newClub] = [];
      }
      groups[t.newClub].push(t);
    });
    return groups;
  }, [filteredAndSortedTransfers]);

  // Reusable card renderer to avoid duplicate JSX
  const renderTransferCard = (item: PlayerTransfer) => {
    return (
      <motion.div
        key={item.id}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ 
          layout: { type: 'spring', stiffness: 180, damping: 25 },
          opacity: { duration: 0.2 },
          scale: { duration: 0.2 }
        }}
        whileHover={{ 
          y: -4, 
          borderColor: 'rgba(16, 185, 129, 0.4)',
          boxShadow: '0 10px 30px -10px rgba(16, 185, 129, 0.08)'
        }}
        className="bg-[#0e100e] border border-white/10 p-5 rounded-sm flex flex-col justify-between relative group h-64"
      >
        {/* Background layout hint */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/[0.02] to-transparent pointer-events-none" />

        {/* Card Top Header */}
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            {/* Position and Age Tag */}
            <span className={`px-2 py-0.5 rounded-sm text-[8px] font-mono uppercase tracking-widest border ${getPositionBadgeClass(item.position)}`}>
              {item.position}
            </span>
            <span className="text-[9px] font-mono text-white/40 uppercase">
              Age: <strong className="text-white/80 font-bold">{item.age}</strong>
            </span>
          </div>

          {/* Player Name and Nationality */}
          <div className="pt-1.5 flex items-center space-x-3">
            {/* Circle avatar logo */}
            <div className="w-9 h-9 bg-black border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400 font-bold">
              {item.imageUrl || item.name.slice(0,2).toUpperCase()}
            </div>
            <div>
              <h4 className="text-lg font-serif italic text-white group-hover:text-emerald-400 transition-colors line-clamp-1 leading-snug">
                {item.name}
              </h4>
              {item.nationality && (
                <span className="text-[8.5px] font-mono text-white/40 uppercase tracking-widest block">
                  <Globe className="w-2.5 h-2.5 inline mr-1 opacity-70 text-emerald-500" />
                  {item.nationality}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Deal Transfer Path (Previous Club -> New Club) */}
        <div className="py-4 border-y border-white/5 space-y-1.5 font-sans">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider">From</span>
            <span className="text-xs text-white/85 truncate font-medium max-w-[130px]">{item.previousClub}</span>
          </div>
          <div className="flex justify-center py-0.5 opacity-30">
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider">To</span>
            <span className="text-xs text-emerald-400 font-bold truncate max-w-[130px]">{item.newClub}</span>
          </div>
        </div>

        {/* Fee display and Status Indicator */}
        <div className="pt-3 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-white/35 uppercase tracking-widest">Acquisition Fee</span>
            <span className="text-2xl font-serif font-light text-white tracking-tight leading-none pt-0.5">
              €{item.fee}M
            </span>
          </div>

          {/* Status */}
          <div className="flex flex-col items-end">
            <span className="text-[8px] font-mono text-white/35 uppercase tracking-widest mb-1">Status</span>
            <span className={`px-2 py-0.5 rounded-sm text-[8px] font-mono uppercase tracking-widest border ${getStatusBadgeClass(item.status)}`}>
              {item.status}
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="w-full space-y-8" id="transfer-market-ledger-dashboard">
      {/* 1. Header Area with dynamic count */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-10 h-[1px] bg-white/40"></span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Intel Portal</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
            Summer <span className="italic font-normal text-emerald-400">Transfer</span> Market
          </h2>
          <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            Active Transfers Indexed: <span className="text-white font-bold">{transfers.length} Deals</span>
          </p>
        </div>

        {/* Action Button */}
        <div>
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs uppercase tracking-wider px-5 py-3 rounded-none font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] cursor-pointer"
            id="register-transfer-btn"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register New Transfer</span>
          </button>
        </div>
      </div>

      {/* 2. Top Metric Analytics Bento Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="ledger-stats-strip">
        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm relative overflow-hidden flex flex-col justify-between h-28">
          <span className="text-[9px] font-mono tracking-widest text-white/50 uppercase">Total Verified Outlay</span>
          <div className="flex items-baseline space-x-1">
            <span className="text-3xl font-serif font-light text-white">€{metrics.totalExpenditure.toFixed(0)}M</span>
            <span className="text-[10px] font-mono text-emerald-400 uppercase">Valuation</span>
          </div>
          <div className="text-[10px] text-white/30 font-mono flex items-center space-x-1">
            <DollarSign className="w-3 h-3 text-emerald-500" />
            <span>Reflects all currently listed deals</span>
          </div>
          <div className="absolute top-0 right-0 w-12 h-12 bg-white/[0.01] rounded-bl-full pointer-events-none border-l border-b border-white/5" />
        </div>

        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm relative overflow-hidden flex flex-col justify-between h-28">
          <span className="text-[9px] font-mono tracking-widest text-white/50 uppercase">Average Scout Age</span>
          <div className="flex items-baseline space-x-1">
            <span className="text-3xl font-serif font-light text-emerald-400">{metrics.averageAge}</span>
            <span className="text-xs text-white/50 uppercase">Years</span>
          </div>
          <div className="text-[10px] text-white/30 font-mono flex items-center space-x-1">
            <Users className="w-3 h-3 text-emerald-400" />
            <span>Optimal profile development tier</span>
          </div>
          <div className="absolute top-0 right-0 w-12 h-12 bg-white/[0.01] rounded-bl-full pointer-events-none border-l border-b border-white/5" />
        </div>

        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm relative overflow-hidden flex flex-col justify-between h-28">
          <span className="text-[9px] font-mono tracking-widest text-white/50 uppercase">Deals Status Distribution</span>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-3xl font-serif font-light text-white">{metrics.confirmedCount}</span>
            <span className="text-[10px] font-mono text-emerald-500 uppercase">Confirmed</span>
            <span className="text-white/20">/</span>
            <span className="text-xs text-white/40">{transfers.length - metrics.confirmedCount} Pending</span>
          </div>
          <div className="text-[10px] text-white/30 font-mono flex items-center space-x-1">
            <Award className="w-3 h-3 text-emerald-500" />
            <span>Success rate: {transfers.length ? Math.round((metrics.confirmedCount / transfers.length) * 100) : 0}%</span>
          </div>
          <div className="absolute top-0 right-0 w-12 h-12 bg-white/[0.01] rounded-bl-full pointer-events-none border-l border-b border-white/5" />
        </div>

        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm relative overflow-hidden flex flex-col justify-between h-28">
          <span className="text-[9px] font-mono tracking-widest text-white/50 uppercase">Headline Signature Move</span>
          {metrics.topTransfer ? (
            <div className="truncate">
              <span className="text-base font-serif italic text-white block truncate">{metrics.topTransfer.name}</span>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wide">
                €{metrics.topTransfer.fee}M • {metrics.topTransfer.newClub}
              </span>
            </div>
          ) : (
            <span className="text-xs text-white/40 font-mono">No transfers listed</span>
          )}
          <div className="text-[10px] text-white/30 font-mono flex items-center space-x-1">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span>Highest active deal expenditure</span>
          </div>
          <div className="absolute top-0 right-0 w-12 h-12 bg-white/[0.01] rounded-bl-full pointer-events-none border-l border-b border-white/5" />
        </div>
      </div>

      {/* 2.1. Spending Analytics Bar Block */}
      <div className="bg-[#0e100e] border border-white/10 p-5 rounded-none grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3 flex flex-col justify-center">
          <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase">Capital Distribution</span>
          <h3 className="text-xl font-serif italic text-white uppercase mt-1">Outlay by Sector</h3>
          <p className="text-[9.5px] font-sans text-white/40 mt-1 leading-relaxed">
            Real-time visualization of transfer market spending allocated across positional divisions.
          </p>
        </div>
        
        <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-[9px]">
          {Object.entries(spendingByPosition).map(([pos, fee]) => {
            const total = metrics.totalExpenditure || 1;
            const pct = Math.round((fee / total) * 100);
            const barColors = {
              Goalkeeper: 'bg-emerald-500',
              Defender: 'bg-blue-500',
              Midfielder: 'bg-amber-500',
              Forward: 'bg-red-500'
            };
            return (
              <div key={pos} className="bg-black/20 border border-white/5 p-3 space-y-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="uppercase text-white/60 font-bold tracking-wider">{pos}s</span>
                  <span className="font-bold text-white">€{fee}M ({pct}%)</span>
                </div>
                <div className="h-1.5 bg-white/5 border border-white/10 w-full relative">
                  <div
                    className={`h-full ${barColors[pos as keyof typeof barColors] || 'bg-emerald-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Interactive Filtering and Sorting Controls Console */}
      <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm space-y-4" id="ledger-controls-panel">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          
          {/* Search bar */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/40" />
            <input
              type="text"
              placeholder="Search player, clubs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder-white/30 font-mono focus:outline-none focus:border-emerald-500/50 transition-colors rounded-none"
            />
          </div>

          {/* Position Filters */}
          <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider mr-2 hidden sm:inline">Position:</span>
            {(['All', 'Goalkeeper', 'Defender', 'Midfielder', 'Forward'] as const).map((pos) => (
              <button
                key={pos}
                onClick={() => setPositionFilter(pos)}
                className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  positionFilter === pos
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* Second row of filters */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-3 border-t border-white/5">
          {/* Status Filter */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider mr-2">Deal Status:</span>
            {(['All', 'Confirmed', 'Negotiating', 'Rumor'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest border transition-all duration-200 cursor-pointer ${
                  statusFilter === st
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400'
                    : 'bg-black/20 border-white/5 text-white/40 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Sorting & Grouping */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-end">
            <div className="flex items-center space-x-2">
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider">Group:</span>
              <button
                onClick={() => setGroupByClub(!groupByClub)}
                className={`px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  groupByClub
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                {groupByClub ? 'By Destination' : 'No Grouping'}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider">Sort:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-black border border-white/10 pl-3 pr-8 py-1.5 text-[10px] font-mono text-white/80 focus:outline-none focus:border-emerald-500/50 uppercase tracking-wider rounded-none cursor-pointer"
                >
                  <option value="fee-desc">Fee (Highest first)</option>
                  <option value="fee-asc">Fee (Lowest first)</option>
                  <option value="age-asc">Age (Youngest first)</option>
                  <option value="age-desc">Age (Oldest first)</option>
                </select>
                <ArrowUpDown className="absolute right-2.5 top-2.5 h-3 w-3 text-white/40 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. The Main Grid Area */}
      <AnimatePresence mode="wait">
        {filteredAndSortedTransfers.length > 0 ? (
          groupByClub ? (
            <motion.div 
              key="grouped-transfers-container"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {Object.entries(transfersGroupedByClub).map(([clubName, clubTransfers]) => (
                <div key={clubName} className="space-y-4">
                  <div className="flex items-center space-x-2 border-b border-white/10 pb-2 font-mono">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <span className="text-xs font-bold uppercase text-white tracking-wider">{clubName}</span>
                    <span className="text-[9px] text-white/40">({clubTransfers.length} Deals)</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {clubTransfers.map((item) => renderTransferCard(item))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="grid-container"
              layout 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              id="transfers-grid"
            >
              <AnimatePresence>
                {filteredAndSortedTransfers.map((item) => renderTransferCard(item))}
              </AnimatePresence>
            </motion.div>
          )
        ) : (
          <motion.div 
            key="empty-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-[#0e100e] border border-white/10 p-12 text-center flex flex-col items-center justify-center space-y-3"
            id="transfers-empty-state"
          >
            <AlertCircle className="w-8 h-8 text-white/30 animate-pulse" />
            <div>
              <p className="text-xs font-mono text-white/55 uppercase tracking-widest">No matching scouting files found</p>
              <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed font-sans">
                Adjust your filters or register a new deal with the Scouting Intelligence Unit.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Register Deal Modal overlay */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0A0A0A] border border-white/10 p-6 md:p-8 max-w-lg w-full relative rounded-none shadow-2xl"
              id="register-deal-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setIsAdding(false);
                  setFormError('');
                }}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-mono tracking-widest uppercase mb-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>INTELLIGENCE SUBMISSION</span>
                </div>
                <h3 className="text-2xl font-serif italic text-white uppercase">Register Transfer Profile</h3>
                <p className="text-xs text-slate-400 mt-1">Submit confirmed deals or rumored insights to update the public index.</p>
              </div>

              {formError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2.5 text-xs font-mono mb-4 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleAddTransfer} className="space-y-4 font-mono text-xs">
                {/* Player Name */}
                <div className="space-y-1.5">
                  <label className="text-white/60 uppercase tracking-wider block">Player Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Erling Haaland"
                    value={newTransfer.name}
                    onChange={(e) => setNewTransfer(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none font-sans"
                  />
                </div>

                {/* Split Row for Age and Position */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Age *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 25"
                      value={newTransfer.age}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, age: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Position *</label>
                    <select
                      value={newTransfer.position}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, position: e.target.value as any }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none cursor-pointer"
                    >
                      <option value="Goalkeeper">Goalkeeper</option>
                      <option value="Defender">Defender</option>
                      <option value="Midfielder">Midfielder</option>
                      <option value="Forward">Forward</option>
                    </select>
                  </div>
                </div>

                {/* Split Row for From and To clubs */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Previous Club *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Manchester City"
                      value={newTransfer.previousClub}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, previousClub: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">New Club *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Real Madrid"
                      value={newTransfer.newClub}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, newClub: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none font-sans"
                    />
                  </div>
                </div>

                {/* Split Row for Fee and Nationality */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Transfer Fee (€ Millions) *</label>
                    <input
                      type="number"
                      required
                      step="any"
                      placeholder="e.g. 115"
                      value={newTransfer.fee}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, fee: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Nationality</label>
                    <input
                      type="text"
                      placeholder="e.g. Norway"
                      value={newTransfer.nationality}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, nationality: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none font-sans"
                    />
                  </div>
                </div>

                {/* Deal Status and Market Value */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Deal Status</label>
                    <select
                      value={newTransfer.status}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, status: e.target.value as any }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none cursor-pointer"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Negotiating">Negotiating</option>
                      <option value="Rumor">Rumor</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-white/60 uppercase tracking-wider block">Market Value (€ Millions)</label>
                    <input
                      type="number"
                      placeholder="Leave blank to match fee"
                      value={newTransfer.marketValue}
                      onChange={(e) => setNewTransfer(prev => ({ ...prev, marketValue: e.target.value }))}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 rounded-none"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdding(false);
                      setFormError('');
                    }}
                    className="px-4 py-2 text-[11px] uppercase tracking-wider border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-colors rounded-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-[11px] uppercase tracking-wider bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-colors rounded-none"
                  >
                    Register Deal
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Calendar, Wrench, Plus, FileText, Video, ShoppingCart, UserCheck, 
  CheckCircle, AlertCircle, ChevronRight, Settings, Menu, X, Sparkles, Loader, 
  Camera, Upload, User, MapPin, Mail, Phone, Building, Users, Key, Eye, Lock, 
  Star, CreditCard, ShieldCheck, Briefcase, ClipboardList, HardHat, Map, 
  ExternalLink, Hammer, ShieldAlert, CheckSquare, Image as ImageIcon, DollarSign, 
  PieChart, AlertTriangle, Receipt, Send, MessageSquare, Youtube, BookOpen, Bell, 
  Printer, QrCode, Clock, Download, Truck, ThumbsUp, EyeOff, LogIn, ArrowRight, Filter,
  History, Gavel, Wallet, UserCircle, Save, BarChart3, Lightbulb, StickyNote, Edit3, BadgeCheck,
  CloudRain, Sun, Cloud, Thermometer, Wind, Umbrella, Droplets, Sprout, Car, Snowflake,
  Leaf, Zap, Award, Flame, Box, Shirt, Waves, Bug, DoorOpen, LogOut, FileLock, Trash2, Archive,
  LayoutGrid, CalendarDays, FileCheck, TrendingUp, TrendingDown
} from 'lucide-react';

// --- Helpers ---
const triggerToast = (message, setToast) => { 
  setToast(message); 
  setTimeout(() => setToast(null), 4000); 
};

// --- CONSTANTS ---
const ASSET_TYPES = [
    { id: 'hvac', label: 'HVAC / AC', icon: Wind, lifespan: 15, avgCost: 5000 },
    { id: 'roof', label: 'Roof', icon: Umbrella, lifespan: 25, avgCost: 10000 },
    { id: 'waterHeater', label: 'Water Heater', icon: Flame, lifespan: 12, avgCost: 1200 },
    { id: 'fridge', label: 'Refrigerator', icon: Snowflake, lifespan: 13, avgCost: 1500 },
    { id: 'dishwasher', label: 'Dishwasher', icon: Droplets, lifespan: 9, avgCost: 800 },
    { id: 'washer', label: 'Washing Machine', icon: Shirt, lifespan: 10, avgCost: 900 },
    { id: 'dryer', label: 'Dryer', icon: Wind, lifespan: 13, avgCost: 800 },
    { id: 'sumpPump', label: 'Sump Pump', icon: Waves, lifespan: 7, avgCost: 400 },
    { id: 'smokeDetectors', label: 'Smoke Detectors', icon: AlertTriangle, lifespan: 10, avgCost: 50 },
    { id: 'windows', label: 'Windows', icon: Box, lifespan: 20, avgCost: 5000 },
    { id: 'electrical', label: 'Electrical Panel', icon: Zap, lifespan: 40, avgCost: 2500 },
    { id: 'yard', label: 'Yard / Landscaping', icon: Sprout, lifespan: 100, avgCost: 500 },
    { id: 'driveway', label: 'Driveway', icon: Car, lifespan: 20, avgCost: 3000 },
    { id: 'foundation', label: 'Foundation', icon: Home, lifespan: 100, avgCost: 10000 },
    { id: 'siding', label: 'Siding', icon: Home, lifespan: 30, avgCost: 8000 },
    { id: 'pestControl', label: 'Pest Control', icon: Bug, lifespan: 1, avgCost: 500 },
    { id: 'fireplace', label: 'Fireplace/Chimney', icon: Flame, lifespan: 50, avgCost: 3000 },
    { id: 'radon', label: 'Radon System', icon: Wind, lifespan: 10, avgCost: 1200 }
];

const PERMISSIONS_LIST = [
    { id: 'view_financials', label: 'View Financials' },
    { id: 'manage_properties', label: 'Add/Edit Properties' },
    { id: 'assign_tasks', label: 'Assign Tasks' },
    { id: 'edit_assets', label: 'Edit Assets' },
    { id: 'manage_staff', label: 'Manage Staff' },
    { id: 'complete_tasks', label: 'Complete Work Orders' }
];

// --- Mock Gemini AI Helpers ---
const callGeminiText = async (prompt) => {
  await new Promise(r => setTimeout(r, 1000)); 
  
  if (prompt.includes("Estimate cost for")) {
      return JSON.stringify({
          low: 1500,
          high: 3000,
          details: "Based on local averages, this project typically requires specialized labor and materials."
      });
  }

  if (prompt.includes("recommendations for")) {
      return JSON.stringify([
          "Consider checking permit requirements for this type of work.",
          "Look for energy-efficient materials to lower long-term costs.",
          "Schedule this during off-peak seasons for better contractor availability.",
          "Ensure detailed measurements are taken before purchasing materials."
      ]);
  }
  
  if (prompt.includes("Recommend replacements")) {
      return JSON.stringify({
          economy: { name: "Standard Efficiency Model", price: "$800 - $1,200", efficiency: "Standard", rating: 4.2, reason: "Good basic functionality, lower upfront cost.", link: "https://www.google.com/search?q=standard+efficiency+hvac" },
          standard: { name: "Energy Star Eco-Smart Model", price: "$1,400 - $1,800", efficiency: "High (Energy Star)", rating: 4.8, reason: "Best balance of price and long-term energy savings. Reduces carbon footprint.", bestValue: true, link: "https://www.google.com/search?q=energy+star+hvac" },
          luxury: { name: "Pro-Series Smart / AI Model", price: "$2,500+", efficiency: "Ultra High", rating: 4.9, reason: "Wi-Fi enabled, silent operation, predictive maintenance alerts.", link: "https://www.google.com/search?q=smart+ai+hvac" }
      });
  }
  
  if (prompt.includes("Generate tasks for") || prompt.includes("Generate 2 tasks")) {
      const lowerPrompt = prompt.toLowerCase();
      const assetName = lowerPrompt.split("for")[1]?.split("installed")[0].trim() || "item";
      let age = 0;
      const yearMatch = prompt.match(/installed (\d{4})/);
      if (yearMatch) { const year = parseInt(yearMatch[1]); age = new Date().getFullYear() - year; }
      let tasks = [];
      let riskLevel = 'Low';
      if (lowerPrompt.includes("roof") || lowerPrompt.includes("water") || lowerPrompt.includes("sump")) { riskLevel = 'High'; } else if (lowerPrompt.includes("hvac") || lowerPrompt.includes("furnace")) { riskLevel = 'Medium'; }
      tasks.push({
          title: `Inspect ${assetName}`, dueDateOffsetMonths: 6, assignedTo: 'owner', difficulty: 'Medium', cost: '$0', riskLevel: riskLevel, steps: ['Visual inspection for leaks/wear', 'Test functionality'], tools: ['Flashlight'], safety: ['Gloves']
      });
      tasks.push({
          title: `Preventative Maintenance: ${assetName}`, dueDateOffsetMonths: 12, assignedTo: 'owner', difficulty: 'Hard', cost: '$50', riskLevel: riskLevel, steps: ['Deep clean', 'Replace worn seals/filters'], tools: ['Wrench', 'Cleaner'], safety: ['Gloves', 'Eye Protection']
      });
      return JSON.stringify(tasks.map(t => ({...t, diyCost: t.cost, proInfo: { avgCost: t.difficulty === 'Hard' ? '$200' : '$100' } })));
  } else {
      return JSON.stringify({
          tools: ["Adjustable Wrench", "Screwdriver", "Towel"], safety: ["Safety Glasses", "Turn off Water Supply"], youtubeQuery: "how to repair leaky faucet diy", steps: ["Turn off water supply.", "Remove handle cap.", "Loosen packing nut.", "Replace washer.", "Reassemble."]
      });
  }
};

// --- COMPONENTS ---

const WeatherWidget = ({ assets, onCreateTask }) => {
    const [weather, setWeather] = useState(null);
    useEffect(() => {
        setTimeout(() => {
            setWeather({ temp: 42, advice: "Freeze Warning: Check pipes.", action: "Insulate Pipes", actionType: "plumbing", color: "bg-blue-50 text-blue-800", icon: Thermometer, rainChance: 10 });
        }, 500);
    }, []);
    if (!weather) return <div className="h-24 bg-slate-100 rounded-xl animate-pulse"></div>;
    const Icon = weather.icon;
    return (
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4"><div className={`p-3 rounded-full ${weather.color}`}><Icon size={24} /></div><div><h3 className="font-bold text-slate-800 flex items-center gap-2">{weather.temp}°F • {weather.rainChance}% Precip</h3><p className="text-sm text-slate-600 font-medium">{weather.advice}</p></div></div>
            {weather.actionType !== 'wait' && <button onClick={() => onCreateTask("Insulate Pipes", "outsource")} className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-slate-700 whitespace-nowrap"><Truck size={16}/> {weather.action}</button>}
        </div>
    );
};

const AuthScreen = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState('owner');
  const [authType, setAuthType] = useState('standard'); 
  const [formData, setFormData] = useState({ email: '', password: '', name: '', firmName: '' });
  const handleSubmit = (e) => { e.preventDefault(); const finalRole = authType === 'enterprise' ? 'property_manager' : role; const finalName = authType === 'enterprise' && formData.firmName ? `${formData.name} (${formData.firmName})` : formData.name || 'User'; onLogin({ name: finalName, email: formData.email, role: finalRole, isNewUser: isSignUp }); };
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative">
        <div className="flex border-b border-slate-100"><button onClick={() => setAuthType('standard')} className={`flex-1 py-4 text-sm font-bold transition-colors ${authType === 'standard' ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>Home & Pros</button><button onClick={() => setAuthType('enterprise')} className={`flex-1 py-4 text-sm font-bold transition-colors ${authType === 'enterprise' ? 'bg-purple-700 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>Enterprise / Firms</button></div>
        <div className={`${authType === 'enterprise' ? 'bg-purple-700' : 'bg-blue-600'} p-8 text-center transition-colors duration-300`}><div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">{authType === 'enterprise' ? <Building size={32} className="text-white" /> : <Home size={32} className="text-white" />}</div><h1 className="text-3xl font-bold text-white mb-2">{authType === 'enterprise' ? 'HomeBase Pro' : 'HomeBase'}</h1><p className={authType === 'enterprise' ? 'text-purple-100' : 'text-blue-100'}>{authType === 'enterprise' ? 'Property Management Portal' : 'Your home, managed on autopilot.'}</p></div>
        <div className="p-8"><h2 className="text-xl font-bold text-slate-800 mb-6 text-center">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2><form onSubmit={handleSubmit} className="space-y-4">{isSignUp && (<><div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Full Name</label><input required type="text" className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors" placeholder="Jane Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>{authType === 'enterprise' && (<div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Firm / Company Name</label><input required type="text" className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-purple-500 transition-colors" placeholder="Prestige Management" value={formData.firmName} onChange={e => setFormData({...formData, firmName: e.target.value})} /></div>)}</>)}<div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Email Address</label><input required type="email" className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /></div><div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Password</label><input required type="password" className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors" placeholder="••••••••" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} /></div>{isSignUp && authType === 'standard' && (<div><label className="block text-xs font-bold text-slate-500 mb-2 uppercase">I am a...</label><div className="grid grid-cols-3 gap-2">{['owner', 'tenant', 'contractor'].map((r) => (<button key={r} type="button" onClick={() => setRole(r)} className={`p-2 rounded-lg text-sm font-medium capitalize border ${role === r ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>{r}</button>))}</div></div>)}<button type="submit" className={`w-full text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all transform active:scale-95 shadow-lg mt-4 ${authType === 'enterprise' ? 'bg-purple-700' : 'bg-slate-900'}`}>{isSignUp ? 'Get Started' : 'Log In'}</button></form><div className="mt-6 text-center text-sm text-slate-500">{isSignUp ? 'Already have an account?' : "Don't have an account?"} <button onClick={() => setIsSignUp(!isSignUp)} className={`font-bold ml-1 hover:underline ${authType === 'enterprise' ? 'text-purple-700' : 'text-blue-600'}`}>{isSignUp ? 'Log In' : 'Sign Up'}</button></div></div>
      </div>
    </div>
  );
};

const OnboardingWizard = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ propertyName: '', address: '', assets: {} });
  const toggleAsset = (key) => setData(prev => { const newAssets = { ...prev.assets }; if (newAssets[key] !== undefined) delete newAssets[key]; else newAssets[key] = 0; return { ...prev, assets: newAssets }; });
  const updateAssetAge = (key, age) => setData(prev => ({ ...prev, assets: { ...prev.assets, [key]: parseInt(age) } }));
  const finishOnboarding = async () => { setLoading(true); await new Promise(r => setTimeout(r, 2000)); onComplete(data); };
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        <div className="bg-slate-900 text-white p-8 md:w-1/3 flex flex-col justify-between"><div><div className="flex items-center gap-2 mb-8"><Sparkles className="text-yellow-400" /><span className="font-bold text-lg">Setup Wizard</span></div><div className="space-y-4">{[1, 2, 3].map(i => (<div key={i} className={`flex items-center gap-3 ${step >= i ? 'text-white' : 'text-slate-600'}`}><div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= i ? 'border-white bg-white text-slate-900' : 'border-slate-600'}`}>{i}</div><span className="font-medium">{i === 1 ? 'Property' : i === 2 ? 'Inventory' : 'Analysis'}</span></div>))}</div></div></div>
        <div className="p-8 md:w-2/3 flex flex-col h-[500px]">
          {step === 1 && (<div className="space-y-6 animate-in slide-in-from-right fade-in duration-300"><div><h2 className="text-2xl font-bold text-slate-800">Let's start with your home.</h2><p className="text-slate-500">Where do you live?</p></div><div className="space-y-4"><div><label className="block text-sm font-bold text-slate-700 mb-1">Property Nickname</label><input type="text" className="w-full border p-3 rounded-lg" placeholder="e.g. My First Home" value={data.propertyName} onChange={e => setData({...data, propertyName: e.target.value})} /></div><div><label className="block text-sm font-bold text-slate-700 mb-1">Address</label><input type="text" className="w-full border p-3 rounded-lg" placeholder="123 Maple Ave" value={data.address} onChange={e => setData({...data, address: e.target.value})} /></div></div><div className="flex justify-end mt-auto"><button onClick={() => setStep(2)} disabled={!data.propertyName} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">Next <ArrowRight size={18}/></button></div></div>)}
          {step === 2 && (<div className="flex flex-col h-full animate-in slide-in-from-right fade-in duration-300"><div className="mb-4"><h2 className="text-2xl font-bold text-slate-800">What do you have?</h2><p className="text-slate-500">Select items and their approximate age.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-2 flex-1">{ASSET_TYPES.map(type => { const isSelected = data.assets[type.id] !== undefined; const Icon = type.icon; return (<div key={type.id} className={`p-3 rounded-xl border-2 transition-all ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300'}`}><div className="flex items-center gap-3 mb-2" onClick={() => toggleAsset(type.id)} role="button"><div className={`w-8 h-8 rounded-full flex items-center justify-center ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}><Icon size={16} /></div><span className="font-bold text-slate-700 text-sm flex-1">{type.label}</span>{isSelected && <CheckCircle size={16} className="text-blue-600"/>}</div>{isSelected && (<div className="mt-2 pt-2 border-t border-blue-200"><label className="text-[10px] uppercase font-bold text-blue-800">Age: {data.assets[type.id] === 0 ? 'New' : `${data.assets[type.id]} yrs`}</label><input type="range" min="0" max="30" step="1" value={data.assets[type.id]} onChange={(e) => updateAssetAge(type.id, e.target.value)} className="w-full h-1 bg-blue-200 rounded-lg appearance-none cursor-pointer mt-1"/></div>)}</div>); })}</div><div className="flex justify-between mt-4"><button onClick={() => setStep(1)} className="text-slate-500 font-bold px-4">Back</button><button onClick={() => setStep(3)} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2">Analyze <Sparkles size={18}/></button></div></div>)}
          {step === 3 && (<div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-300">{!loading ? (<><div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-2"><Sparkles size={40} /></div><div><h2 className="text-2xl font-bold text-slate-800">Ready to build?</h2><p className="text-slate-500 max-w-xs mx-auto mt-2">We will create your dashboard, calculate risks, and generate maintenance tasks.</p></div><button onClick={finishOnboarding} className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:scale-105 transition-all">Go to My Dashboard</button></>) : (<div className="flex flex-col items-center"><Loader size={48} className="text-blue-600 animate-spin mb-4" /><h3 className="text-xl font-bold text-slate-800">Analyzing Risks...</h3><p className="text-slate-500 text-sm mt-2">Checking asset life expectancy...</p></div>)}</div>)}
        </div>
      </div>
    </div>
  );
};

// 3. MAIN DASHBOARD
const Dashboard = ({ user, initialData, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [properties, setProperties] = useState(initialData.properties);
  const [currentPropertyId, setCurrentPropertyId] = useState(properties[0]?.id || 1);
  const [assets, setAssets] = useState(initialData.assets);
  const [tasks, setTasks] = useState(initialData.tasks);
  const [wishes, setWishes] = useState([]); 
  
  // UI States
  const [isPremium, setIsPremium] = useState(user.role === 'property_manager'); 
  const [isEnterprise, setIsEnterprise] = useState(user.role === 'property_manager'); 
  const [showPaywall, setShowPaywall] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showWishModal, setShowWishModal] = useState(false); 
  const [showWishDetailModal, setShowWishDetailModal] = useState(false); 
  const [showNotifications, setShowNotifications] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showEditAssetModal, setShowEditAssetModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showContractorEdit, setShowContractorEdit] = useState(false); 
  const [showUserProfileModal, setShowUserProfileModal] = useState(false); 
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showReplacementModal, setShowReplacementModal] = useState(false); 
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showEditTaskModal, setShowEditTaskModal] = useState(false);
  
  // New States
  const [dashboardView, setDashboardView] = useState('list'); 
  const [vaultLocked, setVaultLocked] = useState(true);
  const [vaultPin, setVaultPin] = useState('');
  const [showPinPad, setShowPinPad] = useState(false);
  const [showSellerPacketModal, setShowSellerPacketModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showIncomeModal, setShowIncomeModal] = useState(false);

  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [selectedWish, setSelectedWish] = useState(null); 
  const [selectedContractor, setSelectedContractor] = useState(null); 
  const [editingAsset, setEditingAsset] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null); 
  const chatEndRef = useRef(null);
  
  // Logic States
  const [isCompletingTask, setIsCompletingTask] = useState(false);
  const [completionImage, setCompletionImage] = useState(null);
  const [reviewData, setReviewData] = useState({ rating: 0, comment: '' });
  const [bidData, setBidData] = useState({ price: '', note: '' }); 
  const [newMessage, setNewMessage] = useState('');
  const [viewMode, setViewMode] = useState(user.role === 'property_manager' ? 'owner' : user.role); 
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);
  const [replacementOptions, setReplacementOptions] = useState(null); 
  const [filterRadius, setFilterRadius] = useState('10 miles');

  // Form States
  const [newAsset, setNewAsset] = useState({ name: '', type: 'Appliance', brand: '', model: '', installDate: '', warrantyDate: '' });
  const [newProperty, setNewProperty] = useState({ name: '', address: '', type: 'rental', leaseExpiry: '' }); 
  const [newIssue, setNewIssue] = useState({ title: '', description: '', priority: 'Medium' });
  const [newReceipt, setNewReceipt] = useState({ merchant: '', amount: '', date: '', category: 'Repairs', assetId: '', type: 'operational' });
  const [newWish, setNewWish] = useState({ title: '', description: '', budget: '' });
  const [newStaff, setNewStaff] = useState({ name: '', email: '', role: 'Technician', permissions: ['complete_tasks'] });
  const [newTask, setNewTask] = useState({ title: '', dueDate: '', assetId: '', difficulty: 'Medium' });
  const [newIncome, setNewIncome] = useState({ source: 'Rent', amount: '', date: '' });

  // Mock Data
  const [staff, setStaff] = useState([{ id: 1, name: 'Mike Tech', role: 'Technician', permissions: ['complete_tasks'] }, { id: 2, name: 'Sarah Mgr', role: 'Manager', permissions: ['view_financials', 'manage_properties', 'assign_tasks'] }]);
  const [contractors, setContractors] = useState([ 
      { id: 101, name: 'Speedy HVAC', specialty: 'HVAC', rating: 4.8, jobs: 12, badges: ['Licensed', 'Insured'], reviews: 45, portfolio: ['https://source.unsplash.com/random/200x200?hvac', 'https://source.unsplash.com/random/200x200?ac'] }, 
      { id: 102, name: 'Top Tier Roofing', specialty: 'Roofing', rating: 4.9, jobs: 8, badges: ['Licensed', 'Bonded'], reviews: 22, portfolio: ['https://source.unsplash.com/random/200x200?roof'] }
  ]);
  const [notifications, setNotifications] = useState([]);
  const [receipts, setReceipts] = useState(initialData.receipts || []);
  const [incomeLog, setIncomeLog] = useState(initialData.income || []);
  const INITIAL_PROFILE = { firstName: user.name.split(' ')[0], lastName: '', email: user.email, phone: '', address: '', bio: 'I prefer text messages. Gate code: 1234' };
  const [userProfile, setUserProfile] = useState(INITIAL_PROFILE);
  const [myContractorProfile, setMyContractorProfile] = useState({ name: 'Speedy HVAC', specialty: 'HVAC' });

  useEffect(() => {
    if (selectedTask) { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }
  }, [selectedTask?.comments]);

  const currentProperty = properties.find(p => p.id === currentPropertyId);
  const currentAssets = assets.filter(a => a.propertyId === currentPropertyId);
  const currentTasks = tasks.filter(t => {
    if (viewMode === 'technician') return t.assignedTo === 'staff-1';
    if (viewMode === 'contractor') return t.assignedTo === 'contractor-101' || t.bidRequested === 101 || t.status === 'bidding_open';
    if (t.propertyId !== currentPropertyId) return false;
    if (viewMode === 'tenant' && t.assignedTo !== 'tenant' && t.type !== 'issue') return false; 
    if (!showCompleted && t.status === 'completed') return false;
    return true;
  }).sort((a, b) => {
      const riskOrder = { 'High': 1, 'Medium': 2, 'Low': 3, 'Unknown': 4 };
      const riskDiff = (riskOrder[a.riskLevel || 'Unknown'] || 4) - (riskOrder[b.riskLevel || 'Unknown'] || 4);
      if (riskDiff !== 0) return riskDiff;
      return new Date(a.dueDate) - new Date(b.dueDate);
  });

  const currentReceipts = receipts.filter(r => r.propertyId === currentPropertyId);
  
  // Helper to add system message
  const addSystemMessage = (taskId, text) => {
    const systemMsg = { id: Date.now(), user: 'System', role: 'system', text, time: new Date().toLocaleString(), isSystem: true };
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, comments: [...(t.comments || []), systemMsg] } : t));
    if (selectedTask?.id === taskId) setSelectedTask(prev => ({ ...prev, comments: [...(prev.comments || []), systemMsg] }));
  };

  const getYoutubeSearchLink = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const getMapsLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const calculateTotalExpenses = () => currentReceipts.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2);
  const calculateTotalIncome = () => incomeLog.filter(i => i.propertyId === currentPropertyId).reduce((acc, curr) => acc + curr.amount, 0).toFixed(2);
  const calculateNOI = () => (calculateTotalIncome() - calculateTotalExpenses()).toFixed(2);
  const calculateAssetValue = (assetId) => receipts.filter(r => r.assetId === assetId).reduce((acc, curr) => acc + curr.amount, 0).toFixed(2);

  const calculateFinancials = () => { return { savings: 1250, spent: 450, materialCost: 120 }; };
  
  const calculateHomeHealth = () => {
      if (tasks.length === 0) return 100;
      const overdue = tasks.filter(t => t.status === 'overdue' && t.propertyId === currentPropertyId).length;
      const total = tasks.filter(t => t.propertyId === currentPropertyId).length;
      return Math.max(0, Math.round(100 - ((overdue / total) * 100)));
  };

  const getAssetAge = (installDate) => {
      if (!installDate) return 'Unknown';
      const age = new Date().getFullYear() - new Date(installDate).getFullYear();
      return age === 0 ? 'New' : `${age} yrs`;
  };
  
  const getAssetStatus = (asset) => {
      if (asset.status === 'retired') return { status: 'Retired', message: `Replaced ${asset.retiredDate || ''}`, bg: 'bg-slate-100', color: 'text-slate-500' };
      const age = new Date().getFullYear() - new Date(asset.installDate).getFullYear();
      if (age > 15) return { status: 'Critical', message: 'Needs Replacement', bg: 'bg-red-100', color: 'text-red-800' };
      if (age > 10) return { status: 'Warning', message: 'Aging', bg: 'bg-orange-100', color: 'text-orange-800' };
      return { status: 'Good', message: 'Good Condition', bg: 'bg-green-100', color: 'text-green-800' };
  };

  const checkWarranty = (warrantyDate) => {
      if (!warrantyDate) return null;
      const today = new Date();
      const expiration = new Date(warrantyDate);
      const diffTime = expiration - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays < 0) return { expired: true, text: "Expired" };
      if (diffDays < 60) return { expired: false, expiringSoon: true, text: `Expiring in ${diffDays} days` };
      return { expired: false, expiringSoon: false, text: `Valid until ${warrantyDate}` };
  };

  const getWarrantyAlerts = () => {
      return assets.filter(a => {
          if (a.status === 'retired') return false;
          const status = checkWarranty(a.warrantyDate);
          return status && status.expiringSoon;
      });
  };

  const getTimeOfDayGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return "Good Morning";
      if (hour < 18) return "Good Afternoon";
      return "Good Evening";
  };

  // --- Handlers ---
  const handleAddProperty = (e) => { e.preventDefault(); if (!isPremium && properties.length >= 1) { setShowPropertyModal(false); setShowPaywall(true); return; } const propId = Date.now(); setProperties([...properties, { ...newProperty, id: propId, image: 'bg-slate-600', tenantName: '', inviteCode: `RENT-${Math.floor(Math.random()*1000)}` }]); setCurrentPropertyId(propId); setShowPropertyModal(false); setNewProperty({ name: '', address: '', type: 'rental' }); triggerToast("Property added!", setToast); };
  const handleReportIssue = (e) => { e.preventDefault(); const issueTask = { id: Date.now(), assetId: null, propertyId: currentPropertyId, createdBy: 'tenant', assignedTo: 'owner', title: `ISSUE: ${newIssue.title}`, dueDate: new Date().toISOString().split('T')[0], status: 'pending', type: 'issue', diyInfo: { difficulty: 'Unknown', cost: '$0', steps: [newIssue.description], tools: [], safety: [] }, proInfo: { avgCost: 'TBD' }, comments: [{ id: 1, user: 'System', role: 'system', text: `Issue reported by Tenant: "${newIssue.description}"`, time: new Date().toLocaleString(), isSystem: true }], completionPhoto: null, reviews: { owner: null, assignee: null }, bids: [] }; setTasks([issueTask, ...tasks]); setShowIssueModal(false); setNewIssue({ title: '', description: '', priority: 'Medium' }); triggerToast(`📧 Email sent to Owner about new issue.`, setToast); };
  const handleSnapReminder = (e) => { const file = e.target.files[0]; if (file) { const reminderTask = { id: Date.now(), assetId: null, propertyId: currentPropertyId, createdBy: 'user', assignedTo: viewMode === 'owner' ? 'owner' : 'tenant', title: `REMINDER: Check Photo`, dueDate: new Date().toISOString().split('T')[0], status: 'pending', type: 'maintenance', diyInfo: { steps: ['Review snapped photo'], tools: [], safety: [] }, proInfo: { avgCost: '$0' }, comments: [], completionPhoto: null, bids: [] }; setTasks([reminderTask, ...tasks]); triggerToast("Snapshot saved as Reminder!", setToast); } };
  const handleAddReceipt = (e) => { e.preventDefault(); setReceipts([...receipts, { id: Date.now(), propertyId: currentPropertyId, ...newReceipt, amount: parseFloat(newReceipt.amount), image: 'uploaded_receipt.jpg' }]); setShowReceiptModal(false); setNewReceipt({ merchant: '', amount: '', date: '', category: 'Repairs', assetId: '', type: 'operational' }); };
  const handleReceiptImageUpload = (e) => { triggerToast("Receipt scanned! Info extracted.", setToast); setNewReceipt({ ...newReceipt, merchant: 'Home Depot', amount: '45.20' }); };
  const handleAddIncome = (e) => { e.preventDefault(); setIncomeLog([...incomeLog, { id: Date.now(), propertyId: currentPropertyId, ...newIncome, amount: parseFloat(newIncome.amount) }]); setShowIncomeModal(false); setNewIncome({ source: 'Rent', amount: '', date: '' }); triggerToast("Income Recorded", setToast); };
  
  const handleAddAsset = async (e) => { 
      e.preventDefault(); const assetId = Date.now(); const asset = { ...newAsset, id: assetId, propertyId: currentPropertyId, status: 'active', documents: [] }; setAssets([...assets, asset]); setShowAddModal(false); triggerToast("Asset Added! Generating schedule...", setToast); if (newAsset.brand || newAsset.name) { setIsGenerating(true); const prompt = `Generate tasks for ${newAsset.brand} ${newAsset.name} installed ${newAsset.installDate}`; const aiResponse = await callGeminiText(prompt); if (aiResponse) { try { const newTasksData = JSON.parse(aiResponse); if (Array.isArray(newTasksData)) { const generatedTasks = newTasksData.map((t, idx) => ({ id: Date.now() + idx, assetId: assetId, propertyId: currentPropertyId, createdBy: 'system', assignedTo: t.assignedTo || 'owner', title: t.title, dueDate: new Date(Date.now() + (t.dueDateOffsetMonths||6)*30*24*60*60*1000).toISOString().split('T')[0], status: 'pending', type: 'maintenance', riskLevel: t.riskLevel || 'Low', diyInfo: { difficulty: t.difficulty, cost: `$${t.diyCost || 0}`, steps: t.steps, tools: t.tools || [], safety: t.safety || [], partsLink: `https://amazon.com/s?k=${encodeURIComponent(t.title)}` }, proInfo: { avgCost: `$${t.proCost || 150}` }, comments: [], completionPhoto: null })); setTasks(prev => [...prev, ...generatedTasks]); triggerToast(`✨ Generated ${generatedTasks.length} tasks`, setToast); } } catch (err) { console.error(err); } } setIsGenerating(false); } setNewAsset({ name: '', type: 'Appliance', brand: '', model: '', installDate: '', warrantyDate: '' }); setActiveTab('assets'); };
  const handleUpdateAsset = (e) => { e.preventDefault(); setAssets(prev => prev.map(a => a.id === editingAsset.id ? editingAsset : a)); setShowEditAssetModal(false); triggerToast("Asset updated", setToast); };
  const handleRetireAsset = () => { setAssets(prev => prev.map(a => a.id === editingAsset.id ? { ...editingAsset, status: 'retired', retiredDate: new Date().toISOString().split('T')[0] } : a)); setShowEditAssetModal(false); triggerToast("Asset marked as retired/replaced", setToast); };
  const handleCompleteTask = () => { if (!selectedTask) return; setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, status: 'completed', completionPhoto: completionImage || 'simulated_url' } : t)); const name = user ? user.name : 'User'; addSystemMessage(selectedTask.id, `Task marked complete by ${name}.`); setIsCompletingTask(false); setCompletionImage(null); setShowReviewModal(true); };
  const handleAssignTask = (staffId) => { if (!selectedTask) return; const staffMember = staff.find(s => s.id === parseInt(staffId)); setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, assignedTo: `staff-${staffId}`, status: 'assigned' } : t)); setSelectedTask(prev => ({ ...prev, assignedTo: `staff-${staffId}`, status: 'assigned' })); addSystemMessage(selectedTask.id, `Work Order assigned to ${staffMember?.name}`); };
  const handleSubmitReview = (e) => { e.preventDefault(); const reviewKey = viewMode === 'owner' ? 'owner' : 'assignee'; const updatedReviews = { ...selectedTask.reviews, [reviewKey]: { ...reviewData, date: new Date().toISOString() } }; setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, reviews: updatedReviews } : t)); setSelectedTask(prev => ({ ...prev, reviews: updatedReviews })); addSystemMessage(selectedTask.id, `⭐ Review submitted by ${viewMode}`); setShowReviewModal(false); setReviewData({ rating: 0, comment: '' }); triggerToast('Review Submitted', setToast); };
  const handleSendMessage = (e) => { e.preventDefault(); if(!newMessage.trim() || !selectedTask) return; const userName = viewMode === 'owner' ? 'Owner' : viewMode === 'tenant' ? 'Tenant' : 'Mike'; const newComment = { id: Date.now(), user: userName, role: viewMode, text: newMessage, time: new Date().toLocaleString(), isSystem: false }; const updatedTask = { ...selectedTask, comments: [...(selectedTask.comments || []), newComment] }; setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t)); setSelectedTask(updatedTask); setNewMessage(''); };
  const handleGenerateGuide = async () => { if (!selectedTask) return; setIsGeneratingGuide(true); const asset = assets.find(a => a.id === selectedTask.assetId); const context = asset ? `${asset.brand} ${asset.name}` : 'General Property Issue'; const prompt = `DIY guide for "${selectedTask.title}" on "${context}". JSON: { "tools": [], "steps": [], "youtubeQuery": "", "safety": [] }`; const aiResponse = await callGeminiText(prompt); if (aiResponse) { try { const data = JSON.parse(aiResponse); const updatedTask = { ...selectedTask, diyInfo: { ...selectedTask.diyInfo, steps: data.steps, tools: data.tools, youtubeQuery: data.youtubeQuery, safety: data.safety } }; setSelectedTask(updatedTask); addSystemMessage(selectedTask.id, `AI Guide generated`); setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t)); } catch (err) { console.error(err); } } setIsGeneratingGuide(false); };
  const handleDelegateToTenant = () => { if (!selectedTask) return; setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, assignedTo: 'tenant', status: 'pending' } : t)); setSelectedTask(prev => ({ ...prev, assignedTo: 'tenant', status: 'pending' })); addSystemMessage(selectedTask.id, `Task delegated to Tenant.`); triggerToast(`📧 Instructions emailed to Tenant`, setToast); };
  const handleOpenForBids = () => { if (!selectedTask) return; setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, status: 'bidding_open' } : t)); setSelectedTask(prev => ({ ...prev, status: 'bidding_open' })); addSystemMessage(selectedTask.id, `Task opened for contractor bids.`); triggerToast(`📡 Request sent to marketplace`, setToast); };
  const handleContractorAccept = (task) => { setTasks(prev => prev.map(t => t.id === task.id ? { ...t, assignedTo: 'contractor-101', status: 'assigned' } : t)); addSystemMessage(task.id, `Job Accepted by Contractor`); triggerToast(`📧 Confirmation sent to Owner`, setToast); };
  const handleTaskImageUpload = (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onloadend = () => { setCompletionImage(reader.result); }; reader.readAsDataURL(file); } };
  
  const handleSubmitBid = (e) => { e.preventDefault(); const labor = parseFloat(bidData.labor); const materials = parseFloat(bidData.materials); const total = labor + materials; const newBid = { id: Date.now(), contractor: myContractorProfile.name, labor, materials, amount: total, note: bidData.note, rating: 4.8 }; const updatedTask = { ...selectedTask, bids: [...(selectedTask.bids || []), newBid] }; setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t)); setSelectedTask(updatedTask); setShowBidModal(false); setBidData({ labor: '', materials: '', note: '' }); triggerToast("Bid Submitted!", setToast); addSystemMessage(selectedTask.id, `Bid received from ${myContractorProfile.name}: $${total}`); };
  const handleUpdateContractorProfile = (e) => { e.preventDefault(); setShowContractorEdit(false); triggerToast("Profile Updated!", setToast); };
  const handleAcceptBid = (bid) => { const updatedTask = { ...selectedTask, assignedTo: 'contractor-101', status: 'assigned', acceptedBid: bid }; setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t)); setSelectedTask(updatedTask); addSystemMessage(selectedTask.id, `Bid accepted: $${bid.amount} from ${bid.contractor}`); triggerToast("Bid Accepted! Contractor notified.", setToast); };
  const handleAddWish = async (e) => { e.preventDefault(); const aiResponse = await callGeminiText(`Estimate cost for ${newWish.title} in ${userProfile.state}`); let estimate = { low: 1000, high: 2000 }; try { estimate = JSON.parse(aiResponse); } catch(e){} const wish = { id: Date.now(), propertyId: currentPropertyId, title: newWish.title, description: newWish.description, estimate, status: 'draft', recommendations: [] }; setWishes([...wishes, wish]); setShowWishModal(false); setNewWish({ title: '', description: '', budget: '' }); triggerToast("Project added to Wishlist!", setToast); };
  const handleWishAI = async () => { if (!selectedWish) return; triggerToast("Asking AI for recommendations...", setToast); const aiResponse = await callGeminiText(`recommendations for ${selectedWish.title}`); try { const recs = JSON.parse(aiResponse); const updatedWish = { ...selectedWish, recommendations: recs }; setWishes(prev => prev.map(w => w.id === selectedWish.id ? updatedWish : w)); setSelectedWish(updatedWish); } catch(e) {} };
  const handleWishDIY = async () => { if (!selectedWish) return; triggerToast("Generating DIY Plan...", setToast); const aiResponse = await callGeminiText(`Generate DIY guide for ${selectedWish.title}`); try { const guide = JSON.parse(aiResponse); const updatedWish = { ...selectedWish, diyGuide: guide }; setWishes(prev => prev.map(w => w.id === selectedWish.id ? updatedWish : w)); setSelectedWish(updatedWish); } catch(e) {} };
  const handleWishToBid = (wish) => { const newTask = { id: Date.now(), assetId: null, propertyId: currentPropertyId, createdBy: 'owner', assignedTo: 'owner', title: `PROJECT: ${wish.title}`, dueDate: new Date().toISOString().split('T')[0], status: 'bidding_open', type: 'project', diyInfo: { steps: [wish.description], tools: [], safety: [] }, proInfo: { avgCost: `$${wish.estimate.low} - $${wish.estimate.high}` }, comments: [], completionPhoto: null, bids: [], milestones: [{id: 1, title: 'Deposit', completed: false}, {id: 2, title: 'Halfway Point', completed: false}, {id: 3, title: 'Completion', completed: false}] }; setTasks([...tasks, newTask]); setWishes(wishes.filter(w => w.id !== wish.id)); triggerToast("Project sent to Marketplace for Bidding!", setToast); };
  const handleUpdateProfile = (e) => { e.preventDefault(); setShowUserProfileModal(false); triggerToast("Profile Updated", setToast); };
  const handleAddStaff = (e) => { e.preventDefault(); const newStaffMember = { id: Date.now(), name: newStaff.name, role: newStaff.role, permissions: newStaff.permissions }; setStaff([...staff, newStaffMember]); setShowStaffModal(false); setNewStaff({ name: '', email: '', role: 'Technician', permissions: ['complete_tasks'] }); triggerToast(`${newStaff.role} invited!`, setToast); };
  const togglePermission = (permId) => { setNewStaff(prev => { const perms = prev.permissions.includes(permId) ? prev.permissions.filter(p => p !== permId) : [...prev.permissions, permId]; return { ...prev, permissions: perms }; }); };
  const handleRoleSelect = (roleName) => { let defaults = []; if (roleName === 'Manager') defaults = ['view_financials', 'manage_properties', 'assign_tasks', 'edit_assets', 'manage_staff']; if (roleName === 'Technician') defaults = ['complete_tasks']; setNewStaff(prev => ({ ...prev, role: roleName, permissions: defaults })); };
  const handleAddTask = (e) => { e.preventDefault(); const newTaskObj = { id: Date.now(), assetId: newTask.assetId === 'general' ? null : parseInt(newTask.assetId), propertyId: currentPropertyId, createdBy: 'user', assignedTo: 'owner', title: newTask.title, dueDate: newTask.dueDate, status: 'pending', type: 'maintenance', riskLevel: 'Medium', diyInfo: { difficulty: newTask.difficulty, cost: '$0', steps: ['Manual task'], tools: [], safety: [] }, proInfo: { avgCost: '$0' }, comments: [], completionPhoto: null, bids: [] }; setTasks([...tasks, newTaskObj]); setShowAddTaskModal(false); triggerToast("Task added manually.", setToast); };
  const handleUpdateTask = (e) => { e.preventDefault(); setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, dueDate: selectedTask.dueDate, frequency: selectedTask.frequency } : t)); setShowEditTaskModal(false); triggerToast("Task updated.", setToast); };
  const handleWeatherTask = (title, actionType) => { if (actionType === 'wait') return; const newTask = { id: Date.now(), assetId: null, propertyId: currentPropertyId, createdBy: 'system', assignedTo: 'owner', title: title, dueDate: new Date().toISOString().split('T')[0], status: 'pending', type: 'maintenance', riskLevel: 'Medium', diyInfo: { difficulty: 'Medium', cost: '$0', steps: ['Check weather conditions', 'Perform task safely'], tools: [], safety: [] }, proInfo: { avgCost: '$50 - $150' }, comments: [], completionPhoto: null }; setTasks(prev => [...prev, newTask]); triggerToast(`Task "${title}" added to dashboard.`, setToast); };
  const handleGetReplacements = async (asset) => { setSelectedAsset(asset); setShowReplacementModal(true); if (!replacementOptions || replacementOptions.assetId !== asset.id) { const aiResponse = await callGeminiText(`Recommend replacements for ${getAssetAge(asset.installDate)} year old ${asset.brand} ${asset.name}`); try { const options = JSON.parse(aiResponse); setReplacementOptions({ assetId: asset.id, ...options }); } catch(e) {} } };
  
  // Vault Logic
  const handleVaultAccess = (pin) => { if (pin === '1234') { setVaultLocked(false); setShowPinPad(false); triggerToast("Vault Unlocked", setToast); } else { triggerToast("Incorrect PIN", setToast); } };
  const handleToggleMilestone = (mId) => {
      const updatedMilestones = selectedTask.milestones.map(m => m.id === mId ? { ...m, completed: !m.completed } : m);
      const updatedTask = { ...selectedTask, milestones: updatedMilestones };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      setSelectedTask(updatedTask);
  };
  
  const handleRequestChangeOrder = () => {
      const msg = { id: Date.now(), user: 'Contractor', role: 'contractor', text: 'Requesting Change Order: Additional $200 for pipe fitting.', time: new Date().toLocaleString(), type: 'change_order', amount: 200, status: 'pending' };
      const updatedTask = { ...selectedTask, comments: [...(selectedTask.comments || []), msg] };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      setSelectedTask(updatedTask);
  };

  const handleApproveChangeOrder = (msgId) => {
      const updatedComments = selectedTask.comments.map(c => c.id === msgId ? { ...c, status: 'approved', text: `${c.text} (APPROVED)` } : c);
      const updatedTask = { ...selectedTask, comments: updatedComments };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      setSelectedTask(updatedTask);
      triggerToast("Change Order Approved", setToast);
  };

  const handleGenerateInvoice = () => {
      setShowInvoiceModal(true);
  };

  const handleSendInvoice = () => {
      setShowInvoiceModal(false);
      triggerToast("Invoice sent to Owner!", setToast);
  };

  const handleGenerateSellerPacket = () => {
      setShowSellerPacketModal(true);
  };

  const handleDownloadReport = () => {
      setShowSellerPacketModal(false);
      triggerToast("Home History Report Downloaded!", setToast);
  };

  // --- RENDER ---
  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {toast && <div className="fixed top-4 right-4 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-xl z-[100] flex items-center gap-3 animate-bounce"><Mail size={18} className="text-green-400"/><span className="text-sm font-medium">{toast}</span></div>}
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="bg-slate-900 text-white p-4 flex flex-col h-full">
           <div className="flex items-center gap-3 mb-6 px-2">
             <button onClick={() => setActiveTab('dashboard')} className="flex items-center gap-2 hover:opacity-80"><div className="bg-blue-500 p-2 rounded-lg"><Home size={24} className="text-white" /></div><h1 className="font-bold text-xl tracking-tight">HomeBase</h1></button>
           </div>
           
           <div className="mb-6"><div className="relative group">
               {isEnterprise && viewMode === 'owner' ? (
                 <button onClick={() => setActiveTab('properties')} className="w-full flex items-center justify-between bg-slate-800 hover:bg-slate-700 p-3 rounded-lg border border-slate-700 transition-colors"><span className="flex items-center gap-2 truncate"><Building size={16} className="text-blue-400" /><span className="truncate">{currentProperty?.name}</span></span><ChevronRight size={14} className="text-slate-500" /></button>
               ) : viewMode === 'contractor' ? (
                 <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-slate-300 flex items-center justify-between group"><div className="flex items-center gap-2"><Truck size={16} className="text-orange-500"/> {myContractorProfile.name}</div><button onClick={() => setShowContractorEdit(true)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white"><Settings size={12}/></button></div>
               ) : (
                 <>
                  <button className="w-full flex items-center justify-between bg-slate-800 hover:bg-slate-700 p-3 rounded-lg border border-slate-700 transition-colors"><span className="flex items-center gap-2 truncate"><Building size={16} className="text-blue-400" /><span className="truncate">{currentProperty?.name || 'No Property'}</span></span><ChevronRight size={14} className="text-slate-500" /></button>
                  <div className="absolute top-full left-0 w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden hidden group-hover:block z-20">
                      {properties.map(prop => (<button key={prop.id} onClick={() => setCurrentPropertyId(prop.id)} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-700 flex items-center justify-between ${currentPropertyId === prop.id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>{prop.name}</button>))}
                      <div className="border-t border-slate-700 p-2"><button onClick={handleAddProperty} className="w-full flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 px-2 py-1"><Plus size={12} /> Add Property {!isPremium && properties.length >= 1 && <Lock size={10} className="ml-auto text-amber-500" />}</button></div>
                  </div>
                 </>
               )}
           </div></div>
           
           <nav className="flex flex-col gap-2">
             {(viewMode === 'owner' || viewMode === 'tenant' || (isEnterprise && viewMode === 'technician')) && <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Calendar size={20} /> {viewMode === 'technician' ? 'My Jobs' : viewMode === 'contractor' ? 'Job Board' : 'Dashboard'}</button>}
             {(viewMode === 'contractor') && <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Truck size={20} /> My Jobs</button>}
             
             {viewMode === 'owner' && <button onClick={() => setActiveTab('projects')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'projects' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Lightbulb size={20} /> Wishlist</button>}
             {viewMode === 'owner' && <button onClick={() => setActiveTab('assets')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'assets' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Wrench size={20} /> My Assets</button>}
             {viewMode === 'owner' && <button onClick={() => setActiveTab('documents')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'documents' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><FileText size={20} /> Documents</button>}
             {isEnterprise && viewMode === 'owner' && <button onClick={() => setActiveTab('team')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'team' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Briefcase size={20} /> Team</button>}
             {isEnterprise && viewMode === 'owner' && <button onClick={() => setActiveTab('properties')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'properties' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><Building size={20} /> Properties</button>}
             {(viewMode === 'owner' || (viewMode === 'technician' && isEnterprise)) && <button onClick={() => setActiveTab('financials')} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'financials' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><DollarSign size={20} /> Financials</button>}
             {viewMode === 'owner' && <button onClick={() => { if (!isPremium && !isEnterprise) { setShowPaywall(true); } else { setActiveTab('tenants'); setMobileMenuOpen(false); } }} className={`flex items-center gap-3 p-3 rounded-lg transition-all w-full text-left group ${activeTab === 'tenants' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><div className="flex items-center gap-3 flex-1"><Users size={20} /> Tenant Access</div>{!isPremium && !isEnterprise && <Lock size={14} className="text-amber-500 group-hover:animate-pulse" />}</button>}
             
             <button onClick={() => setShowUserProfileModal(true)} className="flex items-center gap-3 p-3 text-slate-400 hover:bg-slate-800 rounded-lg"><UserCircle size={20}/> Profile</button>
             <button onClick={onLogout} className="mt-auto flex items-center gap-3 p-3 text-red-400 hover:bg-slate-800 rounded-lg"><LogOut size={20}/> Log Out</button>
           </nav>
           
           <div className="mt-auto pt-4 border-t border-slate-800">
               {viewMode === 'owner' && (
                 <div className="mb-4 bg-slate-800 p-4 rounded-xl">
                    <div className="flex justify-between text-xs mb-2 text-slate-300"><span>Home Health</span><span>{calculateHomeHealth()}%</span></div>
                    <div className="w-full bg-slate-700 h-2 rounded-full"><div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{width: `${calculateHomeHealth()}%`}}></div></div>
                 </div>
               )}
               <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                  <div className="flex items-center justify-between mb-2"><span className="text-xs text-slate-400 font-medium">Role Simulator</span><Eye size={14} className="text-slate-500" /></div>
                  <div className="grid grid-cols-2 gap-1 mb-1">
                     <button onClick={() => setViewMode('owner')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'owner' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>Owner</button>
                     <button onClick={() => setViewMode('tenant')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'tenant' ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 text-slate-400'}`}>Tenant</button>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                     {isEnterprise && <button onClick={() => setViewMode('technician')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'technician' ? 'bg-purple-500 text-white' : 'bg-slate-700 text-slate-400'}`}>Tech</button>}
                     <button onClick={() => setViewMode('contractor')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'contractor' ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-400'}`}>Contractor</button>
                  </div>
               </div>
            </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto mt-10 md:mt-0">
           {activeTab === 'dashboard' && (
             <div className="space-y-8">
                {viewMode === 'owner' && getWarrantyAlerts().length > 0 && (
                    <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="text-orange-600"/>
                            <div>
                                <h4 className="font-bold text-orange-900">Warranty Expiring Soon</h4>
                                <p className="text-sm text-orange-800">You have {getWarrantyAlerts().length} items expiring soon.</p>
                            </div>
                        </div>
                        <button onClick={() => setActiveTab('assets')} className="bg-white text-orange-900 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-orange-100">View Assets</button>
                    </div>
                )}
                {viewMode === 'owner' && <WeatherWidget assets={currentAssets} onCreateTask={handleWeatherTask} />}

               <header className="flex justify-between items-start">
                 <div>
                   <h2 className="text-2xl font-bold text-slate-800">
                       {viewMode === 'tenant' ? 'Welcome Home' : viewMode === 'contractor' ? 'Job Board' : (
                           <div className="flex flex-col">
                               <span>{getTimeOfDayGreeting()}, {user.name.split(' ')[0]}</span>
                               {viewMode === 'owner' && <span className="text-sm text-slate-500 font-normal">Weather Alert: Freeze warning tonight. Check pipes.</span>}
                               {viewMode === 'owner' && currentProperty?.type === 'rental' && currentProperty.leaseExpiry && (
                                   <span className="text-xs text-red-500 font-bold mt-1 bg-red-50 px-2 py-1 rounded inline-block w-fit">
                                       <AlertCircle size={10} className="inline mr-1"/> Lease Ends: {currentProperty.leaseExpiry}
                                   </span>
                               )}
                           </div>
                       )}
                   </h2>
                   <p className="text-slate-500">{viewMode === 'contractor' ? 'Open Bids & Active Jobs' : `${currentTasks.length} active tasks.`}</p>
                 </div>
                 <div className="flex gap-2">
                     {(viewMode === 'owner' || viewMode === 'tenant') && (
                         <div className="bg-white border border-slate-200 p-1 rounded-lg flex gap-1 h-10 items-center shadow-sm">
                             <button onClick={() => setDashboardView('list')} className={`p-2 rounded ${dashboardView === 'list' ? 'bg-slate-100 text-slate-900' : 'text-slate-400'}`}><LayoutGrid size={16}/></button>
                             <button onClick={() => setDashboardView('calendar')} className={`p-2 rounded ${dashboardView === 'calendar' ? 'bg-slate-100 text-slate-900' : 'text-slate-400'}`}><CalendarDays size={16}/></button>
                         </div>
                     )}
                     <button onClick={() => setShowCompleted(!showCompleted)} className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium ${showCompleted ? 'bg-slate-200 text-slate-700' : 'text-slate-500 hover:bg-slate-100'}`}><CheckCircle size={16}/> {showCompleted ? 'Hide' : 'Done'}</button>
                     {/* SNAP BUTTON */}
                     <label className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2 cursor-pointer">
                         <Camera size={18}/> Snap <input type="file" className="hidden" onChange={handleSnapReminder} />
                     </label>
                     {viewMode === 'owner' && <button onClick={() => setShowAddTaskModal(true)} className="bg-white border border-slate-200 px-4 py-2 rounded-lg shadow-sm flex items-center gap-2 hover:bg-slate-50 text-slate-700"><Plus size={18}/></button>}
                     {viewMode === 'owner' && <button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md flex items-center gap-2"><Plus size={18} /> Asset</button>}
                 </div>
               </header>
               
               {viewMode === 'contractor' && (
                   <div className="flex gap-2 mb-4">
                       <select className="border p-2 rounded-lg text-sm bg-white" value={filterRadius} onChange={e=>setFilterRadius(e.target.value)}>
                           <option>5 miles</option>
                           <option>10 miles</option>
                           <option>25 miles</option>
                           <option>50+ miles</option>
                       </select>
                       <select className="border p-2 rounded-lg text-sm bg-white">
                           <option>All Job Types</option>
                           <option>HVAC</option>
                           <option>Plumbing</option>
                           <option>Renovation</option>
                       </select>
                   </div>
               )}

               {dashboardView === 'calendar' && (viewMode === 'owner' || viewMode === 'tenant') ? (
                   <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 min-h-[400px]">
                       <h3 className="font-bold mb-4 text-slate-700">Upcoming Schedule</h3>
                       <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400">
                           <div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div>
                       </div>
                       <div className="grid grid-cols-7 gap-2">
                           {[...Array(35)].map((_, i) => (
                               <div key={i} className="border h-24 rounded-lg p-1 relative hover:bg-slate-50">
                                   <span className="text-xs text-slate-400 absolute top-1 left-2">{i+1}</span>
                                   {currentTasks.filter(t => new Date(t.dueDate).getDate() === i+1).map(t => (
                                       <div key={t.id} onClick={() => setSelectedTask(t)} className={`text-[10px] truncate rounded px-1 mt-4 cursor-pointer ${t.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                           {t.title}
                                       </div>
                                   ))}
                               </div>
                           ))}
                       </div>
                   </div>
               ) : (
               <div className="grid gap-4">
                  {currentTasks.length === 0 ? <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-400">No active tasks!</div> : currentTasks.map(task => {
                    const linkedAsset = assets.find(a => a.id === task.assetId);
                    return (
                    <div key={task.id} className={`bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center cursor-pointer hover:shadow-md ${task.status === 'completed' ? 'opacity-60 bg-slate-50' : ''} ${task.riskLevel === 'High' ? 'border-l-4 border-l-red-500' : ''}`} onClick={() => setSelectedTask(task)}>
                       <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${task.status === 'completed' ? 'bg-green-100 text-green-600' : task.type === 'issue' ? 'bg-red-100 text-red-600' : task.type === 'project' ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-600'}`}>{task.status === 'completed' ? <CheckCircle size={20}/> : task.type === 'issue' ? <AlertTriangle size={20}/> : task.type === 'project' ? <Lightbulb size={20}/> : <Wrench size={20}/>}</div>
                          <div>
                             <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">{linkedAsset ? linkedAsset.name : 'General'}</div>
                             <div className="flex items-center gap-2">
                                <h4 className={`font-bold text-slate-800 ${task.status === 'completed' ? 'line-through decoration-slate-400' : ''}`}>{task.title}</h4>
                                {task.riskLevel === 'High' && <span className="bg-red-50 text-red-700 text-[10px] px-1.5 py-0.5 rounded font-bold border border-red-100">High Risk</span>}
                                {task.createdBy === 'tenant' && <span className="bg-red-100 text-red-700 text-[10px] px-1.5 py-0.5 rounded font-bold">Tenant Report</span>}
                                {task.type === 'project' && <span className="bg-indigo-100 text-indigo-700 text-[10px] px-1.5 py-0.5 rounded font-bold">Improvement</span>}
                             </div>
                             <p className="text-xs text-slate-500">Due: {task.dueDate}</p>
                             {(viewMode === 'technician' || viewMode === 'contractor') && (<p className="text-xs text-blue-600 font-bold mt-1 flex items-center gap-1"><MapPin size={10}/> {properties.find(p=>p.id===task.propertyId)?.address}</p>)}
                          </div>
                       </div>
                       {viewMode === 'contractor' && task.status === 'bidding_open' ? <button onClick={(e) => {e.stopPropagation(); setShowBidModal(true); setSelectedTask(task);}} className="bg-green-600 text-white px-4 py-2 rounded text-sm font-bold">Submit Bid</button> : <ChevronRight className="text-slate-300"/>}
                    </div>
                  )})}
               </div>
               )}
             </div>
           )}

           {/* --- TAB VIEWS --- */}
           {activeTab === 'projects' && (
               <div className="space-y-6">
                   <header className="flex justify-between items-center"><div><h2 className="text-2xl font-bold text-slate-800">Improvement Wishlist</h2><p className="text-slate-500">Plan your dream upgrades.</p></div><button onClick={() => setShowWishModal(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={18}/> New Project</button></header>
                   <div className="grid gap-4">{wishes.map(w => (
                       <div key={w.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-indigo-300" onClick={() => { setSelectedWish(w); setShowWishDetailModal(true); }}>
                           <div className="flex justify-between items-start">
                               <h3 className="font-bold text-lg mb-1">{w.title}</h3>
                               <button className="text-slate-300 hover:text-indigo-600"><Edit3 size={16}/></button>
                           </div>
                           <p className="text-slate-500 text-sm mb-4">{w.description}</p>
                           <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                               <div className="text-sm font-bold text-slate-800">Est: ${w.estimate?.low} - ${w.estimate?.high}</div>
                               <button onClick={(e) => {e.stopPropagation(); handleWishToBid(w)}} className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded font-bold hover:bg-orange-200">Open for Bids</button>
                           </div>
                       </div>
                   ))}</div>
               </div>
           )}

           {activeTab === 'properties' && isEnterprise && (
               <div className="space-y-6">
                   <header className="flex justify-between items-center">
                       <div><h2 className="text-2xl font-bold text-slate-800">Portfolio</h2><p className="text-slate-500">Manage your managed properties.</p></div>
                       <button onClick={() => setShowPropertyModal(true)} className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md transition-all"><Plus size={18}/> Add Property</button>
                   </header>
                   <div className="grid gap-4">{properties.map(p => (
                       <div key={p.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center cursor-pointer hover:border-purple-300" onClick={() => { setCurrentPropertyId(p.id); setActiveTab('dashboard'); }}>
                           <div className="flex items-center gap-4"><div className="bg-slate-100 p-3 rounded-full"><Building className="text-slate-600"/></div><div><h3 className="font-bold text-slate-800">{p.name}</h3><p className="text-sm text-slate-500">{p.address}</p></div></div>
                           <div className="text-right">
                               <p className="text-2xl font-bold text-purple-600">{tasks.filter(t=>t.propertyId===p.id && t.status!=='completed').length}</p>
                               <p className="text-xs text-slate-400">Open Tickets</p>
                               <p className="text-[10px] text-red-500 font-bold mt-1">Lease Exp: 2024-12-01</p>
                           </div>
                       </div>
                   ))}</div>
               </div>
           )}

           {activeTab === 'assets' && viewMode === 'owner' && (
              <div className="grid md:grid-cols-3 gap-6">
                 {currentAssets.map(asset => {
                    const status = getAssetStatus(asset);
                    const warrantyStatus = checkWarranty(asset.warrantyDate);
                    return (
                        <div key={asset.id} className={`bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative group ${asset.status === 'retired' ? 'opacity-50 grayscale' : ''}`}>
                            <div className="flex justify-between items-start">
                                <div><h3 className="font-bold text-slate-800">{asset.name}</h3><p className="text-sm text-slate-500">{asset.brand} {asset.model ? `(${asset.model})` : ''}</p></div>
                                <button onClick={() => { setEditingAsset(asset); setShowEditAssetModal(true); }} className="text-slate-300 hover:text-blue-600"><Settings size={18}/></button>
                            </div>
                            <div className={`mt-3 mb-3 p-2 rounded-lg text-xs font-bold flex justify-between items-center ${status.bg} ${status.color}`}>
                                <span>{asset.status === 'retired' ? 'Archived' : getAssetAge(asset.installDate) + ' old'}</span>
                                <span>{status.message}</span>
                            </div>
                            {warrantyStatus && warrantyStatus.expiringSoon && asset.status !== 'retired' && (
                                <div className="mb-3 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded flex items-center gap-1"><AlertTriangle size={10}/> {warrantyStatus.text}</div>
                            )}
                            <div className="mb-3 text-xs text-slate-500 flex justify-between">
                                <span>Total Invested:</span>
                                <span className="font-bold text-slate-800">${calculateAssetValue(asset.id)}</span>
                            </div>
                            {status.status !== 'Good' && asset.status !== 'retired' && (
                                <button onClick={() => handleGetReplacements(asset)} className="w-full mb-3 text-xs bg-orange-100 text-orange-700 py-1.5 rounded font-bold hover:bg-orange-200 flex items-center justify-center gap-1">
                                    <Sparkles size={12}/> View Upgrades
                                </button>
                            )}
                            <div className="mt-2 pt-4 border-t border-slate-100 flex justify-between items-center">
                                <QrCode size={20} className="text-slate-300 hover:text-slate-900 cursor-pointer"/>
                                <button onClick={() => { setSelectedAsset(asset); setShowHistoryModal(true); }} className="text-xs text-blue-600 font-bold flex items-center gap-1 hover:underline"><History size={12}/> View History</button>
                            </div>
                        </div>
                    );
                 })}
              </div>
           )}

           {activeTab === 'documents' && (
               <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-6">
                       <header className="flex justify-between items-center">
                           <div><h2 className="text-xl font-bold text-slate-800">Operational</h2><p className="text-xs text-slate-500">Manuals, Receipts, Guides</p></div>
                           <label className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer shadow-sm text-xs">
                               <Upload size={14}/> Upload <input type="file" className="hidden" />
                           </label>
                       </header>
                       <div className="grid gap-3">
                          {currentReceipts.filter(r => r.type !== 'legal').map((r, i) => (
                              <div key={i} className="bg-white p-3 rounded-xl border flex justify-between items-center shadow-sm">
                                  <div className="flex items-center gap-3">
                                      <div className="bg-blue-100 p-2 rounded text-blue-600"><FileText size={16}/></div>
                                      <div><p className="font-bold text-sm text-slate-800">{r.merchant}</p><p className="text-[10px] text-slate-500">${r.amount} • {r.date}</p></div>
                                  </div>
                                  <button className="text-blue-600 hover:underline text-xs font-medium">View</button>
                              </div>
                          ))}
                          {currentReceipts.length === 0 && <p className="text-center text-slate-400 text-xs py-8">No documents yet.</p>}
                       </div>
                   </div>

                   <div className="space-y-6">
                       <div className="bg-slate-900 rounded-xl p-6 text-white relative overflow-hidden">
                            <div className="flex justify-between items-center mb-6">
                                <div><h2 className="text-xl font-bold">Secure Vault</h2><p className="text-xs text-slate-400">Deeds, Titles, Insurance</p></div>
                                <div className="bg-white/10 p-2 rounded-full"><FileLock size={20}/></div>
                            </div>
                            
                            {vaultLocked ? (
                                <div className="flex flex-col items-center justify-center h-48 space-y-4">
                                    <Lock size={48} className="text-slate-500 mb-2"/>
                                    <button onClick={() => setShowPinPad(true)} className="bg-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">Unlock Vault</button>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="bg-white/10 p-3 rounded-lg flex justify-between items-center border border-white/10">
                                        <div className="flex items-center gap-3">
                                            <FileText className="text-yellow-400" size={16}/>
                                            <div><p className="font-bold text-sm">Property Deed</p><p className="text-[10px] text-slate-400">Added 2023</p></div>
                                        </div>
                                        <button className="text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30">View</button>
                                    </div>
                                    <button onClick={() => setVaultLocked(true)} className="w-full mt-4 py-2 border border-slate-700 rounded text-slate-400 text-xs hover:bg-slate-800">Lock Vault</button>
                                </div>
                            )}

                            {showPinPad && (
                                <div className="absolute inset-0 bg-slate-900/95 backdrop-blur flex flex-col items-center justify-center z-10">
                                    <h3 className="font-bold mb-4">Enter PIN (1234)</h3>
                                    <div className="flex gap-2 mb-4">
                                        {[1,2,3,4].map((_, i) => <div key={i} className={`w-3 h-3 rounded-full ${vaultPin.length > i ? 'bg-blue-500' : 'bg-slate-700'}`}></div>)}
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        {[1,2,3,4,5,6,7,8,9,0].map(n => <button key={n} onClick={() => {
                                            const newPin = vaultPin + n;
                                            setVaultPin(newPin);
                                            if (newPin.length === 4) { handleVaultAccess(newPin); setVaultPin(''); }
                                        }} className="w-12 h-12 rounded-full bg-slate-800 hover:bg-slate-700 font-bold">{n}</button>)}
                                        <button onClick={() => setShowPinPad(false)} className="w-12 h-12 rounded-full bg-red-900/50 text-red-400 hover:bg-red-900 font-bold flex items-center justify-center col-start-3"><X size={16}/></button>
                                    </div>
                                </div>
                            )}
                       </div>
                       
                       <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
                           <div className="relative z-10">
                               <h2 className="text-xl font-bold mb-1">Seller's Packet</h2>
                               <p className="text-emerald-100 text-xs mb-4">Increase resale value. Export all maintenance history & warranties into one professional PDF.</p>
                               <button onClick={handleGenerateSellerPacket} className="bg-white text-emerald-700 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-50 transition-colors">
                                   <FileCheck size={18}/> Generate Report
                               </button>
                           </div>
                           <FileText size={100} className="absolute -bottom-4 -right-4 text-emerald-500/30 rotate-12"/>
                       </div>
                   </div>
               </div>
           )}

           {activeTab === 'team' && isEnterprise && (
               <div className="p-8 bg-white rounded-xl">
                   <header className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">Team Management</h2><button className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2" onClick={() => setShowStaffModal(true)}><Plus size={16}/> Add Staff</button></header>
                   <div className="space-y-4">{staff.map(s => (<div key={s.id} className="flex justify-between items-center p-4 border rounded-lg"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">{s.name.charAt(0)}</div><div><p className="font-bold">{s.name}</p><p className="text-xs text-slate-500">{s.role}</p></div></div><div className="text-right"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold block mb-1">Active</span><span className="text-[10px] text-slate-400">{s.permissions.length} perms</span></div></div>))}</div>
               </div>
           )}
           {activeTab === 'financials' && (
               <div className="space-y-6">
                   <header className="flex justify-between items-center">
                       <div><h2 className="text-2xl font-bold text-slate-800">Financials & NOI</h2><p className="text-slate-500 text-sm">Profit & Loss Analysis</p></div>
                       <div className="flex gap-2">
                           <button onClick={() => setShowIncomeModal(true)} className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm hover:bg-slate-50"><Plus size={18}/> Add Income</button>
                           <button onClick={() => setShowReceiptModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm hover:bg-green-700"><Plus size={18}/> Add Receipt</button>
                       </div>
                   </header>
                   
                   <div className="grid grid-cols-3 gap-4">
                       <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                           <p className="text-xs font-bold text-slate-500 uppercase mb-1">Total Revenue</p>
                           <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">${calculateTotalIncome()} <TrendingUp size={16} className="text-green-500"/></h3>
                       </div>
                       <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                           <p className="text-xs font-bold text-slate-500 uppercase mb-1">Operating Expenses</p>
                           <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">${calculateTotalExpenses()} <TrendingDown size={16} className="text-red-500"/></h3>
                       </div>
                       <div className={`p-4 rounded-xl border shadow-sm ${calculateNOI() >= 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                           <p className={`text-xs font-bold uppercase mb-1 ${calculateNOI() >= 0 ? 'text-green-700' : 'text-red-700'}`}>Net Operating Income</p>
                           <h3 className={`text-2xl font-bold ${calculateNOI() >= 0 ? 'text-green-800' : 'text-red-800'}`}>${calculateNOI()}</h3>
                       </div>
                   </div>

                   <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                       <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-700 text-sm">Recent Transactions</div>
                       {incomeLog.concat(currentReceipts).sort((a,b) => new Date(b.date) - new Date(a.date)).map((t, i) => (
                           <div key={i} className="flex justify-between items-center p-4 border-b last:border-0 hover:bg-slate-50">
                               <div className="flex items-center gap-3">
                                   <div className={`p-2 rounded-full ${t.source ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                       {t.source ? <DollarSign size={16}/> : <Receipt size={16}/>}
                                   </div>
                                   <div>
                                       <p className="font-bold text-sm text-slate-800">{t.source || t.merchant}</p>
                                       <p className="text-[10px] text-slate-500">{t.date} • {t.category || 'Income'}</p>
                                   </div>
                               </div>
                               <span className={`font-bold text-sm ${t.source ? 'text-green-600' : 'text-slate-800'}`}>
                                   {t.source ? '+' : '-'}${t.amount}
                               </span>
                           </div>
                       ))}
                       {incomeLog.length === 0 && currentReceipts.length === 0 && <p className="text-center py-8 text-slate-400 text-sm">No transactions found.</p>}
                   </div>
               </div>
           )}
           {activeTab === 'tenants' && <div className="p-8 bg-white rounded-xl"><h2 className="text-2xl font-bold">Tenant Access</h2><p className="text-slate-500 mb-4">Manage access for {currentProperty?.name}</p><div className="bg-slate-100 p-4 rounded-lg flex justify-between items-center"><div><p className="font-bold">Current Invite Code</p><p className="font-mono text-xl">{currentProperty?.inviteCode}</p></div><button className="text-blue-600 font-bold hover:underline">Reset</button></div></div>}
        </div>
      </main>

      {/* --- TASK MODAL --- */}
      {selectedTask && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
               <button onClick={() => setSelectedTask(null)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full"><X size={24}/></button>
               <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
                   {selectedTask.riskLevel === 'High' && <AlertTriangle className="text-red-500"/>}
                   {selectedTask.title}
               </h2>
               {(viewMode === 'technician' || viewMode === 'contractor') && (<a href={getMapsLink(properties.find(p=>p.id===selectedTask.propertyId)?.address)} target="_blank" className="text-blue-600 text-sm font-bold flex items-center gap-1 mb-4 hover:underline"><MapPin size={14}/> {properties.find(p=>p.id===selectedTask.propertyId)?.address}</a>)}
               
               <div className="grid md:grid-cols-3 gap-6 mt-4">
                  <div className="md:col-span-2 space-y-6">
                      {/* MILESTONE TRACKER (Projects Only) */}
                      {selectedTask.type === 'project' && selectedTask.milestones && (
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Map size={16}/> Project Timeline</h3>
                              <div className="space-y-4">
                                  {selectedTask.milestones.map((m, i) => (
                                      <div key={m.id} className="flex items-center gap-3">
                                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${m.completed ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                                              {m.completed ? <CheckCircle size={16}/> : i+1}
                                          </div>
                                          <div className="flex-1">
                                              <p className={`text-sm font-bold ${m.completed ? 'text-slate-800' : 'text-slate-500'}`}>{m.title}</p>
                                          </div>
                                          {viewMode === 'owner' && !m.completed && (
                                              <button onClick={() => handleToggleMilestone(m.id)} className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded font-bold hover:bg-blue-200">Approve</button>
                                          )}
                                      </div>
                                  ))}
                              </div>
                          </div>
                      )}

                      {(selectedTask.diyInfo.safety?.length > 0 || selectedTask.diyInfo.tools?.length > 0) && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg"><h4 className="text-amber-800 font-bold text-xs uppercase mb-2 flex items-center gap-1"><ShieldAlert size={14}/> Safety First (PPE)</h4><ul className="text-xs text-amber-900 space-y-1">{selectedTask.diyInfo.safety?.map((s, i) => <li key={i}>▪ {s}</li>)}</ul></div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg"><h4 className="text-slate-600 font-bold text-xs uppercase mb-2 flex items-center gap-1"><Hammer size={14}/> Tools Needed</h4><ul className="text-xs text-slate-700 space-y-1">{selectedTask.diyInfo.tools?.map((t, i) => <li key={i}>▪ {t}</li>)}</ul></div>
                        </div>
                      )}
                      
                      {selectedTask.type !== 'project' && (
                          <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl">
                            <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-blue-900 flex items-center gap-2"><Wrench size={20}/> Instructions</h3><button onClick={handleGenerateGuide} disabled={isGeneratingGuide} className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full flex items-center gap-1 hover:bg-indigo-700 transition-colors">{isGeneratingGuide ? <Loader size={12} className="animate-spin"/> : <Sparkles size={12}/>} AI Guide</button></div>
                            <ul className="space-y-3 mb-4">{selectedTask.diyInfo.steps.map((s, i) => <li key={i} className="text-sm flex gap-3"><span className="bg-white border border-blue-200 text-blue-600 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">{i+1}</span> <span className="pt-0.5">{s}</span></li>)}</ul>
                            <div className="mt-4 pt-4 border-t border-blue-200 flex gap-2">
                                {selectedTask.diyInfo.youtubeQuery && <a href={getYoutubeSearchLink(selectedTask.diyInfo.youtubeQuery)} target="_blank" className="text-xs flex items-center gap-1 text-red-600 font-bold bg-white border border-red-100 px-3 py-1.5 rounded hover:bg-red-50"><Youtube size={14}/> Watch Tutorial</a>}
                                <a href={selectedTask.diyInfo.partsLink || `https://amazon.com/s?k=${encodeURIComponent(selectedTask.title)}`} target="_blank" className="text-xs flex items-center gap-1 text-green-700 font-bold bg-green-50 border border-green-200 px-3 py-1.5 rounded hover:bg-green-100"><ShoppingCart size={14}/> Buy Parts</a>
                            </div>
                          </div>
                      )}

                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col h-64">
                         <div className="flex-1 overflow-y-auto mb-2 space-y-2 pr-2">
                            {selectedTask.comments?.map((c, i) => {
                                if (c.type === 'change_order') {
                                    return (
                                        <div key={i} className="flex justify-center my-4">
                                            <div className="bg-white border-2 border-orange-200 p-3 rounded-xl max-w-sm w-full shadow-sm">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-xs font-bold text-orange-600 uppercase">Change Order Request</span>
                                                    <span className="text-sm font-bold">${c.amount}</span>
                                                </div>
                                                <p className="text-sm text-slate-700 mb-3">{c.text}</p>
                                                {c.status === 'pending' && viewMode === 'owner' ? (
                                                    <div className="flex gap-2">
                                                        <button onClick={() => handleApproveChangeOrder(c.id)} className="flex-1 py-1 bg-green-600 text-white text-xs rounded font-bold hover:bg-green-700">Approve</button>
                                                        <button className="flex-1 py-1 bg-red-100 text-red-700 text-xs rounded font-bold hover:bg-red-200">Decline</button>
                                                    </div>
                                                ) : (
                                                    <div className="bg-slate-100 text-center py-1 rounded text-xs font-bold text-slate-500 uppercase">{c.status}</div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                }
                                return (c.isSystem ? <div key={i} className="text-center text-[10px] text-slate-400 my-2">-- {c.text} --</div> : <div key={i} className={`flex flex-col ${c.role === viewMode ? 'items-end' : 'items-start'}`}><div className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${c.role === viewMode ? 'bg-blue-600 text-white' : 'bg-white border text-slate-700'}`}>{c.text}</div><span className="text-[10px] text-slate-400">{c.user}</span></div>);
                            })}
                         </div>
                         <form onSubmit={handleSendMessage} className="flex gap-2"><input className="flex-1 border p-2 rounded-lg text-sm" placeholder="Type message..." value={newMessage} onChange={e=>setNewMessage(e.target.value)} /><button className="bg-slate-900 text-white p-2 rounded-lg"><Send size={16}/></button></form>
                      </div>
                      
                      {selectedTask.status !== 'completed' && (viewMode === 'technician' || viewMode === 'contractor' || viewMode === 'owner' || viewMode === 'tenant') && (
                          <div className="border-t pt-4">
                              <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                  <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2"><Camera size={16}/> Proof of Work</h4>
                                  <div className="flex gap-3">
                                      <label className="w-16 h-16 bg-white border-2 border-dashed border-green-300 rounded flex items-center justify-center cursor-pointer">{completionImage ? <img src={completionImage} className="w-full h-full object-cover rounded"/> : <Plus size={16} className="text-green-400"/>}<input type="file" className="hidden" onChange={handleTaskImageUpload}/></label>
                                      <button onClick={handleCompleteTask} className="flex-1 bg-green-600 text-white rounded-lg font-bold shadow hover:bg-green-700">Mark as Completed</button>
                                  </div>
                              </div>
                          </div>
                      )}
                  </div>
                  <div className="space-y-4">
                     {viewMode === 'contractor' && selectedTask.status === 'assigned' && (
                         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl">
                             <h3 className="font-bold text-orange-900 mb-2">Contractor Tools</h3>
                             <button onClick={handleRequestChangeOrder} className="w-full py-2 bg-white border border-orange-300 text-orange-800 rounded-lg text-sm font-bold hover:bg-orange-100 mb-2">Request Change Order</button>
                             <button onClick={handleGenerateInvoice} className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-bold hover:bg-slate-800">Generate Invoice</button>
                         </div>
                     )}

                     {viewMode === 'owner' && selectedTask.status !== 'completed' && (
                        <>
                            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
                                <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-2"><User size={16}/> Tenant Delegation</h3>
                                <button onClick={handleDelegateToTenant} className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"><Send size={14}/> Send to Tenant</button>
                            </div>
                            <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl">
                                <h3 className="font-bold text-orange-800 flex items-center gap-2 mb-2"><Gavel size={16}/> Marketplace</h3>
                                <p className="text-xs text-orange-700 mb-3">Est. Pro Cost: {selectedTask.proInfo.avgCost}</p>
                                {selectedTask.status === 'bidding_open' ? (
                                    <div className="space-y-2">
                                        <div className="text-center p-2 bg-orange-100 text-orange-800 rounded text-xs font-bold">Bidding Open (3 Contractors Notified)</div>
                                        {/* BID COMPARISON LIST */}
                                        {selectedTask.bids && selectedTask.bids.length > 0 && (
                                            <div className="bg-white p-2 rounded border border-orange-200">
                                                <p className="text-xs font-bold mb-1 text-slate-700">Incoming Bids:</p>
                                                {selectedTask.bids.map(bid => (
                                                    <div key={bid.id} className="flex flex-col border-b last:border-0 border-slate-100 py-2">
                                                        <div className="flex justify-between items-center">
                                                            <span className="font-bold text-sm text-slate-800">${bid.amount} <span className="font-normal text-xs text-slate-500">by {bid.contractor}</span></span>
                                                            <button onClick={() => handleAcceptBid(bid)} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold hover:bg-green-200">Accept</button>
                                                        </div>
                                                        <div className="flex gap-2 text-[10px] text-slate-500 mt-1">
                                                            <span>Labor: ${bid.labor}</span>
                                                            <span>Parts: ${bid.materials}</span>
                                                        </div>
                                                        <p className="text-[10px] italic text-slate-600 mt-1">"{bid.note}"</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <button onClick={handleOpenForBids} className="w-full py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600">Open for Bids</button>
                                )}
                            </div>
                        </>
                     )}
                     
                     {/* Contractor Profile Link */}
                     {selectedTask.assignedTo.startsWith('contractor') && (
                         <div className="bg-white border p-4 rounded-xl cursor-pointer hover:border-blue-400" onClick={() => { setSelectedContractor(contractors.find(c => `contractor-${c.id}` === selectedTask.assignedTo)); setShowProfileModal(true); }}>
                             <div className="flex items-center gap-3">
                                 <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">C</div>
                                 <div><p className="font-bold text-sm">Contractor Profile</p><p className="text-xs text-blue-500 hover:underline">View Details</p></div>
                             </div>
                         </div>
                     )}
                  </div>
               </div>
            </div>
        </div>
      )}

      {/* --- Other Modals --- */}
      {showHistoryModal && selectedAsset && (<div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[60]"><div className="bg-white rounded-xl w-full max-w-lg p-6 relative"><button onClick={() => setShowHistoryModal(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full"><X size={20}/></button><h2 className="text-xl font-bold mb-4 flex items-center gap-2"><History/> History: {selectedAsset.name}</h2><div className="space-y-4">{tasks.filter(t => t.assetId === selectedAsset.id && t.status === 'completed').length === 0 ? <p className="text-center text-slate-400 py-8">No completed tasks yet.</p> : tasks.filter(t => t.assetId === selectedAsset.id && t.status === 'completed').map(t => (<div key={t.id} className="border-l-2 border-green-500 pl-4 py-1"><p className="font-bold text-sm">{t.title}</p><p className="text-xs text-slate-500">Completed on {t.dueDate}</p></div>))}</div></div></div>)}
      {showAddModal && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"><div className="bg-white p-6 rounded-xl w-full max-w-md"><h2 className="text-xl font-bold mb-4">Add Asset</h2><form onSubmit={handleAddAsset} className="space-y-4"><input placeholder="Asset Name" className="w-full border p-2 rounded" value={newAsset.name} onChange={e=>setNewAsset({...newAsset,name:e.target.value})}/><input placeholder="Model Number" className="w-full border p-2 rounded" value={newAsset.model} onChange={e=>setNewAsset({...newAsset,model:e.target.value})}/><div className="grid grid-cols-2 gap-4"><input placeholder="Brand" className="w-full border p-2 rounded" value={newAsset.brand} onChange={e=>setNewAsset({...newAsset,brand:e.target.value})}/><input type="date" placeholder="Install Date" className="w-full border p-2 rounded" value={newAsset.installDate} onChange={e=>setNewAsset({...newAsset,installDate:e.target.value})}/></div><div><label className="text-xs font-bold text-slate-500">Warranty Expiration</label><input type="date" className="w-full border p-2 rounded" value={newAsset.warrantyDate} onChange={e=>setNewAsset({...newAsset,warrantyDate:e.target.value})}/></div><div className="flex gap-2"><button type="button" onClick={()=>setShowAddModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Add</button></div></form></div></div>)}
      
      {/* RESTORED & EXPANDED: Edit Asset Modal */}
      {showEditAssetModal && editingAsset && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Edit3 size={20}/> Edit Asset</h2>
                  <form onSubmit={handleUpdateAsset} className="space-y-4">
                      <div><label className="text-xs font-bold text-slate-500">Asset Name</label><input className="w-full border p-2 rounded" value={editingAsset.name} onChange={e=>setEditingAsset({...editingAsset,name:e.target.value})}/></div>
                      <div className="grid grid-cols-2 gap-4">
                          <div><label className="text-xs font-bold text-slate-500">Brand</label><input className="w-full border p-2 rounded" value={editingAsset.brand} onChange={e=>setEditingAsset({...editingAsset,brand:e.target.value})}/></div>
                          <div><label className="text-xs font-bold text-slate-500">Model</label><input className="w-full border p-2 rounded" value={editingAsset.model || ''} onChange={e=>setEditingAsset({...editingAsset,model:e.target.value})}/></div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                          <div><label className="text-xs font-bold text-slate-500">Install Date</label><input type="date" className="w-full border p-2 rounded" value={editingAsset.installDate} onChange={e=>setEditingAsset({...editingAsset,installDate:e.target.value})}/></div>
                          <div><label className="text-xs font-bold text-slate-500">Warranty Date</label><input type="date" className="w-full border p-2 rounded" value={editingAsset.warrantyDate || ''} onChange={e=>setEditingAsset({...editingAsset,warrantyDate:e.target.value})}/></div>
                      </div>
                      <div>
                          <label className="text-xs font-bold text-slate-500">Notes</label>
                          <textarea className="w-full border p-2 rounded h-20 text-sm" placeholder="e.g. Filter size, maintenance notes..." value={editingAsset.notes || ''} onChange={e=>setEditingAsset({...editingAsset,notes:e.target.value})}/>
                      </div>
                      
                      <div className="pt-4 border-t border-slate-100">
                          <button type="button" onClick={handleRetireAsset} className="w-full py-2 bg-red-50 text-red-600 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-red-100 mb-4"><Trash2 size={16}/> Mark as Replaced / Retired</button>
                          <div className="flex gap-2">
                              <button type="button" onClick={()=>setShowEditAssetModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Cancel</button>
                              <button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">Save Changes</button>
                          </div>
                      </div>
                  </form>
              </div>
          </div>
      )}

      {/* WISHLIST DETAIL MODAL */}
      {showWishDetailModal && selectedWish && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-lg">
                  <div className="flex justify-between items-start mb-4">
                      <h2 className="text-xl font-bold">{selectedWish.title}</h2>
                      <button onClick={() => setShowWishDetailModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                  </div>
                  <div className="space-y-4">
                      <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-700">{selectedWish.description}</div>
                      
                      {selectedWish.diyGuide && (
                          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                              <h4 className="font-bold text-blue-900 text-sm mb-2 flex items-center gap-2"><Wrench size={14}/> DIY Plan</h4>
                              <ul className="text-xs text-blue-800 space-y-1">{selectedWish.diyGuide.steps.map((step, i) => <li key={i}>{i+1}. {step}</li>)}</ul>
                          </div>
                      )}

                      {selectedWish.recommendations && selectedWish.recommendations.length > 0 && (
                          <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                              <h4 className="font-bold text-indigo-900 text-sm mb-2 flex items-center gap-2"><Sparkles size={14}/> AI Recommendations</h4>
                              <ul className="text-xs text-indigo-800 space-y-1">
                                  {selectedWish.recommendations.map((rec, i) => <li key={i}>• {rec}</li>)}
                              </ul>
                          </div>
                      )}

                      <div className="flex gap-2 pt-2 border-t">
                          <button onClick={handleWishDIY} className="flex-1 py-2 bg-blue-100 text-blue-700 rounded font-bold text-sm hover:bg-blue-200">Generate DIY Plan</button>
                          <button onClick={handleWishAI} className="flex-1 py-2 bg-indigo-100 text-indigo-700 rounded font-bold text-sm hover:bg-indigo-200">Get Recommendations</button>
                          <button onClick={() => { handleWishToBid(selectedWish); setShowWishDetailModal(false); }} className="flex-1 py-2 bg-orange-500 text-white rounded font-bold text-sm hover:bg-orange-600">Request Bids</button>
                      </div>
                  </div>
              </div>
          </div>
      )}
      {showWishModal && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"><div className="bg-white p-6 rounded-xl w-full max-w-md"><h2 className="text-xl font-bold mb-4">New Project Idea</h2><form onSubmit={handleAddWish} className="space-y-4"><input placeholder="Project Title" className="w-full border p-2 rounded" value={newWish.title} onChange={e=>setNewWish({...newWish,title:e.target.value})}/><textarea placeholder="Description" className="w-full border p-2 rounded h-24" value={newWish.description} onChange={e=>setNewWish({...newWish,description:e.target.value})}/><div className="mb-2"><label className="block text-xs font-bold text-slate-500 mb-1">Timeframe</label><select className="w-full border p-2 rounded bg-white" value={newWish.priority} onChange={e=>setNewWish({...newWish, priority: e.target.value})}><option>Days</option><option>Weeks</option><option>Months</option><option>Years</option></select></div><div className="flex gap-2"><button type="button" onClick={()=>setShowWishModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-indigo-600 text-white rounded flex items-center justify-center gap-2"><Sparkles size={16}/> Get AI Estimate</button></div></form></div></div>)}
      {showReviewModal && (<div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[70]"><div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 text-center"><h2 className="text-2xl font-bold text-slate-800 mb-2">Job Complete! 🎉</h2><p className="text-slate-500 mb-6">Rate your experience.</p><div className="flex justify-center gap-2 mb-6">{[1, 2, 3, 4, 5].map((star) => (<button key={star} onClick={() => setReviewData({...reviewData, rating: star})} className={`transition-transform hover:scale-110 ${reviewData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`}><Star size={36} fill={reviewData.rating >= star ? "currentColor" : "none"} /></button>))}</div><textarea placeholder="Write a brief review..." className="w-full border border-slate-200 rounded-lg p-3 mb-4 text-sm h-24 resize-none" value={reviewData.comment} onChange={(e) => setReviewData({...reviewData, comment: e.target.value})} /><div className="flex gap-3"><button onClick={() => setShowReviewModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Skip</button><button onClick={handleSubmitReview} disabled={reviewData.rating === 0} className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50">Submit Review</button></div></div></div>)}
      {showPaywall && (<div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[60]"><div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative grid md:grid-cols-2"><button onClick={() => setShowPaywall(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full text-slate-400 z-10"><X size={24}/></button><div className="p-8 border-r border-slate-100"><div className="flex items-center gap-3 mb-6"><div className="bg-blue-100 p-2 rounded-lg"><Star size={24} className="text-blue-600" /></div><div><h3 className="font-bold text-xl text-slate-900">Pro Landlord</h3><p className="text-slate-500 text-sm">$9.99 / month</p></div></div><button onClick={() => { setIsPremium(true); setShowPaywall(false); }} className="w-full py-3 border-2 border-slate-900 text-slate-900 font-bold rounded-lg hover:bg-slate-50">Select Pro</button></div><div className="p-8 bg-slate-50"><div className="flex items-center gap-3 mb-6"><div className="bg-purple-100 p-2 rounded-lg"><Briefcase size={24} className="text-purple-600" /></div><div><h3 className="font-bold text-xl text-slate-900">Property Firm</h3><p className="text-slate-500 text-sm">$49.99 / month</p></div></div><button onClick={() => { setIsEnterprise(true); setIsPremium(true); setShowPaywall(false); }} className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg">Select Enterprise</button></div></div></div>)}
      {showPropertyModal && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"><h2 className="text-xl font-bold mb-4">Add New Property</h2><form onSubmit={handleAddProperty} className="space-y-4"><input placeholder="Property Name" className="w-full border p-2 rounded" value={newProperty.name} onChange={e => setNewProperty({...newProperty, name: e.target.value})} required /><input placeholder="Address" className="w-full border p-2 rounded" value={newProperty.address} onChange={e => setNewProperty({...newProperty, address: e.target.value})} required /><div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowPropertyModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Add</button></div></form></div></div>)}
      {showIssueModal && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"><h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2"><AlertTriangle className="text-red-500"/> Report an Issue</h2><form onSubmit={handleReportIssue} className="space-y-4"><input placeholder="What's wrong?" className="w-full border p-2 rounded" value={newIssue.title} onChange={e=>setNewIssue({...newIssue,title:e.target.value})} required /><textarea placeholder="Details..." className="w-full border p-2 rounded h-24" value={newIssue.description} onChange={e=>setNewIssue({...newIssue,description:e.target.value})} required /><div className="bg-slate-50 p-4 text-center border-dashed border-2 rounded"><Camera className="mx-auto text-slate-400 mb-2"/><p className="text-xs text-slate-500">Upload Photo</p></div><div className="flex gap-2"><button type="button" onClick={()=>setShowIssueModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-red-600 text-white rounded">Report Issue</button></div></form></div></div>)}
      {showReceiptModal && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"><h2 className="text-xl font-bold mb-4">Add Receipt</h2><div className="mb-4 bg-green-50 p-4 border border-green-100 rounded text-center cursor-pointer" onClick={()=>document.getElementById('receiptUpload').click()}><Camera className="mx-auto text-green-500 mb-2"/><p className="text-xs text-green-700">Scan Receipt with AI</p><input id="receiptUpload" type="file" className="hidden" onChange={handleReceiptImageUpload}/></div><form onSubmit={handleAddReceipt} className="space-y-4"><input placeholder="Merchant" className="w-full border p-2 rounded" value={newReceipt.merchant} onChange={e=>setNewReceipt({...newReceipt,merchant:e.target.value})}/><input type="number" placeholder="Amount" className="w-full border p-2 rounded" value={newReceipt.amount} onChange={e=>setNewReceipt({...newReceipt,amount:e.target.value})}/><div className="flex gap-2"><button type="button" onClick={()=>setShowReceiptModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-green-600 text-white rounded">Save</button></div></form></div></div>)}
      
      {/* INCOME MODAL */}
      {showIncomeModal && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"><h2 className="text-xl font-bold mb-4 flex items-center gap-2"><TrendingUp className="text-green-600"/> Add Income</h2><form onSubmit={handleAddIncome} className="space-y-4"><input placeholder="Source (e.g. Rent, AirBnB)" className="w-full border p-2 rounded" value={newIncome.source} onChange={e=>setNewIncome({...newIncome,source:e.target.value})}/><input type="number" placeholder="Amount" className="w-full border p-2 rounded" value={newIncome.amount} onChange={e=>setNewIncome({...newIncome,amount:e.target.value})}/><input type="date" className="w-full border p-2 rounded" value={newIncome.date} onChange={e=>setNewIncome({...newIncome,date:e.target.value})}/><div className="flex gap-2"><button type="button" onClick={()=>setShowIncomeModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-green-600 text-white rounded">Save Income</button></div></form></div></div>)}

      {/* SELLER PACKET MODAL */}
      {showSellerPacketModal && (
          <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4 z-[80]">
              <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
                  <button onClick={() => setShowSellerPacketModal(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full"><X size={24}/></button>
                  <div className="p-8 border-b bg-slate-50 text-center">
                      <div className="inline-block bg-blue-600 text-white p-3 rounded-full mb-4"><Home size={32}/></div>
                      <h2 className="text-3xl font-bold text-slate-800">Home History Report</h2>
                      <p className="text-slate-500">Prepared for: {currentProperty.address}</p>
                  </div>
                  <div className="p-8 space-y-8">
                      <div className="grid grid-cols-2 gap-4">
                          <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                              <p className="text-xs uppercase font-bold text-blue-600 mb-1">Total Investment</p>
                              <p className="text-2xl font-bold text-slate-800">${calculateTotalExpenses()}</p>
                          </div>
                          <div className="bg-green-50 p-4 rounded-xl text-center border border-green-100">
                              <p className="text-xs uppercase font-bold text-green-600 mb-1">Health Score</p>
                              <p className="text-2xl font-bold text-slate-800">{calculateHomeHealth()}/100</p>
                          </div>
                      </div>
                      
                      <div>
                          <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><Wrench size={18}/> Maintenance Highlights</h3>
                          <div className="space-y-2">
                              {tasks.filter(t => t.status === 'completed').slice(0, 3).map(t => (
                                  <div key={t.id} className="flex justify-between text-sm border-b pb-2">
                                      <span>{t.title}</span>
                                      <span className="text-slate-500">{t.dueDate}</span>
                                  </div>
                              ))}
                              {tasks.filter(t => t.status === 'completed').length === 0 && <p className="text-sm text-slate-400 italic">No completed maintenance records.</p>}
                          </div>
                      </div>

                      <div>
                          <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><ShieldCheck size={18}/> Active Warranties</h3>
                          <div className="grid grid-cols-2 gap-2">
                              {assets.filter(a => a.warrantyDate).map(a => (
                                  <div key={a.id} className="bg-slate-50 p-2 rounded border text-xs">
                                      <span className="font-bold block">{a.name}</span>
                                      <span className="text-slate-500">Exp: {a.warrantyDate}</span>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
                  <div className="p-4 border-t bg-slate-50 flex justify-end">
                      <button onClick={handleDownloadReport} className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold shadow-lg flex items-center gap-2 hover:bg-slate-800">
                          <Download size={18}/> Download PDF
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* CONTRACTOR INVOICE MODAL */}
      {showInvoiceModal && selectedTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[80]">
              <div className="bg-white p-0 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
                  <div className="bg-slate-900 text-white p-6 flex justify-between items-start">
                      <div>
                          <h2 className="text-xl font-bold">INVOICE</h2>
                          <p className="text-slate-400 text-sm">#{selectedTask.id}-INV</p>
                      </div>
                      <div className="text-right">
                          <p className="font-bold">Speedy HVAC Inc.</p>
                          <p className="text-xs text-slate-400">123 Contractor Lane</p>
                      </div>
                  </div>
                  <div className="p-6 space-y-6">
                      <div className="flex justify-between text-sm">
                          <div><p className="font-bold text-slate-500 uppercase text-xs">Bill To</p><p className="font-bold">{userProfile.firstName} {userProfile.lastName}</p><p>{currentProperty.address}</p></div>
                          <div className="text-right"><p className="font-bold text-slate-500 uppercase text-xs">Date</p><p>{new Date().toLocaleDateString()}</p></div>
                      </div>
                      
                      <table className="w-full text-sm">
                          <thead className="bg-slate-50 text-slate-500"><tr><th className="text-left p-2">Description</th><th className="text-right p-2">Amount</th></tr></thead>
                          <tbody>
                              <tr className="border-b"><td className="p-2">Labor Services</td><td className="text-right p-2">$150.00</td></tr>
                              <tr className="border-b"><td className="p-2">Materials / Parts</td><td className="text-right p-2">$50.00</td></tr>
                              {/* Mock Change Order Line Item */}
                              {selectedTask.comments?.some(c => c.type === 'change_order' && c.status === 'approved') && (
                                  <tr className="border-b"><td className="p-2">Change Order: Pipe Fitting</td><td className="text-right p-2">$200.00</td></tr>
                              )}
                          </tbody>
                      </table>
                      
                      <div className="flex justify-between items-center pt-4 border-t-2 border-slate-900">
                          <span className="font-bold text-lg">Total Due</span>
                          <span className="font-bold text-2xl">$400.00</span>
                      </div>
                  </div>
                  <div className="p-4 bg-slate-50 border-t flex gap-2">
                      <button onClick={() => setShowInvoiceModal(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-lg">Cancel</button>
                      <button onClick={handleSendInvoice} className="flex-1 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"><Send size={18}/> Send Invoice</button>
                  </div>
              </div>
          </div>
      )}

      {/* BID MODAL (Contractor Side) */}
      {showBidModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl">
                  <h2 className="text-xl font-bold mb-4">Submit Bid</h2>
                  <form onSubmit={handleSubmitBid} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                          <div><label className="block text-xs font-bold text-slate-500 mb-1">Labor ($)</label><input type="number" className="w-full border p-3 rounded-lg" value={bidData.labor} onChange={e => setBidData({...bidData, labor: e.target.value})} required /></div>
                          <div><label className="block text-xs font-bold text-slate-500 mb-1">Materials ($)</label><input type="number" className="w-full border p-3 rounded-lg" value={bidData.materials} onChange={e => setBidData({...bidData, materials: e.target.value})} required /></div>
                      </div>
                      <div><label className="block text-xs font-bold text-slate-500 mb-1">Notes</label><textarea className="w-full border p-3 rounded-lg h-24" value={bidData.note} onChange={e => setBidData({...bidData, note: e.target.value})} placeholder="Includes parts and labor..." required /></div>
                      <div className="flex gap-2"><button type="button" onClick={() => setShowBidModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-green-600 text-white rounded font-bold">Send Bid</button></div>
                  </form>
              </div>
          </div>
      )}
      {/* CONTRACTOR PROFILE EDIT MODAL */}
      {showContractorEdit && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-sm">
                  <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
                  <form onSubmit={handleUpdateContractorProfile} className="space-y-4">
                      <div><label className="text-xs font-bold text-slate-500">Company Name</label><input className="w-full border p-2 rounded" value={myContractorProfile.name} onChange={e=>setMyContractorProfile({...myContractorProfile, name:e.target.value})}/></div>
                      <div><label className="text-xs font-bold text-slate-500">Specialty</label><input className="w-full border p-2 rounded" value={myContractorProfile.specialty} onChange={e=>setMyContractorProfile({...myContractorProfile, specialty:e.target.value})}/></div>
                      <div className="flex gap-2"><button type="button" onClick={()=>setShowContractorEdit(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Save</button></div>
                  </form>
              </div>
          </div>
      )}
      {/* PROFILE MODAL (Homeowner/Tenant) */}
      {showUserProfileModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><UserCircle/> My Profile</h2>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div><label className="text-xs font-bold text-slate-500">Bio / Notes for Contractors</label><textarea className="w-full border p-2 rounded h-20" placeholder="e.g. Please text before arriving. Dog in yard." value={userProfile.bio} onChange={e=>setUserProfile({...userProfile, bio:e.target.value})}/></div>
                      <div className="grid grid-cols-2 gap-4">
                          <div><label className="text-xs font-bold text-slate-500">Phone</label><input className="w-full border p-2 rounded" value={userProfile.phone} onChange={e=>setUserProfile({...userProfile, phone:e.target.value})}/></div>
                          <div><label className="text-xs font-bold text-slate-500">Gate Code</label><input className="w-full border p-2 rounded" placeholder="1234" value={userProfile.gateCode || ''} onChange={e=>setUserProfile({...userProfile, gateCode:e.target.value})}/></div>
                      </div>
                      <div className="flex gap-2"><button type="button" onClick={()=>setShowUserProfileModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Save Profile</button></div>
                  </form>
              </div>
          </div>
      )}
      {/* CONTRACTOR PROFILE MODAL */}
      {showProfileModal && selectedContractor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md text-center">
                  <div className="w-20 h-20 bg-slate-200 rounded-full mx-auto flex items-center justify-center font-bold text-2xl text-slate-600 mb-4">{selectedContractor.name.charAt(0)}</div>
                  <h2 className="text-xl font-bold">{selectedContractor.name}</h2>
                  <p className="text-slate-500 mb-4">{selectedContractor.specialty} Specialist</p>
                  <div className="flex justify-center gap-4 mb-6">
                      <div className="text-center"><p className="font-bold text-lg">{selectedContractor.rating}</p><p className="text-xs text-slate-400">Rating</p></div>
                      <div className="text-center"><p className="font-bold text-lg">{selectedContractor.jobs}</p><p className="text-xs text-slate-400">Jobs</p></div>
                  </div>
                  <div className="space-y-2 mb-6">
                      {(selectedContractor.badges || []).map(b => (
                          <div key={b} className="bg-green-50 text-green-700 text-xs font-bold py-1 px-3 rounded-full flex items-center justify-center gap-1"><BadgeCheck size={12}/> {b}</div>
                      ))}
                  </div>
                  {/* PORTFOLIO GRID */}
                  {selectedContractor.portfolio && (
                      <div className="mb-6 text-left">
                          <h4 className="font-bold text-slate-700 mb-2">Recent Work</h4>
                          <div className="grid grid-cols-2 gap-2">
                              {selectedContractor.portfolio.map((img, i) => (
                                  <img key={i} src={img} alt="Portfolio" className="w-full h-24 object-cover rounded-lg bg-slate-100"/>
                              ))}
                          </div>
                      </div>
                  )}
                  <button onClick={() => setShowProfileModal(false)} className="w-full py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200">Close</button>
              </div>
          </div>
      )}
      {/* NEW: STAFF MODAL */}
      {showStaffModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Add Staff Member</h2>
                  <form onSubmit={handleAddStaff} className="space-y-4">
                      <div><label className="block text-xs font-bold text-slate-500 mb-1">Name</label><input required className="w-full border p-2 rounded" value={newStaff.name} onChange={e=>setNewStaff({...newStaff, name:e.target.value})} /></div>
                      <div><label className="block text-xs font-bold text-slate-500 mb-1">Email</label><input required className="w-full border p-2 rounded" value={newStaff.email} onChange={e=>setNewStaff({...newStaff, email:e.target.value})} /></div>
                      <div>
                          <label className="block text-xs font-bold text-slate-500 mb-1">Role</label>
                          <select className="w-full border p-2 rounded bg-white" value={newStaff.role} onChange={e => handleRoleSelect(e.target.value)}>
                              <option>Technician</option>
                              <option>Manager</option>
                          </select>
                      </div>
                      <div className="p-3 bg-slate-50 rounded border border-slate-200">
                          <label className="block text-xs font-bold text-slate-500 mb-2">Permissions</label>
                          <div className="grid grid-cols-2 gap-2">
                              {PERMISSIONS_LIST.map(perm => (
                                  <label key={perm.id} className="flex items-center gap-2 text-xs">
                                      <input type="checkbox" checked={newStaff.permissions.includes(perm.id)} onChange={() => togglePermission(perm.id)} />
                                      {perm.label}
                                  </label>
                              ))}
                          </div>
                      </div>
                      <div className="flex gap-2"><button type="button" onClick={()=>setShowStaffModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-purple-600 text-white rounded">Invite Team</button></div>
                  </form>
              </div>
          </div>
      )}
      {/* NEW: ADD TASK MODAL */}
      {showAddTaskModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-md">
                  <h2 className="text-xl font-bold mb-4">Add Custom Task</h2>
                  <form onSubmit={handleAddTask} className="space-y-4">
                      <div><label className="block text-xs font-bold text-slate-500 mb-1">Task Title</label><input required className="w-full border p-2 rounded" value={newTask.title} onChange={e=>setNewTask({...newTask, title:e.target.value})} placeholder="e.g. Inspect Fence"/></div>
                      <div className="grid grid-cols-2 gap-4">
                          <div>
                              <label className="block text-xs font-bold text-slate-500 mb-1">Related Asset</label>
                              <select className="w-full border p-2 rounded bg-white" value={newTask.assetId} onChange={e=>setNewTask({...newTask, assetId:e.target.value})}>
                                  <option value="general">General Property</option>
                                  {assets.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
                              </select>
                          </div>
                          <div><label className="block text-xs font-bold text-slate-500 mb-1">Due Date</label><input required type="date" className="w-full border p-2 rounded" value={newTask.dueDate} onChange={e=>setNewTask({...newTask, dueDate:e.target.value})} /></div>
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-slate-500 mb-1">Difficulty</label>
                          <select className="w-full border p-2 rounded bg-white" value={newTask.difficulty} onChange={e=>setNewTask({...newTask, difficulty:e.target.value})}>
                              <option>Easy</option>
                              <option>Medium</option>
                              <option>Hard</option>
                          </select>
                      </div>
                      <div className="flex gap-2"><button type="button" onClick={()=>setShowAddTaskModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Create Task</button></div>
                  </form>
              </div>
          </div>
      )}
      {showEditTaskModal && selectedTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-70">
              <div className="bg-white p-6 rounded-xl w-full max-w-sm">
                  <h2 className="text-xl font-bold mb-4">Edit Task</h2>
                  <form onSubmit={handleUpdateTask} className="space-y-4"><div><label className="text-xs font-bold text-slate-500">Due Date</label><input type="date" className="w-full border p-2 rounded" value={selectedTask.dueDate} onChange={e=>setSelectedTask({...selectedTask, dueDate:e.target.value})} /></div><div><label className="text-xs font-bold text-slate-500">Frequency</label><select className="w-full border p-2 rounded bg-white" value={selectedTask.frequency || 'One-time'} onChange={e=>setSelectedTask({...selectedTask, frequency:e.target.value})}><option>One-time</option><option>Monthly</option><option>Quarterly</option><option>Yearly</option></select></div><div className="flex gap-2"><button type="button" onClick={()=>setShowEditTaskModal(false)} className="flex-1 py-2 text-slate-500">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Save</button></div></form>
              </div>
          </div>
      )}
      {/* NEW: REPLACEMENT MODAL */}
      {showReplacementModal && replacementOptions && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-xl w-full max-w-4xl h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                      <div><h2 className="text-2xl font-bold text-slate-800">Replacement Recommendations</h2><p className="text-slate-500">Based on age and efficiency for your {selectedAsset?.name}</p></div>
                      <button onClick={() => setShowReplacementModal(false)} className="text-slate-400 hover:text-slate-600"><X size={24}/></button>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                      {['economy', 'standard', 'luxury'].map((tier) => {
                          const option = replacementOptions[tier];
                          if (!option) return null;
                          return (
                              <div key={tier} className={`border rounded-xl p-5 flex flex-col ${tier === 'standard' ? 'border-indigo-400 bg-indigo-50 ring-2 ring-indigo-200' : 'border-slate-200'}`}>
                                  <div className="flex justify-between items-start mb-4">
                                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${tier === 'economy' ? 'bg-slate-200 text-slate-700' : tier === 'standard' ? 'bg-indigo-600 text-white' : 'bg-yellow-100 text-yellow-800'}`}>{tier} Tier</span>
                                      {option.bestValue && <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1"><Leaf size={10}/> Best Value</span>}
                                  </div>
                                  <h3 className="font-bold text-lg text-slate-800 mb-2">{option.name}</h3>
                                  <p className="text-sm text-slate-500 mb-4 h-12">{option.reason}</p>
                                  <div className="mt-auto space-y-3">
                                      <div className="flex justify-between items-center text-sm border-t border-slate-200 pt-3"><span>Price</span><span className="font-bold">{option.price}</span></div>
                                      <div className="flex justify-between items-center text-sm"><span>Efficiency</span><span className="flex items-center gap-1 text-green-600 font-bold"><Zap size={12}/> {option.efficiency}</span></div>
                                      <div className="flex justify-between items-center text-sm"><span>Rating</span><span className="flex items-center gap-1 text-yellow-500 font-bold"><Star size={12} fill="currentColor"/> {option.rating}</span></div>
                                      <a href={option.link || `https://www.google.com/search?q=${encodeURIComponent(option.name)}`} target="_blank" rel="noopener noreferrer" className={`block text-center w-full py-2 rounded-lg font-bold mt-2 ${tier === 'standard' ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>View Product <ExternalLink size={14} className="inline ml-1"/></a>
                                  </div>
                              </div>
                          );
                      })}
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

// --- MOCK DATA FOR EXISTING USER FLOW ---
const MOCK_INITIAL_DATA = {
    properties: [
        { id: 1, name: 'Main Residence', address: '123 Maple Avenue, Springfield', type: 'residential', inviteCode: 'RENT-101' },
        { id: 2, name: 'Downtown Rental', address: '450 8th St, Apt 4B', type: 'rental', inviteCode: 'RENT-202', leaseExpiry: '2024-12-01', rentAmount: 1800 }
    ],
    assets: [
        { id: 1, propertyId: 1, name: 'Furnace', brand: 'Carrier', model: 'Infinity 96', installDate: '2015-10-10', type: 'hvac', warrantyDate: '2025-10-10', status: 'active', notes: 'Serviced annually by Speedy HVAC.' },
        { id: 2, propertyId: 1, name: 'Dishwasher', brand: 'Bosch', model: '800 Series', installDate: '2022-03-15', type: 'dishwasher', warrantyDate: '2027-03-15', status: 'active' },
        { id: 3, propertyId: 1, name: 'Water Heater', brand: 'Rheem', model: 'Gladiator', installDate: '2018-06-01', type: 'waterHeater', warrantyDate: '2024-06-01', status: 'active' },
        { id: 4, propertyId: 2, name: 'AC Unit', brand: 'Trane', model: 'XR14', installDate: '2010-05-20', type: 'hvac', warrantyDate: '2020-05-20', status: 'active' }
    ],
    tasks: [
        { 
            id: 101, propertyId: 1, assetId: 1, title: 'Replace Furnace Filter', dueDate: '2023-11-01', status: 'pending', riskLevel: 'Medium', assignedTo: 'owner', type: 'maintenance',
            diyInfo: { steps: ['Turn off furnace', 'Locate filter slot', 'Remove old filter', 'Insert new filter (arrow towards furnace)', 'Turn on furnace'], tools: [], safety: [] },
            proInfo: { avgCost: '$100' }, comments: []
        },
        { 
            id: 102, propertyId: 1, assetId: 3, title: 'Flush Water Heater', dueDate: '2023-10-15', status: 'overdue', riskLevel: 'High', assignedTo: 'owner', type: 'maintenance',
            diyInfo: { steps: ['Turn off power/gas', 'Connect hose to drain valve', 'Open drain valve', 'Flush until clear', 'Close valve', 'Refill tank'], tools: ['Garden Hose', 'Bucket'], safety: ['Hot Water Hazard'] },
            proInfo: { avgCost: '$200' }, comments: []
        },
        {
            id: 103, propertyId: 2, assetId: 4, title: 'AC Unit Making Noise', dueDate: '2023-11-05', status: 'bidding_open', riskLevel: 'Medium', assignedTo: 'owner', type: 'issue', createdBy: 'tenant',
            diyInfo: { steps: [], tools: [], safety: [] }, proInfo: { avgCost: '$150+' }, comments: [{ id: 1, user: 'Tenant', role: 'tenant', text: 'It rattles when it turns off.', time: '10/24/2023' }], bids: []
        }
    ],
    receipts: [
        { id: 1, propertyId: 1, assetId: 2, merchant: 'Best Buy', amount: 899.99, date: '2022-03-15', category: 'Appliance', type: 'operational' },
        { id: 2, propertyId: 1, assetId: 1, merchant: 'Home Depot', amount: 45.00, date: '2023-01-10', category: 'Maintenance', type: 'operational' },
        { id: 3, propertyId: 1, assetId: null, merchant: 'County Clerk', amount: 0, date: '2015-01-01', category: 'Title', type: 'legal' }
    ],
    income: [
        { id: 1, propertyId: 2, source: 'Rent - Sept', amount: 1800, date: '2023-09-01', category: 'Rent' },
        { id: 2, propertyId: 2, source: 'Rent - Oct', amount: 1800, date: '2023-10-01', category: 'Rent' }
    ]
};

// --- MAIN APP COMPONENT ---
const App = () => {
    const [user, setUser] = useState(null);
    const [appData, setAppData] = useState({ properties: [], assets: [], tasks: [], receipts: [] });

    const handleLogin = (userData) => {
        setUser(userData);
        // If user is logging in (not signing up), load mock data
        if (!userData.isNewUser) {
            setAppData(MOCK_INITIAL_DATA);
        }
    };

    const handleOnboardingComplete = (setupData) => {
        // Transform the wizard data into our app structure
        const propertyId = Date.now();
        const newProperty = { 
            id: propertyId, 
            name: setupData.propertyName, 
            address: setupData.address, 
            type: 'residential',
            inviteCode: `RENT-${Math.floor(Math.random()*1000)}` 
        };

        // Create tasks based on selected assets (simple mock logic)
        const newAssets = [];
        const newTasks = [];
        
        Object.entries(setupData.assets).forEach(([typeId, age], index) => {
            const assetDef = ASSET_TYPES.find(t => t.id === typeId);
            const installYear = new Date().getFullYear() - age;
            const assetId = Date.now() + index;
            
            newAssets.push({
                id: assetId,
                propertyId: propertyId,
                name: assetDef.label,
                brand: 'Generic',
                installDate: `${installYear}-01-01`,
                type: typeId,
                status: 'active'
            });

            // Generate a basic inspection task for each asset
            newTasks.push({
                id: Date.now() + 100 + index,
                propertyId: propertyId,
                assetId: assetId,
                title: `Inspect ${assetDef.label}`,
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // due in 1 week
                status: 'pending',
                riskLevel: 'Low',
                assignedTo: 'owner',
                type: 'maintenance',
                diyInfo: { steps: [`Check ${assetDef.label} for wear and tear`, 'Ensure proper operation'], tools: [], safety: [] },
                proInfo: { avgCost: '$150' },
                comments: []
            });
        });

        setAppData({
            properties: [newProperty],
            assets: newAssets,
            tasks: newTasks,
            receipts: [],
            income: []
        });
    };

    // 1. Not Logged In -> Show Auth
    if (!user) {
        return <AuthScreen onLogin={handleLogin} />;
    }

    // 2. Logged In + New User + No Data -> Show Onboarding
    if (user.isNewUser && appData.properties.length === 0) {
        return <OnboardingWizard onComplete={handleOnboardingComplete} />;
    }

    // 3. Logged In + Data -> Show Dashboard
    return (
        <Dashboard 
            user={user} 
            initialData={appData} 
            onLogout={() => setUser(null)} 
        />
    );
};

export default App;
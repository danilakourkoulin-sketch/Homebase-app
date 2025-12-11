import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Calendar, Wrench, Plus, FileText, Video, ShoppingCart, UserCheck, 
  CheckCircle, AlertCircle, ChevronRight, Settings, Menu, X, Sparkles, Loader, 
  Camera, Upload, User, MapPin, Mail, Phone, Building, Users, Key, Eye, Lock, 
  Star, CreditCard, ShieldCheck, Briefcase, ClipboardList, HardHat, Map, 
  ExternalLink, Hammer, ShieldAlert, CheckSquare, Image as ImageIcon, DollarSign, 
  PieChart, AlertTriangle, Receipt, Send, MessageSquare, Youtube, BookOpen, Bell, 
  Printer, QrCode, Clock, Download, Truck, ThumbsUp, EyeOff
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_PROPERTIES = [
  { id: 1, name: 'Primary Residence', address: '123 Maple Avenue, Springfield, IL 62704', type: 'owner-occupied', image: 'bg-blue-600' },
  { id: 2, name: 'Sunset Apartments (Block A)', address: '456 Oak St, Springfield, IL 62703', type: 'rental', image: 'bg-indigo-600' }
];

const INITIAL_STAFF = [
  { id: 1, name: 'Mike The Handyman', role: 'Technician', status: 'Active', activeTasks: 2, email: 'mike@firm.com' },
  { id: 2, name: 'Sarah Manager', role: 'Property Manager', status: 'Active', activeTasks: 5, email: 'sarah@firm.com' }
];

const INITIAL_CONTRACTORS = [
  { id: 101, name: 'Speedy HVAC', specialty: 'HVAC', rating: 4.8, jobs: 12, email: 'jobs@speedyhvac.com' },
  { id: 102, name: 'Top Tier Roofing', specialty: 'Roofing', rating: 4.9, jobs: 8, email: 'contact@toptierroof.com' },
  { id: 103, name: 'Reliable Plumbing', specialty: 'Plumbing', rating: 4.6, jobs: 15, email: 'fixit@reliable.com' }
];

const INITIAL_ASSETS = [
  { id: 1, propertyId: 1, name: 'Main HVAC Unit', type: 'HVAC', brand: 'Trane', installDate: '2020-05-15', notes: 'Filter size: 20x25x1', documents: ['warranty.pdf'] },
  { id: 2, propertyId: 1, name: 'Asphalt Shingle Roof', type: 'Roof', brand: 'Owens Corning', installDate: '2018-08-20', notes: 'Dark grey architectural shingles', documents: ['inspection_report_2024.pdf'] },
  { id: 3, propertyId: 2, name: 'Commercial Boiler', type: 'HVAC', brand: 'Weil-McLain', installDate: '2019-11-10', notes: 'Servicing required quarterly', documents: [] }
];

const INITIAL_RECEIPTS = [
  { id: 1, propertyId: 1, merchant: 'Home Depot', date: '2023-10-15', amount: 45.20, category: 'Repairs', image: 'receipt1.jpg' },
  { id: 2, propertyId: 1, merchant: 'Local Plumber Inc', date: '2023-09-12', amount: 250.00, category: 'Services', image: 'invoice_102.pdf' },
  { id: 3, propertyId: 2, merchant: 'Ace Hardware', date: '2023-11-01', amount: 12.50, category: 'Supplies', image: 'receipt2.jpg' },
];

const INITIAL_TASKS = [
  {
    id: 101,
    assetId: 1,
    propertyId: 1,
    assignedTo: 'contractor-101', 
    title: 'Replace Air Filter',
    dueDate: '2023-11-01',
    status: 'completed',
    type: 'maintenance',
    diyInfo: {
      difficulty: 'Easy', time: '5 mins', cost: '$15',
      partsLink: 'https://amazon.com/filters', videoUrl: 'https://www.youtube.com/watch?v=example',
      tools: ['None'], safety: ['Ensure unit is off'],
      steps: ['Turn off unit thermostat', 'Locate filter slot', 'Remove old filter', 'Insert new filter']
    },
    proInfo: { avgCost: '$80 - $120' },
    comments: [],
    completionPhoto: 'simulated_url',
    reviews: { owner: null, assignee: { rating: 5, comment: 'Great client, paid instantly.', date: '2023-11-02' } } 
  },
  {
    id: 102,
    assetId: 2,
    propertyId: 1,
    assignedTo: 'owner',
    title: 'Gutter Cleaning',
    dueDate: '2023-11-15',
    status: 'pending',
    type: 'maintenance',
    diyInfo: {
      difficulty: 'Hard', time: '2 hours', cost: '$0',
      tools: ['Extension Ladder', 'Bucket', 'Garden Hose'], safety: ['Ladder stabilizer', 'Heavy duty gloves'],
      steps: ['Secure ladder', 'Wear gloves', 'Remove debris', 'Flush downspouts']
    },
    proInfo: { avgCost: '$150 - $250' },
    completionPhoto: null,
    reviews: { owner: null, assignee: null }
  }
];

const INITIAL_PROFILE = { firstName: 'Alex', lastName: 'Johnson', email: 'alex.j@example.com', phone: '(555) 123-4567', address: '123 Maple Avenue', city: 'Springfield', state: 'IL', zip: '62704' };
const INITIAL_NOTIFICATIONS = [
    { id: 1, role: 'owner', title: 'Task Overdue', text: 'Air Filter Replacement is overdue.', time: '2h ago', read: false },
    { id: 2, role: 'tenant', title: 'Welcome', text: 'You have been added to 456 Oak St.', time: '1d ago', read: true }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [currentPropertyId, setCurrentPropertyId] = useState(1);
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [contractors, setContractors] = useState(INITIAL_CONTRACTORS);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);
  const [userProfile, setUserProfile] = useState(INITIAL_PROFILE);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  
  // States
  const [isPremium, setIsPremium] = useState(false); 
  const [isEnterprise, setIsEnterprise] = useState(false); 
  const [showPaywall, setShowPaywall] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null); 
  const chatEndRef = useRef(null);
  
  const [isCompletingTask, setIsCompletingTask] = useState(false);
  const [completionImage, setCompletionImage] = useState(null);
  const [reviewData, setReviewData] = useState({ rating: 0, comment: '' });
  const [newMessage, setNewMessage] = useState('');
  const [viewMode, setViewMode] = useState('owner');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingGuide, setIsGeneratingGuide] = useState(false);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);

  const [newAsset, setNewAsset] = useState({ name: '', type: 'Appliance', brand: '', installDate: '' });
  const [newProperty, setNewProperty] = useState({ name: '', address: '', type: 'rental' });
  const [newIssue, setNewIssue] = useState({ title: '', description: '', priority: 'Medium' });
  const [newReceipt, setNewReceipt] = useState({ merchant: '', amount: '', date: '', category: 'Repairs' });

  useEffect(() => {
    if (selectedTask) { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }
  }, [selectedTask?.comments]);

  const currentProperty = properties.find(p => p.id === currentPropertyId);
  const currentAssets = assets.filter(a => a.propertyId === currentPropertyId);
  const currentTasks = tasks.filter(t => {
    if (viewMode === 'technician') return t.assignedTo === 'staff-1';
    if (viewMode === 'contractor') return t.assignedTo === 'contractor-101' || t.bidRequested === 101;
    if (t.propertyId !== currentPropertyId) return false;
    if (viewMode === 'tenant' && t.assignedTo !== 'tenant' && t.type !== 'issue') return false; 
    return true;
  });
  const currentReceipts = receipts.filter(r => r.propertyId === currentPropertyId);
  const unreadNotifications = notifications.filter(n => n.role === viewMode && !n.read).length;

  // --- Helpers ---
  const triggerToast = (message) => { setToast(message); setTimeout(() => setToast(null), 4000); };
  const addNotification = (role, title, text) => {
      const newNotif = { id: Date.now(), role, title, text, time: 'Just now', read: false };
      setNotifications(prev => [newNotif, ...prev]);
  };
  const addSystemMessage = (taskId, text) => {
      const systemMsg = { id: Date.now(), user: 'System', role: 'system', text: text, time: new Date().toLocaleString(), isSystem: true };
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, comments: [...(t.comments || []), systemMsg] } : t));
      if (selectedTask && selectedTask.id === taskId) { setSelectedTask(prev => ({ ...prev, comments: [...(prev.comments || []), systemMsg] })); }
  };
  const getMapsLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const getYoutubeSearchLink = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const calculateTotalExpenses = () => currentReceipts.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2);

  // --- Mock Gemini AI Helpers (Smart Simulation) ---
  const callGeminiText = async (prompt) => {
    // Simulated Response for Guide Generation
    await new Promise(r => setTimeout(r, 1500)); // Fake latency
    
    // Check what the prompt is asking for to return the correct "Fake" JSON structure
    if (prompt.includes("Generate 2 tasks")) {
        // Return a LIST for task generation
        return JSON.stringify([
            {
                title: "Check Filters & Ducts",
                dueDateOffsetMonths: 3,
                assignedTo: "tenant",
                difficulty: "Medium",
                cost: "$0",
                steps: ["Visual inspection", "Wipe down exterior"]
            },
            {
                title: "Annual Service",
                dueDateOffsetMonths: 12,
                assignedTo: "owner",
                difficulty: "Hard",
                cost: "$150",
                steps: ["Check refrigerant", "Inspect electrical", "Clean coils"]
            }
        ]);
    } else {
        // Return an OBJECT for DIY Guide generation
        return JSON.stringify({
            tools: ["Adjustable Wrench", "Screwdriver", "Towel"],
            youtubeQuery: "how to repair leaky faucet diy",
            steps: [
                "Turn off the water supply valve beneath the sink.",
                "Use the screwdriver to remove the handle cap and screw.",
                "Remove the handle and use the wrench to loosen the packing nut.",
                "Replace the washer or tighten the packing nut.",
                "Reassemble and turn water back on to test."
            ]
        });
    }
  };
  const callGeminiVision = async (prompt, base64Image) => { return null; };

  // --- Handlers ---
  const handleAddProperty = (e) => {
    e.preventDefault();
    const propId = Date.now();
    setProperties([...properties, { ...newProperty, id: propId, image: 'bg-slate-600', tenantName: '', inviteCode: `RENT-${Math.floor(Math.random()*1000)}` }]);
    setCurrentPropertyId(propId); setShowPropertyModal(false); setNewProperty({ name: '', address: '', type: 'rental' });
  };

  const handleReportIssue = (e) => {
    e.preventDefault();
    const issueTask = {
        id: Date.now(), assetId: null, propertyId: currentPropertyId, assignedTo: 'owner', 
        title: `ISSUE: ${newIssue.title}`, dueDate: new Date().toISOString().split('T')[0], status: 'pending', type: 'issue',
        diyInfo: { difficulty: 'Unknown', time: 'Unknown', cost: '$0', steps: [newIssue.description], tools: [], safety: [] },
        proInfo: { avgCost: 'TBD' }, comments: [{ id: 1, user: 'System', role: 'system', text: `Issue reported by Tenant: "${newIssue.description}"`, time: new Date().toLocaleString(), isSystem: true }],
        completionPhoto: null, reviews: { owner: null, assignee: null }
    };
    setTasks([issueTask, ...tasks]); setShowIssueModal(false); setNewIssue({ title: '', description: '', priority: 'Medium' });
    addNotification('owner', 'New Issue Reported', `Tenant reported: ${newIssue.title}`); triggerToast(`📧 Email sent to Owner about new issue.`);
  };

  const handleAddReceipt = (e) => {
      e.preventDefault();
      setReceipts([...receipts, { id: Date.now(), propertyId: currentPropertyId, ...newReceipt, amount: parseFloat(newReceipt.amount), image: 'uploaded_receipt.jpg' }]);
      setShowReceiptModal(false); setNewReceipt({ merchant: '', amount: '', date: '', category: 'Repairs' });
  };

  const handleReceiptImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
          setIsAnalyzingImage(true);
          setTimeout(() => {
              setNewReceipt({ merchant: 'Simulated Hardware Store', amount: '42.50', date: '2023-12-08', category: 'Supplies' });
              setIsAnalyzingImage(false);
          }, 1500);
      }
  };

  const handleAddAsset = async (e) => {
    e.preventDefault();
    const assetId = Date.now();
    const asset = { ...newAsset, id: assetId, propertyId: currentPropertyId, documents: [] };
    
    // Add asset immediately
    setAssets([...assets, asset]);
    setShowAddModal(false); // Close modal immediately

    // Check if user wants AI generation (simulated here by just calling it if brand is present)
    if (newAsset.brand || newAsset.name) {
      setIsGenerating(true);
      
      const prompt = `Generate 2 tasks for ${asset.brand} ${asset.name}`;
      const aiResponse = await callGeminiText(prompt);
      
      if (aiResponse) {
        try {
          const cleanedJson = aiResponse.replace(/```json/g, '').replace(/```/g, '');
          const newTasksData = JSON.parse(cleanedJson);
          
          if (Array.isArray(newTasksData)) {
              const generatedTasks = newTasksData.map((t, idx) => ({
                id: Date.now() + idx,
                assetId: assetId,
                propertyId: currentPropertyId,
                assignedTo: t.assignedTo || 'owner',
                title: t.title,
                dueDate: new Date(Date.now() + (t.dueDateOffsetMonths || 6) * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                status: 'pending',
                type: 'maintenance',
                diyInfo: {
                  difficulty: t.difficulty,
                  time: '30m',
                  cost: t.cost,
                  steps: t.steps,
                  videoUrl: '#',
                  partsLink: '#',
                  tools: [],
                  safety: []
                },
                proInfo: { avgCost: '$150', contractors: [] },
                comments: [],
                completionPhoto: null
              }));
              setTasks(prev => [...prev, ...generatedTasks]);
              triggerToast(`✨ Generated ${generatedTasks.length} maintenance tasks`);
          }
        } catch (err) {
          console.error("Failed to parse AI tasks", err);
        }
      }
      setIsGenerating(false);
    }
    
    setNewAsset({ name: '', type: 'Appliance', brand: '', installDate: '' });
  };

  const handleAssignTask = (staffId) => {
    if (!selectedTask) return;
    const staffMember = staff.find(s => s.id === parseInt(staffId));
    setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, assignedTo: `staff-${staffId}`, status: 'assigned' } : t));
    setSelectedTask(prev => ({ ...prev, assignedTo: `staff-${staffId}`, status: 'assigned' }));
    addSystemMessage(selectedTask.id, `Work Order assigned to ${staffMember?.name}`); triggerToast(`📧 Work Order emailed to ${staffMember?.name}`);
  };
  
  const handleDelegateToTenant = () => {
    if (!selectedTask) return;
    setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, assignedTo: 'tenant', status: 'pending' } : t));
    setSelectedTask(prev => ({ ...prev, assignedTo: 'tenant', status: 'pending' }));
    addSystemMessage(selectedTask.id, `Task delegated to Tenant for DIY resolution.`); addNotification('tenant', 'Task Delegated', 'Landlord has assigned you a DIY task.'); triggerToast(`📧 Instructions emailed to Tenant`);
  };

  const handleSendJobRequest = (contractorId) => {
      if (!selectedTask) return;
      const contractor = contractors.find(c => c.id === parseInt(contractorId));
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, bidRequested: contractor.id, status: 'pending' } : t));
      setSelectedTask(prev => ({ ...prev, bidRequested: contractor.id, status: 'pending' }));
      addSystemMessage(selectedTask.id, `Job Request sent to ${contractor.name}`); addNotification('contractor', 'New Job Request', `You have a new request for: ${selectedTask.title}`); triggerToast(`📧 Job Request emailed to ${contractor.name}`);
  };

  const handleContractorAccept = (task) => {
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, assignedTo: 'contractor-101', bidRequested: null, status: 'assigned' } : t));
      addSystemMessage(task.id, `Job Accepted by Speedy HVAC`); addNotification('owner', 'Job Accepted', `Speedy HVAC accepted ${task.title}`); triggerToast(`📧 Confirmation sent to Owner`);
  };

  const handleCompleteTask = () => {
     if (!selectedTask) return;
     setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, status: 'completed', completionPhoto: completionImage || 'simulated_url' } : t));
     const user = viewMode === 'owner' ? userProfile.firstName : viewMode === 'tenant' ? 'Tenant' : 'Technician/Contractor';
     addSystemMessage(selectedTask.id, `Task marked complete by ${user}.`);
     if (viewMode === 'contractor') { addNotification('owner', 'Job Completed', `Contractor marked ${selectedTask.title} as complete.`); }
     setIsCompletingTask(false); setCompletionImage(null); setShowReviewModal(true);
  };

  const handleSubmitReview = (e) => {
      e.preventDefault();
      const reviewKey = viewMode === 'owner' ? 'owner' : 'assignee';
      const updatedReviews = { ...selectedTask.reviews, [reviewKey]: { ...reviewData, date: new Date().toISOString() } };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? { ...t, reviews: updatedReviews } : t));
      setSelectedTask(prev => ({ ...prev, reviews: updatedReviews }));
      addSystemMessage(selectedTask.id, `⭐ Review submitted by ${viewMode === 'owner' ? 'Owner' : 'Contractor/Tenant'}`);
      setShowReviewModal(false); setReviewData({ rating: 0, comment: '' }); triggerToast('Review Submitted');
  };

  const handleTaskImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => { setCompletionImage(reader.result); };
        reader.readAsDataURL(file);
    }
  };

  const handleSendMessage = (e) => {
      e.preventDefault();
      if(!newMessage.trim() || !selectedTask) return;
      const userName = viewMode === 'owner' ? userProfile.firstName : viewMode === 'tenant' ? 'Tenant' : viewMode === 'contractor' ? 'Speedy HVAC' : 'Mike (Tech)';
      const newComment = { id: Date.now(), user: userName, role: viewMode, text: newMessage, time: new Date().toLocaleString([], {month:'short', day:'numeric', hour: '2-digit', minute:'2-digit'}), isSystem: false };
      const updatedTask = { ...selectedTask, comments: [...(selectedTask.comments || []), newComment] };
      setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      setSelectedTask(updatedTask); setNewMessage('');
      if (viewMode === 'tenant') addNotification('owner', 'New Message', `Tenant commented on ${selectedTask.title}`);
      if (viewMode === 'owner' && selectedTask.assignedTo === 'tenant') addNotification('tenant', 'New Message', `Landlord commented on ${selectedTask.title}`);
  };

  const handleGenerateGuide = async () => {
    if (!selectedTask) return;
    setIsGeneratingGuide(true);
    const asset = assets.find(a => a.id === selectedTask.assetId);
    const context = asset ? `${asset.brand} ${asset.name}` : 'General Property Issue';
    const prompt = `DIY guide for "${selectedTask.title}" on "${context}". JSON: { "tools": [], "steps": [], "youtubeQuery": "" }`;
    const aiResponse = await callGeminiText(prompt);
    if (aiResponse) {
      try {
        const data = JSON.parse(aiResponse.replace(/```json/g, '').replace(/```/g, ''));
        const updatedTask = { ...selectedTask, diyInfo: { ...selectedTask.diyInfo, steps: data.steps, tools: data.tools, youtubeQuery: data.youtubeQuery } };
        setSelectedTask(updatedTask);
        addSystemMessage(selectedTask.id, `AI Guide generated`);
        setTasks(prev => prev.map(t => t.id === selectedTask.id ? updatedTask : t));
      } catch (err) { console.error(err); }
    }
    setIsGeneratingGuide(false);
  };

  // --- Components ---
  const ToastNotification = () => {
      if (!toast) return null;
      return <div className="fixed top-4 right-4 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-xl z-[100] flex items-center gap-3"><Mail size={18} className="text-green-400" /><span className="text-sm font-medium">{toast}</span></div>;
  };

  const ReviewModal = () => {
      if (!showReviewModal) return null;
      const targetName = viewMode === 'owner' ? (selectedTask.assignedTo === 'contractor-101' ? 'Speedy HVAC' : selectedTask.assignedTo === 'tenant' ? 'The Tenant' : 'Technician') : 'The Property Owner';
      return (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[70]">
              <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 text-center">
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">Job Complete! 🎉</h2>
                  <p className="text-slate-500 mb-6">How was your experience working with <strong>{targetName}</strong>?</p>
                  <div className="flex justify-center gap-2 mb-6">{[1, 2, 3, 4, 5].map((star) => (<button key={star} onClick={() => setReviewData({...reviewData, rating: star})} className={`transition-transform hover:scale-110 ${reviewData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`}><Star size={36} fill={reviewData.rating >= star ? "currentColor" : "none"} /></button>))}</div>
                  <textarea placeholder="Write a brief review..." className="w-full border border-slate-200 rounded-lg p-3 mb-4 text-sm h-24 resize-none" value={reviewData.comment} onChange={(e) => setReviewData({...reviewData, comment: e.target.value})} />
                  <div className="flex gap-3"><button onClick={() => setShowReviewModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Skip</button><button onClick={handleSubmitReview} disabled={reviewData.rating === 0} className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50">Submit Review</button></div>
              </div>
          </div>
      );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      <ToastNotification />
      {/* Mobile Toggle */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="bg-slate-900 text-white p-2 rounded shadow-lg"><Menu size={20} /></button>
      </div>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="bg-slate-900 text-white p-4 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-6 px-2">
            <div className="bg-blue-500 p-2 rounded-lg"><Home size={24} className="text-white" /></div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">HomeBase</h1>
              <div className="flex items-center gap-2">
                 <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${isEnterprise ? 'bg-purple-500 text-white' : isPremium ? 'bg-yellow-500 text-slate-900' : 'bg-slate-700 text-slate-400'}`}>{isEnterprise ? 'FIRM' : isPremium ? 'PRO' : 'FREE'}</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">{viewMode === 'technician' || viewMode === 'contractor' ? 'My Jobs' : 'Current Property'}</label>
            {viewMode === 'technician' ? (
                 <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-slate-300 flex items-center gap-2"><HardHat size={16} className="text-yellow-500"/> My Work Orders</div>
            ) : viewMode === 'contractor' ? (
                 <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-slate-300 flex items-center gap-2"><Truck size={16} className="text-orange-500"/> Contractor Portal</div>
            ) : (
                <div className="relative group">
                <button className="w-full flex items-center justify-between bg-slate-800 hover:bg-slate-700 p-3 rounded-lg border border-slate-700 transition-colors">
                    <span className="flex items-center gap-2 truncate"><Building size={16} className="text-blue-400" /><span className="truncate">{currentProperty?.name}</span></span><ChevronRight size={14} className="text-slate-500" />
                </button>
                <div className="absolute top-full left-0 w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden hidden group-hover:block z-20">
                    {properties.map(prop => (
                    <button key={prop.id} onClick={() => setCurrentPropertyId(prop.id)} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-700 flex items-center justify-between ${currentPropertyId === prop.id ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>{prop.name}</button>
                    ))}
                    <div className="border-t border-slate-700 p-2">
                    <button onClick={() => { if (!isPremium && !isEnterprise && properties.length >= 1) { setShowPaywall(true); } else { setShowPropertyModal(true); } }} className="w-full flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 px-2 py-1"><Plus size={12} /> Add Property {!isPremium && !isEnterprise && properties.length >= 1 && <Lock size={10} className="ml-auto text-amber-500" />}</button>
                    </div>
                </div>
                </div>
            )}
          </div>
          
          <nav className="flex flex-col gap-2">
            <button onClick={() => {setActiveTab('dashboard'); setMobileMenuOpen(false);}} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}><Calendar size={20} /> Dashboard</button>
            {isEnterprise && <button onClick={() => {setActiveTab('team'); setMobileMenuOpen(false);}} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'team' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}><Briefcase size={20} /> Team & Staff</button>}
            <button onClick={() => {setActiveTab('assets'); setMobileMenuOpen(false);}} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'assets' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}><Wrench size={20} /> My Assets</button>
            {(viewMode === 'owner' || viewMode === 'technician' && isEnterprise) && <button onClick={() => {setActiveTab('financials'); setMobileMenuOpen(false);}} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${activeTab === 'financials' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}><DollarSign size={20} /> Financials</button>}
            <button onClick={() => { if (!isPremium && !isEnterprise) { setShowPaywall(true); } else { setActiveTab('tenants'); setMobileMenuOpen(false); } }} className={`flex items-center gap-3 p-3 rounded-lg transition-all w-full text-left group ${activeTab === 'tenants' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800'}`}><div className="flex items-center gap-3 flex-1"><Users size={20} /> Tenant Access</div>{!isPremium && !isEnterprise && <Lock size={14} className="text-amber-500 group-hover:animate-pulse" />}</button>
            <button onClick={() => setShowNotifications(!showNotifications)} className={`mt-4 flex items-center gap-3 p-3 rounded-lg transition-all w-full text-left group ${showNotifications ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800'}`}><div className="flex items-center gap-3 flex-1 relative"><Bell size={20} /> Notifications {unreadNotifications > 0 && <span className="absolute -top-1 left-3 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full">{unreadNotifications}</span>}</div></button>
            {showNotifications && (
                <div className="bg-slate-800 rounded-lg p-2 text-xs space-y-2 max-h-48 overflow-y-auto">
                    {notifications.filter(n => n.role === viewMode).length === 0 ? <p className="text-slate-500 italic p-2">No new notifications.</p> : notifications.filter(n => n.role === viewMode).map(n => (<div key={n.id} className="bg-slate-700 p-2 rounded border-l-2 border-blue-500"><p className="font-bold text-white">{n.title}</p><p className="text-slate-400">{n.text}</p></div>))}
                </div>
            )}
          </nav>

          <div className="mt-auto pt-4 border-t border-slate-800 space-y-2">
             <label className="flex items-center justify-between cursor-pointer group"><span className="text-xs text-slate-600 group-hover:text-slate-500">Dev: Force Premium</span><div className={`w-8 h-4 rounded-full relative transition-colors ${isPremium && !isEnterprise ? 'bg-green-500' : 'bg-slate-700'}`} onClick={() => {setIsPremium(!isPremium); setIsEnterprise(false);}}><div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${isPremium && !isEnterprise ? 'left-4.5' : 'left-0.5'}`}></div></div></label>
             <label className="flex items-center justify-between cursor-pointer group"><span className="text-xs text-slate-600 group-hover:text-slate-500">Dev: Force Enterprise</span><div className={`w-8 h-4 rounded-full relative transition-colors ${isEnterprise ? 'bg-purple-500' : 'bg-slate-700'}`} onClick={() => {setIsEnterprise(!isEnterprise); setIsPremium(!isEnterprise);}}><div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${isEnterprise ? 'left-4.5' : 'left-0.5'}`}></div></div></label>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-700">
               <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                  <div className="flex items-center justify-between mb-2"><span className="text-xs text-slate-400 font-medium">View Mode</span><Eye size={14} className="text-slate-500" /></div>
                  <div className="grid grid-cols-2 gap-1 mb-1">
                     <button onClick={() => setViewMode('owner')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'owner' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>Owner</button>
                     {isPremium && <button onClick={() => setViewMode('tenant')} className={`p-1 rounded text-[10px] font-bold ${viewMode === 'tenant' ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 text-slate-400'}`}>Tenant</button>}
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
                {/* Role Banners */}
                {viewMode === 'tenant' && <div className="bg-amber-400 text-slate-900 px-4 py-2 rounded-lg font-bold text-center text-sm shadow-sm border border-amber-500">👀 Viewing as Tenant — Restricted View</div>}
                {viewMode === 'technician' && <div className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-center text-sm shadow-sm flex items-center justify-center gap-2"><HardHat size={16}/> Viewing as Technician (Mike) — Assigned Work Orders Only</div>}
                {viewMode === 'contractor' && <div className="bg-orange-600 text-white px-4 py-2 rounded-lg font-bold text-center text-sm shadow-sm flex items-center justify-center gap-2"><Truck size={16}/> Contractor Portal (Speedy HVAC)</div>}

                <header className="flex justify-between items-start">
                    <div>
                    <h2 className="text-2xl font-bold text-slate-800">{viewMode === 'tenant' ? 'Welcome Home' : viewMode === 'technician' ? 'My Daily Route' : viewMode === 'contractor' ? 'Job Board' : `Overview: ${currentProperty.name}`}</h2>
                    {(viewMode === 'owner' || viewMode === 'tenant') && (<div className="flex items-center gap-2 text-slate-500 mt-1 group"><MapPin size={16} /><span>{currentProperty.address}</span><a href={getMapsLink(currentProperty.address)} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><Map size={12}/> Open Map <ExternalLink size={10}/></a></div>)}
                    </div>
                    {viewMode === 'tenant' && <button onClick={() => setShowIssueModal(true)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md transition-all"><AlertTriangle size={18} /> Report Issue</button>}
                    {viewMode === 'owner' && <button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md transition-all"><Plus size={18} /> Add Asset</button>}
                </header>

                {/* Task List */}
                <section>
                    <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2"><ClipboardList size={18} className="text-blue-500"/> {viewMode === 'technician' ? 'Work Orders' : viewMode === 'contractor' ? 'Available Jobs & Active Work' : 'Maintenance & Issues Log'}</h3>
                    {currentTasks.length === 0 ? <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300"><p className="text-slate-400">No active tasks.</p></div> : (
                    <div className="grid gap-4">
                        {currentTasks.map(task => {
                        const asset = assets.find(a => a.id === task.assetId);
                        const taskProperty = properties.find(p => p.id === task.propertyId);
                        const hasComments = task.comments && task.comments.length > 0;
                        const myReviewKey = viewMode === 'owner' ? 'owner' : 'assignee';
                        const otherReviewKey = viewMode === 'owner' ? 'assignee' : 'owner';
                        const hasReviewed = task.reviews && task.reviews[myReviewKey];
                        const otherHasReviewed = task.reviews && task.reviews[otherReviewKey];
                        const isLockedReview = otherHasReviewed && !hasReviewed;

                        if (viewMode === 'contractor' && task.bidRequested === 101 && task.status === 'pending') {
                            return (
                                <div key={task.id} className="bg-white p-5 rounded-xl shadow-md border-l-4 border-l-orange-500 flex justify-between items-center">
                                    <div><div className="flex items-center gap-2 mb-1"><span className="bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">New Request</span><span className="text-slate-400 text-xs">{task.dueDate}</span></div><h4 className="font-bold text-lg text-slate-800">{task.title}</h4><p className="text-slate-500 text-sm">{taskProperty.address}</p></div>
                                    <div className="flex gap-2"><button onClick={() => handleContractorAccept(task)} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-green-700">Accept Job</button><button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200">Decline</button></div>
                                </div>
                            );
                        }

                        return (
                            <div key={task.id} className={`bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow cursor-pointer ${task.type === 'issue' ? 'border-l-4 border-l-red-500' : task.assignedTo.startsWith('staff') ? 'border-l-4 border-l-purple-500' : task.assignedTo.startsWith('contractor') ? 'border-l-4 border-l-orange-500' : ''}`} onClick={() => { setSelectedTask(task); setIsCompletingTask(false); }}>
                            <div className="flex items-start gap-4 w-full">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${task.type === 'issue' ? 'bg-red-100 text-red-600' : task.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>{task.type === 'issue' ? <AlertTriangle size={20}/> : task.status === 'completed' ? <CheckCircle size={20}/> : <Wrench size={20} />}</div>
                                <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div><h4 className="font-bold text-lg text-slate-800">{task.title}</h4><p className="text-slate-500 text-sm">{task.type === 'issue' ? 'Reported by Tenant' : `Asset: ${asset?.name}`}</p></div>
                                    {(viewMode === 'technician' || viewMode === 'contractor') && taskProperty && (<div className="text-right text-xs"><p className="font-bold text-slate-700">{taskProperty.name}</p><a href={getMapsLink(taskProperty.address)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-blue-500 hover:underline justify-end"><MapPin size={10}/> {taskProperty.address.split(',')[0]}</a></div>)}
                                </div>
                                
                                <div className="flex gap-3 mt-2 text-xs flex-wrap items-center">
                                    <span className={`px-2 py-0.5 rounded font-medium ${task.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100'} uppercase`}>{task.status}</span>
                                    <span className={`px-2 py-0.5 rounded font-medium border uppercase flex items-center gap-1`}>{task.assignedTo.startsWith('staff') && <HardHat size={10}/>}{task.assignedTo.startsWith('contractor') && <Truck size={10}/>}{task.assignedTo === 'tenant' ? 'Tenant' : task.assignedTo === 'owner' ? 'Owner' : 'Assigned'}</span>
                                    {hasComments && <span className="px-2 py-0.5 rounded font-medium bg-red-100 text-red-700 flex items-center gap-1"><MessageSquare size={10}/> {task.comments.length}</span>}
                                    {task.status === 'completed' && (<>{isLockedReview && <span className="flex items-center gap-1 text-white font-bold bg-red-500 px-2 py-0.5 rounded animate-pulse"><Lock size={10} /> 1 New Review (Locked)</span>}{!isLockedReview && hasReviewed && <span className="flex items-center gap-1 text-yellow-600 font-bold bg-yellow-50 px-2 py-0.5 rounded"><Star size={10} fill="currentColor"/> Rated</span>}{!hasReviewed && !otherHasReviewed && <span onClick={(e) => { e.stopPropagation(); setSelectedTask(task); setShowReviewModal(true); }} className="flex items-center gap-1 text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded cursor-pointer hover:bg-blue-100"><Star size={10} /> Rate Now</span>}</>)}
                                </div>
                                </div>
                            </div>
                            </div>
                        );
                        })}
                    </div>
                    )}
                </section>
            </div>
          )}
          
          {activeTab === 'team' && isEnterprise && <div className="p-8 bg-white rounded-xl"><h2 className="text-2xl font-bold">Team Management</h2><p className="text-slate-500">Staff list placeholder</p></div>}
          {activeTab === 'financials' && (
              <div className="space-y-6">
                <header className="flex justify-between items-center">
                    <div><h2 className="text-2xl font-bold text-slate-800">Financials & Receipts</h2><p className="text-slate-500">Track expenses for tax season.</p></div>
                    <button onClick={() => setShowReceiptModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"><Plus size={18}/> Add Receipt</button>
                </header>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4"><div className="bg-green-100 p-3 rounded-full text-green-600"><DollarSign size={24}/></div><div><p className="text-sm text-slate-500">Total Expenses (YTD)</p><h3 className="text-2xl font-bold text-slate-800">${calculateTotalExpenses()}</h3></div></div>
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 text-center text-slate-400">Receipts list would go here</div>
              </div>
          )}
          {activeTab === 'assets' && (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentAssets.map(asset => (
                  <div key={asset.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                     <h3 className="font-bold">{asset.name}</h3>
                     <p className="text-sm text-slate-500">{asset.brand} • {asset.type}</p>
                     <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end"><QrCode size={20} className="text-slate-300 cursor-pointer hover:text-slate-900" title="Generate Asset QR"/></div>
                  </div>
                ))}
             </div>
          )}
          {activeTab === 'tenants' && <div className="p-8 bg-white rounded-xl"><h2 className="text-2xl font-bold">Tenant Access</h2></div>}
        </div>
      </main>

      {/* --- MODALS --- */}
      {showReviewModal && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[70]">
              <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl p-6 text-center">
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">Job Complete! 🎉</h2>
                  <p className="text-slate-500 mb-6">How was your experience working with the other party?</p>
                  <div className="flex justify-center gap-2 mb-6">{[1, 2, 3, 4, 5].map((star) => (<button key={star} onClick={() => setReviewData({...reviewData, rating: star})} className={`transition-transform hover:scale-110 ${reviewData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`}><Star size={36} fill={reviewData.rating >= star ? "currentColor" : "none"} /></button>))}</div>
                  <textarea placeholder="Write a brief review..." className="w-full border border-slate-200 rounded-lg p-3 mb-4 text-sm h-24 resize-none" value={reviewData.comment} onChange={(e) => setReviewData({...reviewData, comment: e.target.value})} />
                  <div className="flex gap-3"><button onClick={() => setShowReviewModal(false)} className="flex-1 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">Skip</button><button onClick={handleSubmitReview} disabled={reviewData.rating === 0} className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50">Submit Review</button></div>
              </div>
          </div>
      )}

      {showPaywall && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
            <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative grid md:grid-cols-2">
                <button onClick={() => setShowPaywall(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full text-slate-400 z-10"><X size={24}/></button>
                <div className="p-8 border-r border-slate-100"><div className="flex items-center gap-3 mb-6"><div className="bg-blue-100 p-2 rounded-lg"><Star size={24} className="text-blue-600" /></div><div><h3 className="font-bold text-xl text-slate-900">Pro Landlord</h3><p className="text-slate-500 text-sm">$9.99 / month</p></div></div><button onClick={() => { setIsPremium(true); setShowPaywall(false); }} className="w-full py-3 border-2 border-slate-900 text-slate-900 font-bold rounded-lg hover:bg-slate-50">Select Pro</button></div>
                <div className="p-8 bg-slate-50"><div className="flex items-center gap-3 mb-6"><div className="bg-purple-100 p-2 rounded-lg"><Briefcase size={24} className="text-purple-600" /></div><div><h3 className="font-bold text-xl text-slate-900">Property Firm</h3><p className="text-slate-500 text-sm">$49.99 / month</p></div></div><button onClick={() => { setIsEnterprise(true); setIsPremium(true); setShowPaywall(false); }} className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg">Select Enterprise</button></div>
            </div>
        </div>
      )}

      {showPropertyModal && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
           <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold mb-4">Add New Property</h2>
              <form onSubmit={handleAddProperty} className="space-y-4">
                 <input placeholder="Property Name" className="w-full border p-2 rounded" value={newProperty.name} onChange={e => setNewProperty({...newProperty, name: e.target.value})} required />
                 <input placeholder="Address" className="w-full border p-2 rounded" value={newProperty.address} onChange={e => setNewProperty({...newProperty, address: e.target.value})} required />
                 <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowPropertyModal(false)} className="flex-1 py-2 text-slate-600">Cancel</button><button type="submit" className="flex-1 py-2 bg-blue-600 text-white rounded">Add</button></div>
              </form>
           </div>
         </div>
      )}

      {selectedTask && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative">
               <button onClick={() => { setSelectedTask(null); setIsCompletingTask(false); }} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full"><X size={24}/></button>
               
               <div className="mb-4">
                 <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">{selectedTask.type === 'issue' && <AlertTriangle className="text-red-500"/>}{selectedTask.title}</h2>
                 <p className="text-slate-500 text-sm">{selectedTask.type === 'issue' ? 'Reported Issue' : `For ${assets.find(a => a.id === selectedTask.assetId)?.name}`} • {(viewMode === 'technician' || viewMode === 'contractor') && properties.find(p => p.id === selectedTask.propertyId)?.address}</p>
               </div>

               <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                      
                      {selectedTask.type !== 'issue' && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-amber-50 border border-amber-100 p-3 rounded-lg"><h4 className="text-amber-800 font-bold text-xs uppercase mb-2 flex items-center gap-1"><ShieldAlert size={14}/> Safety First (PPE)</h4><ul className="text-xs text-amber-900 space-y-1">{selectedTask.diyInfo.safety?.map((s, i) => <li key={i} className="flex gap-1">▪ {s}</li>)}</ul></div>
                            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg"><h4 className="text-slate-600 font-bold text-xs uppercase mb-2 flex items-center gap-1"><Hammer size={14}/> Tools Needed</h4><ul className="text-xs text-slate-700 space-y-1">{selectedTask.diyInfo.tools?.map((t, i) => <li key={i} className="flex gap-1">▪ {t}</li>)}</ul></div>
                        </div>
                      )}

                      <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl">
                        <div className="flex justify-between items-center mb-3"><h3 className="font-bold text-blue-900 flex items-center gap-2"><Wrench size={20}/> {selectedTask.type === 'issue' ? 'Issue Details' : 'Instructions'}</h3></div>
                        <ul className="space-y-3 mb-4">{selectedTask.diyInfo.steps.map((s, i) => <li key={i} className="text-sm flex gap-3"><span className="bg-white border border-blue-200 text-blue-600 font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs">{i+1}</span> <span className="pt-0.5">{s}</span></li>)}</ul>
                      </div>

                     {/* DISCUSSION */}
                     <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col h-80">
                        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200"><h3 className="font-bold text-slate-800 flex items-center gap-2"><MessageSquare size={18} /> Discussion </h3><span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10}/> Record Kept</span></div>
                        <div className="flex-1 overflow-y-auto mb-4 space-y-3 pr-2 custom-scrollbar">{(selectedTask.comments || []).length === 0 ? <div className="h-full flex flex-col items-center justify-center text-slate-400 italic"><MessageSquare size={32} className="mb-2 opacity-20"/><p className="text-xs">No messages yet.</p></div> : selectedTask.comments.map((comment, idx) => { if (comment.isSystem) { return (<div key={idx} className="flex justify-center my-2"><span className="text-[10px] bg-slate-200 text-slate-500 px-2 py-1 rounded-full font-medium">{comment.text} • {comment.time}</span></div>); } const isMe = comment.role === viewMode; return (<div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}><div className={`flex items-end gap-2 max-w-[85%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}><div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${isMe ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`}>{comment.user.charAt(0)}</div><div className={`rounded-2xl px-3 py-2 text-sm ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}><p className="font-bold text-[10px] mb-0.5 opacity-80">{comment.user} <span className="font-normal opacity-70">({comment.role})</span></p><p>{comment.text}</p></div></div><span className="text-[10px] text-slate-400 mt-1 mx-9">{comment.time}</span></div>); })}<div ref={chatEndRef} /></div>
                        <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-slate-200"><input type="text" placeholder="Type a message..." className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} /><button type="submit" className="bg-slate-900 text-white p-2 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50" disabled={!newMessage.trim()}><Send size={16} /></button></form>
                     </div>

                     {/* Completion Flow */}
                     {(viewMode === 'technician' || viewMode === 'tenant' || viewMode === 'owner' || viewMode === 'contractor') && selectedTask.status !== 'completed' && (
                        <div className="border-t border-slate-200 pt-6">
                           {!isCompletingTask ? (
                              <button onClick={() => setIsCompletingTask(true)} className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow flex items-center justify-center gap-2"><CheckSquare size={20}/> Mark as Completed</button>
                           ) : (
                              <div className="bg-green-50 border border-green-200 p-4 rounded-xl animate-in fade-in slide-in-from-bottom-2">
                                 <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2"><Camera size={18}/> Proof of Work</h4>
                                 <p className="text-xs text-green-700 mb-4">Please upload a photo of the completed task to verify.</p>
                                 <div className="flex gap-4 items-start">
                                    <label className="w-24 h-24 bg-white border-2 border-dashed border-green-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-green-500 overflow-hidden relative">{completionImage ? <img src={completionImage} alt="Proof" className="w-full h-full object-cover" /> : <div className="text-center"><Upload size={20} className="mx-auto text-green-400"/><span className="text-[10px] text-green-600">Upload</span></div>}<input type="file" className="hidden" accept="image/*" onChange={handleTaskImageUpload} /></label>
                                    <div className="flex-1 space-y-2"><button onClick={handleCompleteTask} className="w-full py-2 bg-green-600 text-white rounded-lg font-medium text-sm">Submit & Close Ticket</button><button onClick={() => setIsCompletingTask(false)} className="w-full py-2 text-slate-500 text-xs hover:underline">Cancel</button></div>
                                 </div>
                              </div>
                           )}
                        </div>
                     )}
                  </div>

                  <div className="space-y-4">
                     {/* REVIEWS SECTION */}
                     {selectedTask.status === 'completed' && (
                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
                            <h3 className="font-bold text-yellow-800 flex items-center gap-2 mb-4"><Star size={16}/> Job Reviews</h3>
                            {(() => {
                                const myReviewKey = viewMode === 'owner' ? 'owner' : 'assignee';
                                const otherReviewKey = viewMode === 'owner' ? 'assignee' : 'owner';
                                const myReview = selectedTask.reviews?.[myReviewKey];
                                const otherReview = selectedTask.reviews?.[otherReviewKey];
                                const isLocked = otherReview && !myReview;

                                return (
                                    <div className="space-y-3">
                                        {myReview ? (
                                            <div className="bg-white p-3 rounded border border-yellow-100"><p className="text-xs text-slate-400 mb-1">You Rated</p><div className="flex gap-1 mb-1">{[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < myReview.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />)}</div><p className="text-sm italic">"{myReview.comment}"</p></div>
                                        ) : (<button onClick={() => setShowReviewModal(true)} className="w-full py-2 bg-blue-600 text-white text-sm font-bold rounded hover:bg-blue-700">Write Review</button>)}

                                        {otherReview ? (
                                            isLocked ? (
                                                <div className="bg-white p-3 rounded border border-red-200 relative overflow-hidden group">
                                                    <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] flex flex-col items-center justify-center z-10"><Lock className="text-slate-400 mb-1" size={20} /><p className="text-xs font-bold text-slate-600">Review Locked</p><p className="text-[10px] text-slate-500">Submit yours to reveal</p></div>
                                                    <p className="text-xs text-slate-400 mb-1">They Rated</p><div className="flex gap-1 mb-1 opacity-20"><Star size={12} /> <Star size={12} /> <Star size={12} /></div><p className="text-sm italic opacity-20">"Lorem ipsum..."</p>
                                                </div>
                                            ) : (
                                                <div className="bg-white p-3 rounded border border-yellow-100"><p className="text-xs text-slate-400 mb-1">They Rated</p><div className="flex gap-1 mb-1">{[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < otherReview.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />)}</div><p className="text-sm italic">"{otherReview.comment}"</p></div>
                                            )
                                        ) : (<p className="text-center text-xs text-slate-400 italic">Waiting for other party to review...</p>)}
                                    </div>
                                );
                            })()}
                        </div>
                     )}

                     {/* Tenant Delegation (Rental Only) */}
                     {currentProperty.type === 'rental' && viewMode === 'owner' && (
                        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl mb-4">
                            <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-2"><User size={16}/> Tenant Delegation</h3>
                            <p className="text-xs text-indigo-700 mb-3">Is this a simple fix? Send these instructions to the tenant.</p>
                            {selectedTask.assignedTo === 'tenant' ? (
                                <div className="text-center p-2 bg-indigo-100 rounded text-indigo-700 text-sm font-bold flex items-center justify-center gap-2"><CheckCircle size={14}/> Sent to Tenant</div>
                            ) : (
                                <button onClick={handleDelegateToTenant} className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center justify-center gap-2 transition-colors"><Send size={14}/> Send to Tenant</button>
                            )}
                        </div>
                     )}

                     {isEnterprise && viewMode === 'owner' && (
                        <div className="bg-purple-50 border border-purple-100 p-4 rounded-xl">
                           <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-3"><Briefcase size={16}/> Dispatch</h3>
                           <div className="flex gap-2">
                              <select className="flex-1 border border-purple-200 rounded p-2 text-sm bg-white" onChange={(e) => handleAssignTask(e.target.value)} value={selectedTask.assignedTo.startsWith('staff') ? selectedTask.assignedTo.split('-')[1] : ''}>
                                 <option value="">Select Staff...</option>
                                 {staff.map(s => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
                              </select>
                           </div>
                        </div>
                     )}

                     {/* Contractor Hiring Section (Owner View) */}
                     {viewMode === 'owner' && (
                        <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl">
                            <h3 className="font-bold text-orange-800 flex items-center gap-2 mb-3"><Truck size={16}/> Hire Contractor</h3>
                            <p className="text-2xl font-bold text-slate-800 mb-3">{selectedTask.proInfo.avgCost}</p>
                            <div className="space-y-2">
                                {contractors.map(c => (
                                    <div key={c.id} className="bg-white p-3 rounded border text-sm">
                                        <div className="flex justify-between items-center mb-2"><span className="font-bold">{c.name}</span><span className="text-xs text-orange-600 flex items-center gap-1">★ {c.rating} <span className="text-slate-400">({c.jobs})</span></span></div>
                                        {selectedTask.bidRequested === c.id ? (<div className="text-center text-xs text-green-600 font-bold bg-green-50 py-1 rounded">Request Sent</div>) : selectedTask.assignedTo === `contractor-${c.id}` ? (<div className="text-center text-xs text-white font-bold bg-green-600 py-1 rounded">Hired</div>) : (<button onClick={() => handleSendJobRequest(c.id)} className="w-full text-xs bg-orange-100 text-orange-700 font-bold py-1.5 rounded hover:bg-orange-200">Send Job Request</button>)}
                                    </div>
                                ))}
                            </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}

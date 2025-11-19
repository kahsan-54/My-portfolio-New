import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutGrid, 
  Layers, 
  User, 
  MessageSquare, 
  ArrowUpRight, 
  Command, 
  MoreHorizontal, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail,
  MoveRight,
  Box,
  Lock,
  Plus,
  Trash2,
  Save,
  Image as ImageIcon,
  Type,
  X,
  LogOut,
  ChevronLeft,
  Upload,
  FileText,
  Briefcase,
  Globe
} from 'lucide-react';

// --- Initial Data for Projects ---
const initialProjects = [
  {
    id: 1,
    title: "FinFlow Dashboard",
    category: "Fintech • Web App",
    year: "2024",
    description: "A comprehensive financial analytics platform designed for high-frequency traders. Focus on data visualization and latency reduction.",
    stats: ["+45% User Retention", "200ms Load Time"],
    color: "bg-blue-600",
    thumbnail: null,
    content: [
      { type: 'heading', value: 'The Challenge' },
      { type: 'text', value: 'Traders needed a way to visualize complex datasets in real-time without latency. The existing solutions were clunky and slow.' },
      { type: 'heading', value: 'The Solution' },
      { type: 'text', value: 'We built a WebSocket-based architecture that updates the UI in under 20ms.' }
    ]
  },
  {
    id: 2,
    title: "Aura Health",
    category: "Mobile • Wellness",
    year: "2023",
    description: "Meditation and sleep tracking application with a focus on haptic feedback and calming chromatic visuals.",
    stats: ["2M+ Downloads", "Best of 2023"],
    color: "bg-emerald-500",
    thumbnail: null,
    content: []
  },
  {
    id: 3,
    title: "NeoBank Identity",
    category: "Branding • System",
    year: "2023",
    description: "Complete design system and component library for a digital-first banking startup. Built for scalability across 4 platforms.",
    stats: ["400+ Components", "Dark Mode First"],
    color: "bg-purple-600",
    thumbnail: null,
    content: []
  },
  {
    id: 4,
    title: "Urban Go",
    category: "MaaS • Public Transport",
    year: "2022",
    description: "Mobility as a Service app integrating subway, bus, and ride-share into a single payment ecosystem.",
    stats: ["Smart Routing", "NFC Payment"],
    color: "bg-orange-500",
    thumbnail: null,
    content: []
  }
];

// --- Initial Data for Site Content (Home, About, Contact) ---
const initialSiteContent = {
  home: {
    heading: "DIGITAL \nARCHITECT.",
    subtext: "Crafting intuitive digital ecosystems that bridge the gap between complex logic and human emotion.",
    stats: [
      { value: "5+", label: "Years Exp." },
      { value: "32", label: "Projects" },
      { value: "12", label: "Awards" },
      { value: "Hire Me", label: "", isAction: true }
    ]
  },
  about: {
    title: "THE ARCHITECT",
    bio: "I'm a product designer obsessed with complexity. I believe that the best interfaces are the ones you don't notice—where the friction between intent and action is reduced to zero.\n\nWith a background in computer science and fine arts, I bridge the technical and the aesthetic. My approach is systemic: I don't just design screens; I design languages.",
    stack: ["Figma", "React", "Protopie", "Spline 3D", "Tailwind", "After Effects"],
    experience: [
      { role: "Senior Product Designer", company: "TechFlow", period: "2022 - Present", id: 1 },
      { role: "UI/UX Designer", company: "Studio M", period: "2020 - 2022", id: 2 },
      { role: "Frontend Developer", company: "Freelance", period: "2018 - 2020", id: 3 },
    ]
  },
  contact: {
    heading: "LET'S BUILD\nSOMETHING.",
    subtext: "Currently available for freelance projects and open to full-time leadership roles.",
    email: "hello@alex.dsgn",
    linkedin: "/in/alexdsgn"
  }
};

const navItems = [
  { id: 'home', label: 'Dashboard', icon: LayoutGrid },
  { id: 'work', label: 'Projects', icon: Layers },
  { id: 'about', label: 'Profile', icon: User },
  { id: 'contact', label: 'Connect', icon: MessageSquare },
];

// --- Interactive Background Component ---
const InteractiveNav = ({ children, className, contentClassName }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden bg-white transition-colors duration-500 ${className}`}
    >
      {/* Gradient Layer */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-100"
        style={{
          background: `
            radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), transparent 40%),
            radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.1), transparent 40%)
          `
        }}
      />
      
      {/* Content Layer */}
      <div className={`relative z-10 h-full ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Data State
  const [projects, setProjects] = useState(initialProjects);
  const [siteContent, setSiteContent] = useState(initialSiteContent);

  // Auth & Admin State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [isPinError, setIsPinError] = useState(false);
  const [adminSection, setAdminSection] = useState('projects');
  const [editingProject, setEditingProject] = useState(null); 

  // Load data
  useEffect(() => {
    const savedProjects = localStorage.getItem('alex_dsgn_projects');
    const savedContent = localStorage.getItem('alex_dsgn_content');
    
    if (savedProjects) setProjects(JSON.parse(savedProjects));
    if (savedContent) setSiteContent(JSON.parse(savedContent));
    
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('alex_dsgn_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('alex_dsgn_content', JSON.stringify(siteContent));
  }, [siteContent]);

  useEffect(() => {
    if (activeView !== 'work') {
      setSelectedProject(null);
    }
  }, [activeView]);

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === '7043') {
      setIsAuthenticated(true);
      setActiveView('admin');
      setPinInput('');
      setIsPinError(false);
    } else {
      setIsPinError(true);
      setPinInput('');
      setTimeout(() => setIsPinError(false), 1000);
    }
  };

  const handleViewProject = (project) => {
    setSelectedProject(project);
    setActiveView('work');
    const mainContainer = document.querySelector('main');
    if (mainContainer) mainContainer.scrollTop = 0;
  };

  const NavItem = ({ id, label, icon: Icon, index }) => (
    <button
      onClick={() => setActiveView(id)}
      style={{ 
        animation: `slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
        animationDelay: `${index * 100}ms`,
        opacity: 0 
      }}
      className={`flex items-center gap-3 p-4 w-full transition-all duration-300 group rounded-xl ${
        activeView === id 
          ? 'bg-black/5 text-black font-bold shadow-sm' 
          : 'text-gray-400 hover:bg-gray-50 hover:text-black'
      }`}
    >
      <Icon size={20} strokeWidth={activeView === id ? 2.5 : 2} />
      <span className="font-medium tracking-tight">{label}</span>
      {activeView === id && (
        <div className="ml-auto w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
      )}
    </button>
  );

  // --- ADMIN EDITORS ---
  // (Editors kept same logic but ensuring responsive padding)

  const HomeEditor = () => (
    <div className="space-y-8 max-w-3xl w-full">
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Main Heading</label>
           <textarea 
             value={siteContent.home.heading}
             onChange={(e) => setSiteContent({...siteContent, home: {...siteContent.home, heading: e.target.value}})}
             className="w-full text-2xl md:text-4xl font-bold border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent h-32 resize-none"
           />
        </div>
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Subtext</label>
           <textarea 
             value={siteContent.home.subtext}
             onChange={(e) => setSiteContent({...siteContent, home: {...siteContent.home, subtext: e.target.value}})}
             className="w-full text-base md:text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent h-24 resize-none"
           />
        </div>
      </div>

      <h3 className="font-bold text-xl">Stats Grid</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {siteContent.home.stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100">
            <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Slot {idx + 1}</label>
            <input 
               value={stat.value}
               onChange={(e) => {
                 const newStats = [...siteContent.home.stats];
                 newStats[idx].value = e.target.value;
                 setSiteContent({...siteContent, home: {...siteContent.home, stats: newStats}});
               }}
               className="w-full text-2xl font-bold border-b border-gray-200 mb-2 focus:border-black outline-none"
               placeholder="Value"
            />
            {!stat.isAction && (
              <input 
                 value={stat.label}
                 onChange={(e) => {
                   const newStats = [...siteContent.home.stats];
                   newStats[idx].label = e.target.value;
                   setSiteContent({...siteContent, home: {...siteContent.home, stats: newStats}});
                 }}
                 className="w-full text-sm font-mono text-gray-500 border-b border-gray-200 focus:border-black outline-none"
                 placeholder="Label"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const AboutEditor = () => (
    <div className="space-y-8 max-w-3xl w-full">
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Page Title</label>
           <input 
             value={siteContent.about.title}
             onChange={(e) => setSiteContent({...siteContent, about: {...siteContent.about, title: e.target.value}})}
             className="w-full text-2xl md:text-4xl font-bold border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent"
           />
        </div>
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Bio / Intro</label>
           <textarea 
             value={siteContent.about.bio}
             onChange={(e) => setSiteContent({...siteContent, about: {...siteContent.about, bio: e.target.value}})}
             className="w-full text-base md:text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent h-48 resize-none"
           />
        </div>
      </div>
      {/* ... Rest of About Editor kept similar but wrapped in responsive containers ... */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
         {/* Tech Stack & Timeline logic same as before */}
         <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Tech Stack</h3>
          <button 
            onClick={() => {
               const newItem = prompt("New Tool/Skill:");
               if(newItem) setSiteContent({...siteContent, about: {...siteContent.about, stack: [...siteContent.about.stack, newItem]}});
            }}
            className="text-sm bg-black text-white px-3 py-1 rounded-full flex items-center gap-1"
          >
            <Plus size={12} /> Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
           {siteContent.about.stack.map((tool, idx) => (
             <span key={idx} className="px-4 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 border border-gray-100 flex items-center gap-2 group">
               {tool}
               <button 
                 onClick={() => {
                    const newStack = siteContent.about.stack.filter((_, i) => i !== idx);
                    setSiteContent({...siteContent, about: {...siteContent.about, stack: newStack}});
                 }}
                 className="text-red-400 opacity-100 md:opacity-0 group-hover:opacity-100 hover:text-red-600"
               ><X size={12} /></button>
             </span>
           ))}
        </div>
      </div>
      
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        {/* Timeline Editor */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Experience Timeline</h3>
          <button 
            onClick={() => {
               const newExp = { role: "New Role", company: "Company", period: "Year - Year", id: Date.now() };
               setSiteContent({...siteContent, about: {...siteContent.about, experience: [newExp, ...siteContent.about.experience]}});
            }}
            className="text-sm bg-black text-white px-3 py-1 rounded-full flex items-center gap-1"
          >
            <Plus size={12} /> Add Role
          </button>
        </div>
        {siteContent.about.experience.map((job, idx) => (
          <div key={job.id} className="flex flex-col gap-2 border-b border-gray-100 pb-4 last:border-0">
             <div className="flex justify-between">
                <input 
                   value={job.role}
                   onChange={(e) => {
                     const newExp = [...siteContent.about.experience];
                     newExp[idx].role = e.target.value;
                     setSiteContent({...siteContent, about: {...siteContent.about, experience: newExp}});
                   }}
                   className="font-bold text-base md:text-lg bg-transparent focus:bg-gray-50 outline-none rounded px-1 w-full"
                />
                <button 
                  onClick={() => {
                     const newExp = siteContent.about.experience.filter((_, i) => i !== idx);
                     setSiteContent({...siteContent, about: {...siteContent.about, experience: newExp}});
                  }}
                  className="text-red-400 hover:text-red-600"
                ><Trash2 size={16} /></button>
             </div>
             <div className="flex flex-col sm:flex-row sm:gap-4 gap-1">
               <input 
                   value={job.company}
                   onChange={(e) => {
                     const newExp = [...siteContent.about.experience];
                     newExp[idx].company = e.target.value;
                     setSiteContent({...siteContent, about: {...siteContent.about, experience: newExp}});
                   }}
                   className="text-gray-500 bg-transparent focus:bg-gray-50 outline-none rounded px-1"
                />
                <input 
                   value={job.period}
                   onChange={(e) => {
                     const newExp = [...siteContent.about.experience];
                     newExp[idx].period = e.target.value;
                     setSiteContent({...siteContent, about: {...siteContent.about, experience: newExp}});
                   }}
                   className="text-gray-400 font-mono text-sm bg-transparent focus:bg-gray-50 outline-none rounded px-1 sm:text-right"
                />
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ContactEditor = () => (
    <div className="space-y-8 max-w-3xl w-full">
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Main Heading</label>
           <textarea 
             value={siteContent.contact.heading}
             onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, heading: e.target.value}})}
             className="w-full text-3xl md:text-4xl font-bold border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent h-32 resize-none"
           />
        </div>
        <div>
           <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Subtext</label>
           <textarea 
             value={siteContent.contact.subtext}
             onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, subtext: e.target.value}})}
             className="w-full text-base md:text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent h-24 resize-none"
           />
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
        <h3 className="font-bold text-lg">Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Email Address</label>
            <input 
               value={siteContent.contact.email}
               onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, email: e.target.value}})}
               className="w-full text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-gray-400 mb-2">LinkedIn URL/Handle</label>
            <input 
               value={siteContent.contact.linkedin}
               onChange={(e) => setSiteContent({...siteContent, contact: {...siteContent.contact, linkedin: e.target.value}})}
               className="w-full text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const ProjectEditor = ({ project, onSave, onCancel }) => {
    const [formData, setFormData] = useState(project || {
      id: Date.now(),
      title: '',
      category: '',
      year: new Date().getFullYear().toString(),
      description: '',
      stats: [],
      color: 'bg-gray-800',
      thumbnail: null,
      content: []
    });

    const handleStatAdd = () => {
      const stat = prompt("Enter new stat (e.g., '+20% Growth')");
      if (stat) setFormData({ ...formData, stats: [...formData.stats, stat] });
    };

    const handleContentAdd = (type) => {
      setFormData({
        ...formData,
        content: [...(formData.content || []), { type, value: '', id: Date.now() }]
      });
    };

    const updateContent = (index, value) => {
      const newContent = [...formData.content];
      newContent[index].value = value;
      setFormData({ ...formData, content: newContent });
    };

    const removeContent = (index) => {
      const newContent = formData.content.filter((_, i) => i !== index);
      setFormData({ ...formData, content: newContent });
    };

    const handleImageUpload = (e, index) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          updateContent(index, reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleThumbnailUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData({ ...formData, thumbnail: reader.result });
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="animate-in slide-in-from-bottom-10 duration-500 pb-32 md:pb-20">
        <div className="flex items-center justify-between mb-8 sticky top-0 bg-gray-50/90 backdrop-blur p-4 z-10 border-b border-gray-200 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex items-center gap-4">
            <button onClick={onCancel} className="p-2 hover:bg-gray-200 rounded-full"><ChevronLeft/></button>
            <h2 className="text-xl md:text-2xl font-bold">Editor</h2>
          </div>
          <button 
            onClick={() => onSave(formData)}
            className="bg-black text-white px-4 md:px-6 py-2 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 text-sm md:text-base"
          >
            <Save size={16} /> <span className="hidden sm:inline">Save Project</span><span className="sm:hidden">Save</span>
          </button>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {/* Meta Data */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
             
             {/* Cover Image Uploader */}
             <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Cover Image / Thumbnail</label>
                {formData.thumbnail ? (
                  <div className="relative w-full h-40 md:h-64 rounded-xl overflow-hidden group/image border border-gray-200">
                    <img src={formData.thumbnail} alt="Cover" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setFormData({...formData, thumbnail: null})}
                      className="absolute top-2 right-2 bg-white text-red-500 p-2 rounded-full shadow-md opacity-100 md:opacity-0 group-hover/image:opacity-100 transition-opacity hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 md:h-40 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-black transition-all">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-gray-400" />
                        <p className="text-sm text-gray-500 font-medium">Upload Cover</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleThumbnailUpload} />
                  </label>
                )}
             </div>

             <div>
               <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Project Title</label>
               <input 
                 value={formData.title}
                 onChange={e => setFormData({...formData, title: e.target.value})}
                 className="w-full text-2xl md:text-4xl font-bold border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent placeholder-gray-200"
                 placeholder="Enter title..."
               />
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Category</label>
                  <input 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent"
                    placeholder="e.g. Fintech • Mobile"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Year</label>
                  <input 
                    value={formData.year}
                    onChange={e => setFormData({...formData, year: e.target.value})}
                    className="w-full text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent"
                  />
                </div>
             </div>
             <div>
               <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Short Description</label>
               <textarea 
                 value={formData.description}
                 onChange={e => setFormData({...formData, description: e.target.value})}
                 className="w-full text-lg border-b border-gray-200 focus:border-black outline-none py-2 bg-transparent resize-none h-24"
                 placeholder="Brief overview..."
               />
             </div>
             <div>
               <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Key Stats</label>
               <div className="flex flex-wrap gap-2">
                 {formData.stats.map((stat, i) => (
                   <span key={i} className="bg-gray-100 px-3 py-1 rounded-md text-sm flex items-center gap-2">
                     {stat} 
                     <button onClick={() => setFormData({...formData, stats: formData.stats.filter((_,idx) => idx!==i)})}><X size={12}/></button>
                   </span>
                 ))}
                 <button onClick={handleStatAdd} className="border border-dashed border-gray-300 px-3 py-1 rounded-md text-sm hover:border-black hover:bg-gray-50 transition-colors flex items-center gap-1">
                   <Plus size={12} /> Add Stat
                 </button>
               </div>
             </div>
          </div>

          {/* Content Blocks */}
          <div className="space-y-4">
             <h3 className="text-xs font-mono uppercase text-gray-400 ml-2">Content Blocks</h3>
             {formData.content?.map((block, idx) => (
               <div key={block.id || idx} className="group relative bg-white p-6 rounded-2xl border border-gray-100 hover:border-gray-300 transition-colors">
                 <div className="absolute -right-3 -top-3 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                   <button onClick={() => removeContent(idx)} className="bg-red-50 text-red-500 p-2 rounded-full shadow-sm hover:bg-red-100"><Trash2 size={14}/></button>
                 </div>

                 {block.type === 'heading' && (
                   <input 
                     value={block.value}
                     onChange={e => updateContent(idx, e.target.value)}
                     className="w-full text-xl md:text-2xl font-bold outline-none placeholder-gray-300"
                     placeholder="Heading..."
                   />
                 )}
                 {block.type === 'text' && (
                   <textarea 
                     value={block.value}
                     onChange={e => updateContent(idx, e.target.value)}
                     className="w-full text-base md:text-lg leading-relaxed outline-none resize-none h-auto min-h-[100px] placeholder-gray-300"
                     placeholder="Paragraph text..."
                   />
                 )}
                 {block.type === 'image' && (
                   <div className="w-full">
                     {block.value ? (
                       <div className="relative rounded-lg overflow-hidden border border-gray-100">
                         <img src={block.value} alt="Upload" className="w-full h-48 md:h-64 object-cover" />
                         <button 
                           onClick={() => updateContent(idx, '')}
                           className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded"
                         >
                           <X size={14} />
                         </button>
                       </div>
                     ) : (
                       <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-200 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                         <div className="flex flex-col items-center justify-center pt-5 pb-6">
                             <ImageIcon className="w-8 h-8 mb-2 text-gray-400" />
                             <p className="text-sm text-gray-500">Add Image</p>
                         </div>
                         <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, idx)} />
                       </label>
                     )}
                   </div>
                 )}
               </div>
             ))}
          </div>

          {/* Add Block Toolbar */}
          <div className="flex justify-center gap-2 md:gap-4 py-8 sticky bottom-20 md:bottom-4">
            <button onClick={() => handleContentAdd('text')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 hover:border-black hover:-translate-y-1 transition-all text-sm md:text-base">
              <Type size={16} /> Text
            </button>
            <button onClick={() => handleContentAdd('heading')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 hover:border-black hover:-translate-y-1 transition-all text-sm md:text-base">
              <span className="font-bold text-lg leading-none">H</span> Heading
            </button>
            <button onClick={() => handleContentAdd('image')} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 hover:border-black hover:-translate-y-1 transition-all text-sm md:text-base">
              <ImageIcon size={16} /> Image
            </button>
          </div>
        </div>
      </div>
    );
  };

  // --- Main Render ---

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-white">
        <div className="animate-spin mb-4">
          <Box size={48} />
        </div>
        <div className="font-mono text-sm tracking-widest uppercase animate-pulse">Loading OS...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-gray-50 font-sans selection:bg-black selection:text-white overflow-hidden">
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>

      {/* Sidebar Navigation (Desktop) */}
      <InteractiveNav 
        className="hidden md:flex flex-col w-64 border-r-2 border-gray-100 h-full flex-shrink-0 z-20"
        contentClassName="flex flex-col h-full justify-between"
      >
        <div>
          <div className="p-8 border-b border-gray-100/50">
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-lg mb-4 shadow-xl shadow-gray-200 animate-in fade-in zoom-in duration-500">
              <Command size={20} />
            </div>
            <h1 className="font-bold text-xl tracking-tighter opacity-0 animate-[fadeIn_0.5s_0.2s_forwards]">ALEX.DSGN</h1>
            <p className="text-xs text-gray-400 mt-1 font-mono opacity-0 animate-[fadeIn_0.5s_0.3s_forwards]">v2.4.0</p>
          </div>
          <nav className="flex flex-col p-4 gap-1">
            {navItems.map((item, idx) => (
              <NavItem key={item.id} {...item} index={idx} />
            ))}
          </nav>
        </div>
        
        <div className="p-6 border-t border-gray-100/50">
          <div className="flex gap-4 justify-center mb-6">
            <Github size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Twitter size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Linkedin size={18} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
          </div>
          <div className="flex justify-center">
            <button 
              onClick={() => activeView === 'admin' ? setActiveView('home') : setActiveView('admin')}
              className={`w-full flex items-center justify-center gap-2 p-2 rounded-lg transition-colors text-xs font-medium uppercase tracking-wider ${activeView === 'admin' ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-black hover:bg-gray-50'}`}
            >
              {activeView === 'admin' ? <><LogOut size={14} /> Logout</> : <><Lock size={14} /> Admin</>}
            </button>
          </div>
        </div>
      </InteractiveNav>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto bg-gray-50 relative scroll-smooth">
        
        {/* Mobile Header */}
        <div className="md:hidden p-6 bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100 flex justify-between items-center">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded">
                <Command size={16} />
             </div>
             <span className="font-bold tracking-tighter">ALEX.DSGN</span>
           </div>
           <button 
              onClick={() => activeView === 'admin' ? setActiveView('home') : setActiveView('admin')}
              className={`${activeView === 'admin' ? 'text-red-500' : 'text-black hover:text-gray-600'}`}
           >
              {activeView === 'admin' ? <LogOut size={20}/> : <Lock size={20}/>}
           </button>
        </div>

        <div className="max-w-6xl mx-auto p-6 md:p-12 lg:p-20 pb-32 md:pb-20 h-full">
          
          {/* PIN ENTRY SCREEN */}
          {activeView === 'admin' && !isAuthenticated && (
            <div className="h-[60vh] flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
               <div className={`bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md text-center ${isPinError ? 'shake border-red-200' : ''}`}>
                  <div className="w-16 h-16 bg-black text-white rounded-2xl mx-auto mb-6 flex items-center justify-center">
                    <Lock size={32} />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Control Center</h2>
                  <p className="text-gray-500 mb-8">Restricted access. Enter security PIN.</p>
                  
                  <form onSubmit={handlePinSubmit}>
                    <input 
                      type="password" 
                      maxLength={4}
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      className="w-full text-center text-4xl font-mono tracking-[1em] border-b-2 border-gray-200 focus:border-black outline-none py-4 mb-8 bg-transparent transition-colors"
                      placeholder="••••"
                      autoFocus
                    />
                    <button type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-900 transition-colors">
                      Authenticate
                    </button>
                  </form>
               </div>
            </div>
          )}

          {/* ADMIN DASHBOARD */}
          {activeView === 'admin' && isAuthenticated && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {!editingProject ? (
                // Main Dashboard View
                <>
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 md:mb-12 border-b border-gray-200 pb-8 gap-6">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-2">CMS DASHBOARD</h2>
                      <p className="text-gray-500">Manage portfolio content.</p>
                    </div>
                    
                    {/* CMS Navigation */}
                    <div className="flex flex-wrap gap-2 bg-gray-100 p-1 rounded-xl self-start">
                      {['projects', 'home', 'about', 'contact'].map(section => (
                        <button
                          key={section}
                          onClick={() => setAdminSection(section)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${adminSection === section ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
                        >
                          {section}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CMS Content Switching */}
                  
                  {adminSection === 'projects' && (
                    <div>
                      <div className="flex justify-end mb-6">
                         <button 
                           onClick={() => setEditingProject({})}
                           className="bg-black text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
                         >
                           <Plus size={18} /> <span className="hidden sm:inline">New Project</span>
                         </button>
                      </div>
                      <div className="grid gap-4">
                        {projects.map(p => (
                          <div key={p.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:shadow-md transition-shadow group gap-4">
                            <div className="flex items-center gap-4 w-full sm:w-auto">
                              <div className={`w-12 h-12 rounded-lg ${p.color || 'bg-gray-800'} flex-shrink-0 overflow-hidden relative`}>
                                {p.thumbnail && <img src={p.thumbnail} alt="" className="w-full h-full object-cover" />}
                              </div>
                              <div>
                                <h3 className="font-bold text-lg">{p.title}</h3>
                                <p className="text-sm text-gray-400">{p.category}</p>
                              </div>
                            </div>
                            <div className="flex gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity self-end sm:self-auto">
                                <button 
                                  onClick={() => setEditingProject(p)}
                                  className="px-4 py-2 bg-gray-100 rounded-lg font-medium text-sm hover:bg-black hover:text-white transition-colors"
                                >
                                  Edit
                                </button>
                                <button 
                                  onClick={() => {
                                    if(confirm('Delete project?')) {
                                      setProjects(projects.filter(proj => proj.id !== p.id));
                                    }
                                  }}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                >
                                  <Trash2 size={18} />
                                </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {adminSection === 'home' && <HomeEditor />}
                  {adminSection === 'about' && <AboutEditor />}
                  {adminSection === 'contact' && <ContactEditor />}

                </>
              ) : (
                // Project Edit View
                <ProjectEditor 
                  project={editingProject.id ? editingProject : null}
                  onCancel={() => setEditingProject(null)}
                  onSave={(newProjectData) => {
                    if (newProjectData.id && projects.find(p => p.id === newProjectData.id)) {
                      setProjects(projects.map(p => p.id === newProjectData.id ? newProjectData : p));
                    } else {
                      setProjects([newProjectData, ...projects]);
                    }
                    setEditingProject(null);
                  }}
                />
              )}
            </div>
          )}

          {/* HOME VIEW */}
          {activeView === 'home' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
              <header className="mb-12 md:mb-20">
                <h2 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 md:mb-8 text-black whitespace-pre-line">
                  {siteContent.home.heading}
                </h2>
                <p className="text-lg md:text-2xl text-gray-500 max-w-2xl font-light leading-relaxed">
                  {siteContent.home.subtext}
                </p>
                <div className="flex gap-4 mt-8">
                  <button onClick={() => setActiveView('work')} className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-medium hover:scale-105 transition-transform flex items-center gap-2 text-sm md:text-base">
                    View Case Studies <MoveRight size={18} />
                  </button>
                </div>
              </header>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                 {siteContent.home.stats.map((stat, idx) => (
                   <div 
                     key={idx} 
                     onClick={stat.isAction ? () => setActiveView('contact') : undefined}
                     className={`${stat.isAction ? 'bg-black text-white hover:bg-gray-900 cursor-pointer flex flex-col justify-center items-center' : 'bg-white hover:shadow-md'} p-4 md:p-6 rounded-3xl border border-gray-100 shadow-sm transition-all aspect-square sm:aspect-auto flex flex-col justify-center`}
                   >
                      {stat.isAction ? (
                        <span className="font-medium text-lg md:text-xl">{stat.value}</span>
                      ) : (
                        <>
                          <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                          <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-mono">{stat.label}</div>
                        </>
                      )}
                   </div>
                 ))}
              </div>

              {/* Recent Work Section */}
              <div className="mt-20">
                <div className="flex justify-between items-end mb-8">
                   <h3 className="text-xl md:text-2xl font-bold tracking-tight">Recent Work</h3>
                   <button onClick={() => setActiveView('work')} className="text-sm font-mono border-b border-black pb-1">VIEW ALL</button>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {projects.slice(0, 2).map(project => (
                    <div key={project.id} className="group cursor-pointer" onClick={() => handleViewProject(project)}>
                      <div className={`aspect-[4/3] ${project.color} rounded-2xl mb-6 relative overflow-hidden`}>
                         {project.thumbnail ? (
                           <img src={project.thumbnail} alt="" className="w-full h-full object-cover" />
                         ) : (
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                         )}
                         <ArrowUpRight className="absolute top-6 right-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0" size={32} />
                      </div>
                      <h4 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{project.title}</h4>
                      <p className="text-sm md:text-base text-gray-500">{project.category}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* WORK VIEW (Combined List and Detail) */}
          {activeView === 'work' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {selectedProject ? (
                // DETAIL VIEW
                <div className="animate-in slide-in-from-bottom-8 duration-500">
                   <button 
                     onClick={() => setSelectedProject(null)}
                     className="mb-8 flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
                   >
                     <ChevronLeft size={20} /> Back to Work
                   </button>

                   <div className={`w-full aspect-square sm:aspect-video md:aspect-[21/9] ${selectedProject.color} rounded-3xl mb-12 overflow-hidden relative`}>
                      {selectedProject.thumbnail ? (
                        <img src={selectedProject.thumbnail} alt="" className="w-full h-full object-cover" />
                      ) : (
                         <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white/30 font-bold text-6xl tracking-widest">{selectedProject.title.split(' ')[0]}</span>
                         </div>
                      )}
                   </div>

                   <div className="flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-12">
                      <div className="md:col-span-4">
                         <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-[1]">{selectedProject.title}</h1>
                         <div className="flex flex-col gap-4 text-gray-500 font-mono text-sm uppercase mb-8">
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                              <span>Category</span>
                              <span className="text-black">{selectedProject.category}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                              <span>Year</span>
                              <span className="text-black">{selectedProject.year}</span>
                            </div>
                         </div>
                         <div className="flex gap-2 flex-wrap">
                            {selectedProject.stats.map((stat, i) => (
                               <span key={i} className="px-3 py-1 bg-gray-100 rounded-md text-sm font-medium">{stat}</span>
                            ))}
                         </div>
                      </div>
                      
                      <div className="md:col-span-8">
                         <p className="text-xl md:text-2xl leading-relaxed text-gray-800 mb-12 font-light">
                            {selectedProject.description}
                         </p>

                         <div className="space-y-8 md:space-y-12">
                            {selectedProject.content && selectedProject.content.map((block, i) => {
                               if (block.type === 'heading' && block.value) return <h3 key={i} className="text-2xl md:text-3xl font-bold mt-12">{block.value}</h3>;
                               if (block.type === 'text' && block.value) return <p key={i} className="text-lg md:text-xl text-gray-600 leading-relaxed">{block.value}</p>;
                               if (block.type === 'image' && block.value) return <img key={i} src={block.value} alt="Project Detail" className="rounded-2xl w-full shadow-sm border border-gray-100" />;
                               return null;
                            })}
                         </div>
                      </div>
                   </div>
                </div>
              ) : (
                // LIST VIEW
                <>
                  <div className="mb-12 border-b border-gray-200 pb-8">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">SELECTED WORK</h2>
                    <p className="text-gray-500 text-lg md:text-xl">A curation of interfaces, systems, and experiences.</p>
                  </div>
                  
                  <div className="flex flex-col gap-20">
                    {projects.map((project, idx) => (
                      <div 
                        key={project.id} 
                        className="group border-b border-gray-100 pb-20 last:border-0 cursor-pointer"
                        onClick={() => handleViewProject(project)}
                      >
                        <div className="flex flex-col md:grid md:grid-cols-12 gap-8 items-start">
                          <div className={`w-full md:col-span-7 aspect-[4/3] md:aspect-[16/10] ${project.color} rounded-3xl shadow-sm relative overflow-hidden group-hover:shadow-md transition-all duration-500`}>
                             {project.thumbnail ? (
                               <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                             ) : (
                               <>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-white/30 font-bold text-4xl tracking-widest">{project.title.split(' ')[0]}</span>
                                </div>
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                               </>
                             )}
                          </div>
                          
                          <div className="w-full md:col-span-5 flex flex-col justify-center">
                            <div className="flex items-center gap-3 mb-4">
                               <span className="px-3 py-1 rounded-full border border-gray-200 text-xs font-mono uppercase">{project.year}</span>
                               <span className="text-xs font-mono uppercase text-gray-400">{project.category}</span>
                            </div>
                            <h3 className="text-3xl md:text-4xl font-bold mb-6 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                            <p className="text-gray-600 leading-relaxed mb-8 text-base md:text-lg">{project.description}</p>
                            <div className="flex gap-4 mb-8 flex-wrap">
                              {project.stats.map((stat, i) => (
                                <div key={i} className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium">
                                  {stat}
                                </div>
                              ))}
                            </div>
                            <span className="flex items-center gap-2 font-medium border-b border-black self-start pb-1 group-hover:border-blue-600 group-hover:text-blue-600 transition-colors">
                              View Case Study <ArrowUpRight size={16} />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ABOUT VIEW (Dynamic) */}
          {activeView === 'about' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
               <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12">{siteContent.about.title}</h2>
               
               <div className="flex flex-col md:grid md:grid-cols-2 gap-12 mb-20">
                 <div>
                   <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6 whitespace-pre-line">
                     {siteContent.about.bio}
                   </p>
                 </div>
                 <div className="bg-white p-8 rounded-3xl border border-gray-100 h-fit">
                    <h3 className="font-bold mb-6 flex items-center gap-2"><Box size={18}/> Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {siteContent.about.stack.map(tool => (
                        <span key={tool} className="px-4 py-2 bg-gray-50 rounded-lg text-sm text-gray-600 border border-gray-100 hover:border-black transition-colors cursor-default">
                          {tool}
                        </span>
                      ))}
                    </div>
                 </div>
               </div>

               <div>
                 <h3 className="text-2xl font-bold mb-8 border-b border-gray-200 pb-4">Experience</h3>
                 <div className="space-y-8">
                   {siteContent.about.experience.map((job) => (
                     <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between group">
                       <div>
                         <h4 className="text-xl font-bold group-hover:text-blue-600 transition-colors">{job.role}</h4>
                         <p className="text-gray-500">{job.company}</p>
                       </div>
                       <span className="text-gray-400 font-mono mt-2 md:mt-0">{job.period}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          )}

          {/* CONTACT VIEW (Dynamic) */}
          {activeView === 'contact' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col justify-center">
               <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 whitespace-pre-line">{siteContent.contact.heading}</h2>
               <p className="text-xl md:text-2xl text-gray-500 max-w-xl mb-12">
                 {siteContent.contact.subtext}
               </p>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                 <a href={`mailto:${siteContent.contact.email}`} className="flex items-center justify-between p-6 md:p-8 bg-white rounded-2xl border border-gray-200 hover:border-black hover:shadow-lg transition-all group">
                    <div className="flex items-center gap-4">
                      <Mail className="text-gray-400 group-hover:text-black" />
                      <div>
                        <span className="block text-xs text-gray-400 uppercase font-mono">Email</span>
                        <span className="text-lg font-medium break-all">{siteContent.contact.email}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                 </a>
                 
                 <a href="#" className="flex items-center justify-between p-6 md:p-8 bg-white rounded-2xl border border-gray-200 hover:border-[#0077b5] hover:shadow-lg transition-all group">
                    <div className="flex items-center gap-4">
                      <Linkedin className="text-gray-400 group-hover:text-[#0077b5]" />
                      <div>
                        <span className="block text-xs text-gray-400 uppercase font-mono">LinkedIn</span>
                        <span className="text-lg font-medium break-all">{siteContent.contact.linkedin}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                 </a>
               </div>
            </div>
          )}

        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <InteractiveNav 
        className="md:hidden fixed bottom-0 w-full border-t border-gray-100/50 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
        contentClassName="flex justify-around p-2 pb-safe items-center"
      >
        {navItems.map((item, idx) => (
           <button 
             key={item.id} 
             onClick={() => setActiveView(item.id)} 
             style={{ 
               animation: `slideInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
               animationDelay: `${idx * 100}ms`,
               opacity: 0 
             }}
             className={`p-3 rounded-xl flex flex-col items-center gap-1 ${activeView === item.id ? 'text-black' : 'text-gray-400'}`}
           >
             <item.icon size={24} strokeWidth={activeView === item.id ? 2.5 : 2} />
             <span className="text-[10px] font-medium">{item.label}</span>
           </button>
        ))}
      </InteractiveNav>

    </div>
  );
}

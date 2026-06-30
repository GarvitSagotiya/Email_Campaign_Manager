import { useRef, useState, useEffect } from 'react';
import { Plus, Edit2, Copy, Trash2, Code, Layout, X, Save } from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Templates = () => {
  const containerRef = useRef(null);
  const [templates, setTemplates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // NEW STATES FOR THE EDITOR MODAL
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [editorContent, setEditorContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fetchTemplates = async () => {
    try {
      const response = await fetch('http://localhost:9909/api/templates');
      const result = await response.json();
      if (result.success) setTemplates(result.data);
    } catch (err) {
      console.error("Failed to fetch templates", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchTemplates(); }, []);

  const handleCreateTemplate = async () => {
    const templateName = window.prompt("Enter a name for your new template:");
    if (!templateName) return;

    try {
      const response = await fetch('http://localhost:9909/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: templateName, type: 'Drag & Drop', content: '' })
      });
      const result = await response.json();
      if (result.success) setTemplates([result.data, ...templates]);
    } catch (error) {
      console.error("Error creating template", error);
    }
  };

  const handleDeleteTemplate = async (id) => {
    if (!window.confirm("Are you sure you want to delete this template?")) return;
    try {
      const response = await fetch(`http://localhost:9909/api/templates/${id}`, { method: 'DELETE' });
      const result = await response.json();
      if (result.success) setTemplates(templates.filter(t => t._id !== id));
    } catch (error) {
      console.error("Error deleting template", error);
    }
  };

  // --- NEW: Handle Opening and Saving the Editor ---
  const openEditor = (template) => {
    setEditingTemplate(template);
    setEditorContent(template.content || ''); // Load existing content or blank
  };

  const saveTemplateContent = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`http://localhost:9909/api/templates/${editingTemplate._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: editorContent })
      });
      
      const result = await response.json();
      if (result.success) {
        // Update the template array in state so we don't have to refresh the page
        setTemplates(templates.map(t => t._id === editingTemplate._id ? result.data : t));
        setEditingTemplate(null); // Close the modal
      }
    } catch (error) {
      console.error("Error saving template", error);
      alert("Failed to save changes.");
    } finally {
      setIsSaving(false);
    }
  };

  useGSAP(() => {
    gsap.from(".template-header", { y: -20, opacity: 0, duration: 0.5, ease: "power2.out" });
    gsap.from(".template-card", { scale: 0.9, opacity: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.5)", delay: 0.2 });
  }, { scope: containerRef });

  // Custom Toolbar configuration for React Quill
  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto space-y-8 pb-12 text-gray-300 relative">
      
      <div className="template-header flex justify-between items-center bg-[#1a1c23] p-6 rounded-xl shadow-lg border border-gray-800">
        <div>
          <h2 className="text-2xl font-bold text-white">Email Templates</h2>
          <p className="text-gray-400 mt-1">Manage and design your campaign templates</p>
        </div>
        <button onClick={handleCreateTemplate} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">
          <Plus size={20} className="mr-2" /> Create Template
        </button>
      </div>

      {isLoading ? (
        <div className="text-center text-blue-400 animate-pulse mt-12">Loading your templates...</div>
      ) : templates.length === 0 ? (
        <div className="text-center text-gray-500 mt-12 border-2 border-dashed border-gray-800 p-12 rounded-xl">
          No templates found. Click "Create Template" to get started!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div key={template._id} className="template-card bg-[#1a1c23] rounded-xl shadow-lg border border-gray-800 overflow-hidden flex flex-col hover:border-gray-600 transition-colors">
              
              <div className="h-40 bg-[#13151a] border-b border-gray-800 flex items-center justify-center p-4 relative group">
                <div className="absolute inset-0 bg-gray-900 bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                  {/* OPEN EDITOR BUTTON */}
                  <button 
                    onClick={() => openEditor(template)}
                    className="opacity-0 group-hover:opacity-100 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transform translate-y-4 group-hover:translate-y-0 transition-all shadow-lg"
                  >
                    Edit Design
                  </button>
                </div>
                {template.type === 'Drag & Drop' ? <Layout size={48} className="text-gray-600" /> : <Code size={48} className="text-gray-600" />}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-white text-lg truncate pr-4">{template.name}</h3>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-[#13151a] border border-gray-700 text-gray-400 whitespace-nowrap">
                      {template.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">Updated {new Date(template.updatedAt).toLocaleDateString()}</p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
                  <div className="flex space-x-2">
                    <button onClick={() => openEditor(template)} className="p-2 text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors"><Edit2 size={18} /></button>
                  </div>
                  <button onClick={() => handleDeleteTemplate(template._id)} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- EDITOR MODAL OVERLAY --- */}
      {editingTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4">
          <div className="bg-[#1a1c23] w-full max-w-4xl rounded-xl shadow-2xl border border-gray-700 flex flex-col h-[80vh]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-800">
              <div>
                <h3 className="text-xl font-bold text-white">Editing: {editingTemplate.name}</h3>
                <p className="text-sm text-gray-400 mt-1">Rich Text Builder</p>
              </div>
              <button 
                onClick={() => setEditingTemplate(null)}
                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800 rounded-lg hover:bg-red-500/20 hover:text-red-400"
              >
                <X size={24} />
              </button>
            </div>

            {/* Quill Editor Area */}
            {/* Notice the custom styling to make the editor white (like paper) against the dark theme */}
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
              <ReactQuill 
                theme="snow" 
                value={editorContent} 
                onChange={setEditorContent} 
                modules={quillModules}
                className="h-full bg-white text-black"
                style={{ height: 'calc(100% - 42px)' }} // accounts for toolbar height
              />
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-800 flex justify-end space-x-4 bg-[#1a1c23] rounded-b-xl">
              <button 
                onClick={() => setEditingTemplate(null)}
                className="px-6 py-2 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={saveTemplateContent}
                disabled={isSaving}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Save size={18} className="mr-2" />
                {isSaving ? 'Saving...' : 'Save Template'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;
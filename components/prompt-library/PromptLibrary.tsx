
import React, { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePrompts } from '../../hooks/usePrompts';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Prompt } from '../../types';

const PromptCard = ({ prompt, onEdit, onDuplicate, onDelete }: { prompt: Prompt; onEdit: (id: string) => void; onDuplicate: (id: string) => void; onDelete: (id: string) => void; }) => (
    <Card className="p-4 flex flex-col justify-between hover:shadow-lg transition-shadow bg-surface">
        <div>
            <h4 className="text-lg font-bold text-text-primary truncate mb-2">{prompt.name}</h4>
            {prompt.tags && prompt.tags.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1">
                    {prompt.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded-full font-medium">{tag}</span>
                    ))}
                    {prompt.tags.length > 3 && (
                         <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded-full font-medium">+{prompt.tags.length - 3}</span>
                    )}
                </div>
            )}
            <p className="text-sm text-text-secondary h-20 overflow-hidden text-ellipsis">
                {prompt.promptText}
            </p>
        </div>
        <div className="mt-4 flex justify-between items-center border-t border-border pt-3">
             <span className="text-xs text-text-secondary">
                {new Date(prompt.updatedAt).toLocaleDateString()}
             </span>
            <div className="flex space-x-1">
                <Button variant="ghost" size="sm" onClick={() => onEdit(prompt.id)} title="Edit" aria-label={`Edit prompt ${prompt.name}`}><Icon name="edit" className="w-4 h-4"/></Button>
                <Button variant="ghost" size="sm" onClick={() => onDuplicate(prompt.id)} title="Duplicate" aria-label={`Duplicate prompt ${prompt.name}`}><Icon name="copy" className="w-4 h-4"/></Button>
                <Button variant="ghost" size="sm" onClick={() => onDelete(prompt.id)} title="Delete" aria-label={`Delete prompt ${prompt.name}`}><Icon name="trash" className="w-4 h-4 text-red-500"/></Button>
            </div>
        </div>
    </Card>
);

export const PromptLibrary = () => {
    const { prompts, deletePrompt, duplicatePrompt, importPrompts } = usePrompts();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTag, setActiveTag] = useState<string | null>(null);
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const allTags = useMemo(() => {
        const tagSet = new Set<string>();
        prompts.forEach(p => p.tags?.forEach(tag => tagSet.add(tag)));
        return Array.from(tagSet).sort();
    }, [prompts]);

    const filteredPrompts = useMemo(() => {
        return prompts.filter(p => {
            const searchMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.promptText.toLowerCase().includes(searchTerm.toLowerCase());
            const tagMatch = activeTag ? p.tags?.includes(activeTag) : true;
            return searchMatch && tagMatch;
        }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }, [prompts, searchTerm, activeTag]);

    const handleEdit = (id: string) => navigate(`/editor/${id}`);
    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this prompt?')) {
            deletePrompt(id);
        }
    };
    
    const handleExport = () => {
        const dataStr = JSON.stringify(prompts, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        const exportFileDefaultName = 'promptforge_export.json';
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result as string;
                const importedData = JSON.parse(text) as Prompt[];
                if (Array.isArray(importedData) && importedData.every(p => p.id && p.name && p.promptText)) {
                    importPrompts(importedData);
                    alert('Prompts imported successfully!');
                } else {
                    throw new Error('Invalid file format.');
                }
            } catch (error) {
                alert(`Failed to import prompts: ${error instanceof Error ? error.message : "Unknown error"}`);
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset file input
    };

    return (
        <div>
            <Card className="p-4 mb-6">
                <div className="flex justify-between items-center">
                    <input
                        type="text"
                        placeholder="Search prompts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-1/3 p-2 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary"
                    />
                    <div className="flex items-center space-x-2">
                        <Button variant="secondary" onClick={handleImportClick}>Import</Button>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="application/json" />
                        <Button variant="secondary" onClick={handleExport} disabled={prompts.length === 0}>Export</Button>
                        <Button onClick={() => navigate('/editor')}>New Prompt</Button>
                    </div>
                </div>
                 {allTags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 mt-4 border-t border-border pt-4">
                        <Button 
                            variant={!activeTag ? 'primary' : 'secondary'} 
                            size="sm"
                            onClick={() => setActiveTag(null)}
                        >
                            All
                        </Button>
                        {allTags.map(tag => (
                            <Button 
                                key={tag}
                                variant={activeTag === tag ? 'primary' : 'secondary'}
                                size="sm"
                                onClick={() => setActiveTag(tag)}
                            >
                                {tag}
                            </Button>
                        ))}
                    </div>
                )}
            </Card>
            
            {filteredPrompts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPrompts.map(p => (
                        <PromptCard
                            key={p.id}
                            prompt={p}
                            onEdit={handleEdit}
                            onDuplicate={duplicatePrompt}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <Icon name="library" className="mx-auto w-12 h-12 text-text-secondary" />
                    <h3 className="text-xl font-semibold mt-4">No Prompts Found</h3>
                    <p className="text-text-secondary mt-2">
                        {prompts.length === 0 
                            ? "You haven't created any prompts yet." 
                            : "Your search or filter didn't match any prompts."}
                    </p>
                    <Button onClick={() => navigate('/')} className="mt-6">Create your first Prompt</Button>
                </div>
            )}
        </div>
    );
};

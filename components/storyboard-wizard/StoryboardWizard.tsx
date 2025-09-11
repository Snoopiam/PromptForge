import React, { useState, useCallback, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Shot, Scenario, Complexity } from '../../types';
import { videoPromptTemplates } from '../../src/patterns/videoPromptTemplates';

const findTemplate = (scenario: Scenario, complexity: Complexity) => {
    return videoPromptTemplates.find(t => t.scenario === scenario && t.complexity === complexity);
};

const fillWithPlaceholders = (templateString: string) => {
    return templateString.replace(/\{(.+?)\}/g, '<$1>');
};

const ShotCard = ({ shot, index, onUpdate, onDelete }: { shot: Shot; index: number; onUpdate: (id: string, field: 'stillPrompt' | 'animationPrompt', value: string) => void; onDelete: (id: string) => void; }) => {
    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text).then(() => alert('Prompt copied!'));
    };

    return (
        <Card className="p-4 space-y-4">
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-text-primary">Shot {index + 1}</h4>
                <Button variant="danger" size="sm" onClick={() => onDelete(shot.id)} aria-label={`Delete shot ${index + 1}`}><Icon name="trash" className="w-4 h-4" /></Button>
            </div>
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Still-Image Prompt (For Image Model)</label>
                <textarea
                    value={shot.stillPrompt}
                    onChange={(e) => onUpdate(shot.id, 'stillPrompt', e.target.value)}
                    rows={4}
                    className="w-full p-2 bg-background border border-border rounded-md"
                    placeholder="Describe the still image for this shot..."
                />
                <Button variant="ghost" size="sm" className="mt-1" onClick={() => handleCopy(shot.stillPrompt)}><Icon name="copy" className="w-4 h-4 mr-1" /> Copy</Button>
            </div>
            <div>
                <label className="block text-sm font-medium text-text-secondary mb-1">Animate-Line Prompt (For Video Model)</label>
                <textarea
                    value={shot.animationPrompt}
                    onChange={(e) => onUpdate(shot.id, 'animationPrompt', e.target.value)}
                    rows={2}
                    className="w-full p-2 bg-background border border-border rounded-md"
                    placeholder="Describe the animation for this shot..."
                />
                 <Button variant="ghost" size="sm" className="mt-1" onClick={() => handleCopy(shot.animationPrompt)}><Icon name="copy" className="w-4 h-4 mr-1" /> Copy</Button>
            </div>
        </Card>
    );
};


export const StoryboardWizard = () => {
    const [shots, setShots] = useState<Shot[]>([]);

    const addShot = useCallback(() => {
        const stillTemplate = findTemplate('Storyboard Still', 'Detailed');
        const animTemplate = findTemplate('Animate Line', 'Basic');

        const newShot: Shot = {
            id: crypto.randomUUID(),
            stillPrompt: stillTemplate ? fillWithPlaceholders(stillTemplate.templateString) : 'Error: Still template not found.',
            animationPrompt: animTemplate ? fillWithPlaceholders(animTemplate.templateString) : 'Error: Animation template not found.',
        };
        setShots(prev => [...prev, newShot]);
    }, []);

    const updateShot = useCallback((id: string, field: 'stillPrompt' | 'animationPrompt', value: string) => {
        setShots(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
    }, []);

    const deleteShot = useCallback((id: string) => {
        setShots(prev => prev.filter(s => s.id !== id));
    }, []);
    
    // Add the first shot automatically if there are none
    useEffect(() => {
        if (shots.length === 0) {
            addShot();
        }
    }, [shots.length, addShot]);

    return (
        <div className="space-y-6">
            <Card className="p-4 flex justify-between items-center">
                <div>
                    <h3 className="font-semibold text-lg text-text-primary">Storyboard From Scratch</h3>
                    <p className="text-text-secondary text-sm mt-1">Create a sequence of shots for your video. Each shot has a prompt to generate the image and a prompt to animate it.</p>
                </div>
                <Button onClick={addShot}>
                    <Icon name="add" className="w-5 h-5 mr-2" /> Add New Shot
                </Button>
            </Card>

            {shots.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {shots.map((shot, index) => (
                        <ShotCard
                            key={shot.id}
                            shot={shot}
                            index={index}
                            onUpdate={updateShot}
                            onDelete={deleteShot}
                        />
                    ))}
                </div>
            ) : (
                 <div className="text-center py-16">
                    <Icon name="video" className="mx-auto w-12 h-12 text-text-secondary" />
                    <h3 className="text-xl font-semibold mt-4">Your Storyboard is Empty</h3>
                    <p className="text-text-secondary mt-2">
                        Click "Add New Shot" to begin building your video sequence.
                    </p>
                </div>
            )}
        </div>
    );
};
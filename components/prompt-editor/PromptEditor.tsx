
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePrompts } from '../../hooks/usePrompts';
import { useSettings } from '../../hooks/useSettings';
import * as geminiService from '../../services/geminiService';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { Prompt, TestCase } from '../../types';
import { useDebounce } from '../../hooks/useDebounce';

type SaveStatus = 'unsaved' | 'saving' | 'saved';
type EditorTab = 'actions' | 'testing';

const getFormattedOutput = (result: string) => {
    try {
        const json = JSON.parse(result);
        return <pre className="text-sm"><code>{JSON.stringify(json, null, 2)}</code></pre>;
    } catch {
        return <div className="whitespace-pre-wrap">{result}</div>;
    }
};

const TestPanel = ({ prompt, onTestResult }: { prompt: Prompt; onTestResult: (testCaseId: string, result: string) => void; }) => {
    const { settings } = useSettings();
    const { addTestCase, updateTestCase, deleteTestCase } = usePrompts();

    const [selectedCaseId, setSelectedCaseId] = useState<string>('');
    const [caseName, setCaseName] = useState('New Test Case');
    const [context, setContext] = useState('');
    const [testQuestion, setTestQuestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const selectedCase = useMemo(() => prompt.testCases?.find(tc => tc.id === selectedCaseId), [prompt.testCases, selectedCaseId]);

    useEffect(() => {
        if (selectedCase) {
            setCaseName(selectedCase.name);
            setContext(selectedCase.context);
            setTestQuestion(selectedCase.testQuestion);
            setError('');
        } else {
            setCaseName('New Test Case');
            setContext('');
            setTestQuestion('');
        }
    }, [selectedCase]);

    const handleRunTest = async () => {
        setIsLoading(true);
        setError('');
        try {
            const result = await geminiService.testPrompt(prompt.promptText, context, testQuestion, settings);
            if (selectedCaseId) {
                onTestResult(selectedCaseId, result);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveCase = () => {
        if (!caseName) return;
        const data = { name: caseName, context, testQuestion };
        if (selectedCaseId) {
            updateTestCase(prompt.id, selectedCaseId, data);
        } else {
            addTestCase(prompt.id, data);
            // Reset for next new case
            setCaseName('New Test Case');
            setContext('');
            setTestQuestion('');
        }
    };

    const handleDeleteCase = () => {
        if (selectedCaseId && window.confirm('Are you sure you want to delete this test case?')) {
            deleteTestCase(prompt.id, selectedCaseId);
            setSelectedCaseId('');
        }
    };

    return (
        <div className="space-y-4">
            <select value={selectedCaseId} onChange={e => setSelectedCaseId(e.target.value)} className="w-full p-2 bg-background border border-border rounded-md">
                <option value="">-- New Test Case --</option>
                {prompt.testCases?.map(tc => <option key={tc.id} value={tc.id}>{tc.name}</option>)}
            </select>

            <input type="text" value={caseName} onChange={e => setCaseName(e.target.value)} placeholder="Test case name" className="w-full p-2 bg-background border border-border rounded-md"/>
            <textarea value={context} onChange={e => setContext(e.target.value)} placeholder="Background context..." rows={5} className="w-full p-2 bg-background border border-border rounded-md resize-y" />
            <textarea value={testQuestion} onChange={e => setTestQuestion(e.target.value)} placeholder="Test question..." rows={3} className="w-full p-2 bg-background border border-border rounded-md resize-y" />
            
            <div className="flex gap-2">
                <Button onClick={handleSaveCase} variant="secondary" className="flex-1">{selectedCaseId ? 'Save Changes' : 'Save Case'}</Button>
                {selectedCaseId && <Button onClick={handleDeleteCase} variant="danger" size="sm"><Icon name="trash" /></Button>}
            </div>
            
            <Button onClick={handleRunTest} isLoading={isLoading} disabled={!prompt.promptText} className="w-full">Run Test</Button>

            {error && <p className="text-red-500 text-sm">{error}</p>}
            
            {selectedCase?.lastResult && (
                <div>
                    <h4 className="font-semibold text-text-secondary mb-2 mt-4">Last Result</h4>
                    <div className="bg-background p-4 rounded-md text-text-primary overflow-x-auto max-h-60">
                        {getFormattedOutput(selectedCase.lastResult)}
                    </div>
                </div>
            )}
        </div>
    );
};

export const PromptEditor = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getPrompt, updatePrompt, addPrompt, updateTestCase } = usePrompts();
    const { settings } = useSettings();

    const [prompt, setPrompt] = useState<Prompt | null>(null);
    const [currentPromptText, setCurrentPromptText] = useState('');
    const [name, setName] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<EditorTab>('actions');

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');

    const [isToneInputVisible, setIsToneInputVisible] = useState(false);
    const [toneInputValue, setToneInputValue] = useState('');
    
    const debouncedPromptText = useDebounce(currentPromptText, 1500);

    const isDirty = useMemo(() => {
        if (!prompt) return name !== '' || currentPromptText !== '' || tags.length > 0;
        return name !== prompt.name || currentPromptText !== prompt.promptText || JSON.stringify(tags) !== JSON.stringify(prompt.tags);
    }, [name, currentPromptText, tags, prompt]);

    useEffect(() => {
        if (isDirty) setSaveStatus('unsaved');
    }, [name, currentPromptText, tags, isDirty]);
    
    useEffect(() => {
        if (isDirty && saveStatus === 'unsaved') {
            handleSave(true);
        }
    }, [debouncedPromptText]);

    useEffect(() => {
        if (id) {
            const existingPrompt = getPrompt(id);
            if (existingPrompt) {
                setPrompt(existingPrompt);
                setName(existingPrompt.name);
                setCurrentPromptText(existingPrompt.promptText);
                setTags(existingPrompt.tags || []);
                setSaveStatus('saved');
            } else {
                navigate('/editor');
            }
        } else {
            setPrompt(null);
            setName('New Prompt');
            setCurrentPromptText('');
            setTags([]);
            setSaveStatus('saved');
        }
    }, [id, getPrompt, navigate]);

    const handleTextChange = (newText: string) => {
        setCurrentPromptText(newText);
    };

    const handleAiAction = useCallback(async (action: 'improve' | 'shorten' | 'expand' | 'add_examples' | { type: 'change_tone', tone: string }) => {
        setIsLoading(true);
        setError('');
        try {
            let result;
            if (typeof action === 'string') {
                 result = action === 'add_examples'
                    ? await geminiService.addExamples(currentPromptText, settings)
                    : await geminiService.enhancePrompt(currentPromptText, action, settings);
            } else if (action.type === 'change_tone' && action.tone) {
                result = await geminiService.changeTone(currentPromptText, action.tone, settings);
                setIsToneInputVisible(false);
                setToneInputValue('');
            }
            if (result) handleTextChange(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An AI error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [currentPromptText, settings]);

    const handleSave = useCallback((isAutoSave = false) => {
        if (!isDirty && !isAutoSave) return;
        setSaveStatus('saving');
        if (prompt) {
            updatePrompt(prompt.id, { name, promptText: currentPromptText, tags });
        } else {
            const newPrompt = addPrompt({ name, promptText: currentPromptText, tags });
            navigate(`/editor/${newPrompt.id}`, { replace: true });
        }
        setTimeout(() => setSaveStatus('saved'), 1000);
    }, [prompt, name, currentPromptText, tags, updatePrompt, addPrompt, navigate, isDirty]);

    const restoreVersion = (versionText: string) => {
        if(window.confirm('This will replace the current text. Are you sure?')){
            handleTextChange(versionText);
        }
    };

    const handleTestResult = (testCaseId: string, result: string) => {
        if (prompt) {
            updateTestCase(prompt.id, testCaseId, { lastResult: result });
        }
    };

    const charCount = currentPromptText.length;
    const wordCount = currentPromptText.split(/\s+/).filter(Boolean).length;

    if (id && !prompt) {
        return <div className="text-center">Loading prompt...</div>; // Loading state
    }

    return (
        <div className="flex flex-col h-full">
            <Card className="p-4 mb-4">
                 <div className="flex flex-wrap items-center justify-between gap-4">
                     <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="text-xl font-bold bg-transparent focus:outline-none flex-grow text-text-primary"/>
                     <div className="flex items-center space-x-2 text-sm text-text-secondary">
                        <span>{saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Unsaved'}</span>
                        <div className="relative group">
                             <Button variant="secondary" disabled={!prompt?.versionHistory?.length}>
                                <Icon name="library" className="mr-2"/> History
                            </Button>
                             <div className="absolute right-0 top-full mt-2 w-72 bg-secondary border border-border rounded-md shadow-lg p-2 z-10 hidden group-hover:block">
                                {prompt?.versionHistory && prompt.versionHistory.length > 0 ? (
                                    [...prompt.versionHistory].reverse().map((v, i) => (
                                        <div key={i} className="p-2 hover:bg-surface rounded-md">
                                            <span className="text-xs text-text-secondary">{new Date(v.updatedAt).toLocaleString()}</span>
                                            <p className="text-sm truncate">{v.promptText}</p>
                                            <Button size="sm" variant="ghost" onClick={() => restoreVersion(v.promptText)}>Restore</Button>
                                        </div>
                                    ))
                                ) : <p className="text-xs text-center p-2">No history yet.</p>}
                            </div>
                        </div>
                        <Button onClick={() => handleSave(false)} variant="primary" disabled={isLoading || saveStatus === 'saving' || !isDirty}><Icon name="save" className="mr-2"/>Save Now</Button>
                    </div>
                </div>
                 <div className="mt-4">
                    <label htmlFor="tags-input" className="text-sm font-medium text-text-secondary">Tags (comma-separated)</label>
                    <input id="tags-input" type="text" value={tags.join(', ')} onChange={(e) => setTags(e.target.value.split(',').map(t=>t.trim()).filter(Boolean))} placeholder="e.g., summarization, code-gen" className="mt-1 w-full p-2 bg-background border border-border rounded-md"/>
                </div>
            </Card>

            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                    <Card className="flex-grow flex flex-col p-4">
                        <div className="flex items-center justify-end p-2 bg-background rounded-t-md border-b border-border">
                            <div className="text-sm text-text-secondary">{charCount} chars / {wordCount} words</div>
                        </div>
                        <textarea value={currentPromptText} onChange={(e) => handleTextChange(e.target.value)} placeholder="Start writing your prompt here..." className="w-full flex-grow p-3 bg-secondary text-text-primary rounded-b-md focus:outline-none resize-none"/>
                        {prompt?.metaPrompt && (
                             <details className="mt-2 text-xs">
                                <summary className="cursor-pointer text-text-secondary">Generation Details</summary>
                                <pre className="mt-1 p-2 bg-background rounded text-text-secondary whitespace-pre-wrap font-mono">{prompt.metaPrompt}</pre>
                            </details>
                        )}
                    </Card>
                </div>
                <div className="flex flex-col">
                    <Card className="flex-grow flex flex-col">
                         <div className="flex border-b border-border">
                            <button onClick={() => setActiveTab('actions')} className={`flex-1 p-3 font-semibold ${activeTab === 'actions' ? 'bg-primary text-white' : 'bg-surface hover:bg-border'}`}>AI Actions</button>
                            <button onClick={() => setActiveTab('testing')} className={`flex-1 p-3 font-semibold ${activeTab === 'testing' ? 'bg-primary text-white' : 'bg-surface hover:bg-border'}`}>Testing</button>
                        </div>
                        <div className="p-4 overflow-y-auto">
                            {activeTab === 'actions' && (
                                <div className="space-y-3">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Button variant="secondary" onClick={() => handleAiAction('improve')} isLoading={isLoading} disabled={!currentPromptText}>Improve</Button>
                                        <Button variant="secondary" onClick={() => handleAiAction('shorten')} isLoading={isLoading} disabled={!currentPromptText}>Shorten</Button>
                                        <Button variant="secondary" onClick={() => handleAiAction('expand')} isLoading={isLoading} disabled={!currentPromptText}>Expand</Button>
                                        <Button variant="secondary" onClick={() => setIsToneInputVisible(v => !v)} isLoading={isLoading} disabled={!currentPromptText}>Change Tone</Button>
                                    </div>
                                    <Button variant="secondary" onClick={() => handleAiAction('add_examples')} isLoading={isLoading} disabled={!currentPromptText} className="w-full">Add Examples (Few-shot)</Button>
                                    {isToneInputVisible && (
                                        <div className="pt-2">
                                            <input type="text" value={toneInputValue} onChange={(e) => setToneInputValue(e.target.value)} placeholder="Enter desired tone (e.g., witty)" className="w-full p-2 bg-background border border-border rounded-md"/>
                                            <Button className="w-full mt-2" onClick={() => handleAiAction({type: 'change_tone', tone: toneInputValue})} disabled={!toneInputValue || isLoading}>Apply Tone</Button>
                                        </div>
                                    )}
                                    {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
                                </div>
                            )}
                            {activeTab === 'testing' && prompt && <TestPanel prompt={prompt} onTestResult={handleTestResult} />}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};


import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Prompt, TestCase } from '../types';

interface PromptsContextType {
    prompts: Prompt[];
    addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'versionHistory' | 'testCases'>) => Prompt;
    getPrompt: (id: string) => Prompt | undefined;
    updatePrompt: (id: string, updatedData: Partial<Omit<Prompt, 'id'| 'createdAt' | 'updatedAt'>>) => void;
    deletePrompt: (id: string) => void;
    duplicatePrompt: (id: string) => void;
    importPrompts: (importedPrompts: Prompt[]) => void;
    addTestCase: (promptId: string, testCaseData: Omit<TestCase, 'id' | 'updatedAt'>) => void;
    updateTestCase: (promptId: string, testCaseId: string, testCaseData: Partial<TestCase>) => void;
    deleteTestCase: (promptId: string, testCaseId: string) => void;
}

const PromptsContext = createContext<PromptsContextType | undefined>(undefined);

export const PromptProvider = ({ children }: { children: ReactNode }) => {
    const [prompts, setPrompts] = useLocalStorage<Prompt[]>('promptforge-prompts', []);

    const addPrompt = (promptData: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'versionHistory' | 'testCases'>) => {
        const now = new Date().toISOString();
        const newPrompt: Prompt = {
            ...promptData,
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now,
            versionHistory: [],
            testCases: [],
        };
        setPrompts([...prompts, newPrompt]);
        return newPrompt;
    };

    const getPrompt = (id: string) => {
        return prompts.find(p => p.id === id);
    };

    const updatePrompt = (id: string, updatedData: Partial<Omit<Prompt, 'id'>>) => {
        setPrompts(
            prompts.map((p) => {
                if (p.id === id) {
                    // Create a history entry from the current state before updating
                    const newHistoryEntry = {
                        promptText: p.promptText,
                        updatedAt: p.updatedAt,
                    };
                    const newVersionHistory = [...(p.versionHistory || []), newHistoryEntry];
                    
                    return { ...p, ...updatedData, versionHistory: newVersionHistory, updatedAt: new Date().toISOString() };
                }
                return p;
            })
        );
    };

    const deletePrompt = (id: string) => {
        setPrompts(prompts.filter((p) => p.id !== id));
    };

    const duplicatePrompt = (id: string) => {
        const promptToDuplicate = prompts.find((p) => p.id === id);
        if (promptToDuplicate) {
            const { id: _, ...dupeData } = promptToDuplicate;
            addPrompt({
                ...dupeData,
                name: `${promptToDuplicate.name} (Copy)`,
            });
        }
    };

    const importPrompts = (importedPrompts: Prompt[]) => {
        const existingIds = new Set(prompts.map(p => p.id));
        const newPrompts = importedPrompts.filter(p => p.id && !existingIds.has(p.id));
        setPrompts([...prompts, ...newPrompts]);
    };

    const addTestCase = (promptId: string, testCaseData: Omit<TestCase, 'id' | 'updatedAt'>) => {
        setPrompts(prompts.map(p => {
            if (p.id === promptId) {
                const newTestCase: TestCase = {
                    ...testCaseData,
                    id: crypto.randomUUID(),
                    updatedAt: new Date().toISOString(),
                };
                return { ...p, testCases: [...(p.testCases || []), newTestCase] };
            }
            return p;
        }));
    };

    const updateTestCase = (promptId: string, testCaseId: string, testCaseData: Partial<TestCase>) => {
        setPrompts(prompts.map(p => {
            if (p.id === promptId) {
                const updatedTestCases = (p.testCases || []).map(tc => 
                    tc.id === testCaseId ? { ...tc, ...testCaseData, updatedAt: new Date().toISOString() } : tc
                );
                return { ...p, testCases: updatedTestCases };
            }
            return p;
        }));
    };

    const deleteTestCase = (promptId: string, testCaseId: string) => {
        setPrompts(prompts.map(p => {
            if (p.id === promptId) {
                return { ...p, testCases: (p.testCases || []).filter(tc => tc.id !== testCaseId) };
            }
            return p;
        }));
    };

    return (
        <PromptsContext.Provider value={{ prompts, addPrompt, getPrompt, updatePrompt, deletePrompt, duplicatePrompt, importPrompts, addTestCase, updateTestCase, deleteTestCase }}>
            {children}
        </PromptsContext.Provider>
    );
};

export const usePrompts = (): PromptsContextType => {
    const context = useContext(PromptsContext);
    if (!context) {
        throw new Error('usePrompts must be used within a PromptProvider');
    }
    return context;
};

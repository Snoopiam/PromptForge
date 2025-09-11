import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { usePrompts } from '../../hooks/usePrompts';
import { useSettings } from '../../hooks/useSettings';
import * as geminiService from '../../services/geminiService';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Prompt } from '../../types';

export const PromptTester = () => {
    const { state } = useLocation();
    const { prompts } = usePrompts();
    const { settings } = useSettings();

    const initialPrompt = state?.prompt as Prompt | undefined;

    const [selectedPromptId, setSelectedPromptId] = useState<string>(initialPrompt?.id || '');
    const [context, setContext] = useState('');
    const [testQuestion, setTestQuestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [result, setResult] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const selectedPrompt = prompts.find(p => p.id === selectedPromptId);
        if (!selectedPrompt) {
            setError('Please select a prompt to test.');
            return;
        }

        setIsLoading(true);
        setError('');
        setResult('');

        try {
            const output = await geminiService.testPrompt(selectedPrompt.promptText, context, testQuestion, settings);
            setResult(output);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred during testing.');
        } finally {
            setIsLoading(false);
        }
    };

    const getFormattedOutput = () => {
        try {
            // Attempt to parse the result as JSON
            const json = JSON.parse(result);
            // If successful, stringify it with indentation for a pretty-printed view
            return <pre className="text-sm"><code>{JSON.stringify(json, null, 2)}</code></pre>;
        } catch {
            // If it's not JSON, display it as plain text, preserving whitespace
            return <div className="whitespace-pre-wrap">{result}</div>;
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form onSubmit={handleSubmit}>
                <Card className="p-6 flex flex-col gap-6">
                    <h3 className="text-xl font-semibold">Test Configuration</h3>
                    <div>
                        <label htmlFor="prompt-select" className="block text-sm font-medium text-text-secondary mb-1">
                            Prompt to Test
                        </label>
                        <select
                            id="prompt-select"
                            value={selectedPromptId}
                            onChange={(e) => setSelectedPromptId(e.target.value)}
                            className="w-full p-2 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary"
                        >
                            <option value="">-- Select a Prompt --</option>
                            {prompts.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="context" className="block text-sm font-medium text-text-secondary mb-1">
                            Background Context
                        </label>
                        <textarea
                            id="context"
                            value={context}
                            onChange={(e) => setContext(e.target.value)}
                            rows={8}
                            placeholder="Provide any context the prompt needs to work with..."
                            className="w-full p-2 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <label htmlFor="test-question" className="block text-sm font-medium text-text-secondary mb-1">
                            Test Question / Input
                        </label>
                        <textarea
                            id="test-question"
                            value={testQuestion}
                            onChange={(e) => setTestQuestion(e.target.value)}
                            rows={4}
                            placeholder="The specific question or input to the prompt."
                            className="w-full p-2 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <Button type="submit" isLoading={isLoading} disabled={!selectedPromptId}>
                        Run Test
                    </Button>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </Card>
            </form>
            <div>
                <Card className="p-6 h-full flex flex-col">
                    <h3 className="text-xl font-semibold mb-4">Test Result</h3>
                    <div className="flex-grow">
                        {isLoading ? (
                            <div className="flex justify-center items-center h-full">
                                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
                            </div>
                        ) : result ? (
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-semibold text-text-secondary mb-2">Formatted Output</h4>
                                    <div className="bg-background p-4 rounded-md text-text-primary overflow-x-auto max-h-60">
                                        {getFormattedOutput()}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-text-secondary mb-2">Raw Output</h4>
                                    <pre className="bg-background p-4 rounded-md text-xs overflow-x-auto text-text-secondary max-h-60">
                                        {result}
                                    </pre>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center text-text-secondary py-10">
                                The test output will appear here.
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};
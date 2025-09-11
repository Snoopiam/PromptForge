
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BUILDER_QUESTIONS, VLOG_QUESTIONS, MUSIC_VIDEO_QUESTIONS, EXPLAINER_VIDEO_QUESTIONS } from '../../constants';
import { videoPromptTemplates } from '../../src/patterns/videoPromptTemplates';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Icon } from '../ui/Icon';
import { Tooltip } from '../ui/Tooltip';
import { buildPromptFromAnswers } from '../../services/geminiService';
import { useSettings } from '../../hooks/useSettings';
import { usePrompts } from '../../hooks/usePrompts';
import { Complexity, Question, Scenario } from '../../types';

const getQuestionsForScenario = (scenario: Scenario): Question[] => {
    switch (scenario) {
        case 'Character Vlog':
            return VLOG_QUESTIONS;
        case 'Music Video':
            return MUSIC_VIDEO_QUESTIONS;
        case 'Explainer Video':
            return EXPLAINER_VIDEO_QUESTIONS;
        default:
            return BUILDER_QUESTIONS;
    }
};

const suggestTemplate = (scenario: Scenario, complexity: Complexity) => {
    const videoScenarios: Scenario[] = ['Character Vlog', 'Music Video', 'Explainer Video', 'Storyboard Still', 'Animate Line'];
    if (videoScenarios.includes(scenario)) {
        return videoPromptTemplates.find(t => t.scenario === scenario && t.complexity === complexity);
    }
    return undefined;
};

const VIDEO_SCENARIOS: Scenario[] = ['Character Vlog', 'Music Video', 'Explainer Video'];

export const PromptBuilder = () => {
    const [scenario, setScenario] = useState<Scenario>('General Text');
    const [questions, setQuestions] = useState<Question[]>(BUILDER_QUESTIONS);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [complexity, setComplexity] = useState<Complexity>('Detailed');
    const [isIdle, setIsIdle] = useState(false);
    const idleTimer = useRef<number | null>(null);

    const { settings } = useSettings();
    const { addPrompt } = usePrompts();
    const navigate = useNavigate();

    const resetIdleTimer = () => {
        setIsIdle(false);
        if (idleTimer.current) clearTimeout(idleTimer.current);
        idleTimer.current = window.setTimeout(() => setIsIdle(true), 15000);
    };

    useEffect(() => {
        resetIdleTimer();
        const handleActivity = () => resetIdleTimer();
        window.addEventListener('mousemove', handleActivity);
        window.addEventListener('keydown', handleActivity);
        return () => {
            if (idleTimer.current) clearTimeout(idleTimer.current);
            window.removeEventListener('mousemove', handleActivity);
            window.removeEventListener('keydown', handleActivity);
        };
    }, []);

    useEffect(() => {
        const newQuestions = getQuestionsForScenario(scenario);
        setQuestions(newQuestions);
        setCurrentQuestionIndex(0);
        setAnswers({});
    }, [scenario]);

    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const isVideoScenario = VIDEO_SCENARIOS.includes(scenario);

    const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setAnswers({ ...answers, [currentQuestion.id]: e.target.value });
        resetIdleTimer();
    };
    
    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handleBack = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };
    
    const handleAcceptIdleHelp = () => {
        if (!isVideoScenario) return;
        const helpTemplate = suggestTemplate(scenario, 'Basic');
        if (helpTemplate) {
            const filledTemplate = helpTemplate.templateString.replace(/\{(.+?)\}/g, '<$1>');
            const newPrompt = addPrompt({
                name: `New ${scenario} from Help`,
                promptText: filledTemplate,
                tags: [scenario, 'help-template'],
            });
            navigate(`/editor/${newPrompt.id}`);
        }
        setIsIdle(false);
    };

    const handleBuildPrompt = async () => {
        setIsLoading(true);
        setError('');
        let finalPrompt = '';
        let metaPrompt: string | undefined = undefined;
        try {
            if (isVideoScenario && settings.useStrictTemplates) {
                const template = suggestTemplate(scenario, complexity);
                if (!template) throw new Error('Could not find a matching video template.');
                finalPrompt = template.templateString.replace(/\{(\w+)\}/g, (_, key) => answers[key] || `{${key}}`);
            } else {
                const buildResult = await buildPromptFromAnswers(answers, settings);
                finalPrompt = buildResult.prompt;
                metaPrompt = buildResult.metaPrompt;
            }
            const newPrompt = addPrompt({ 
                name: `New ${scenario} Prompt`, 
                promptText: finalPrompt, 
                tags: [scenario, ...Object.keys(answers)], 
                answers,
                metaPrompt,
            });
            navigate(`/editor/${newPrompt.id}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (!isVideoScenario) return;
        const template = suggestTemplate(scenario, complexity);
        if (!template) return;
        const promptText = template.templateString.replace(/\{(\w+)\}/g, (_, key) => answers[key] || `{${key}}`);
        const textToCopy = `Prompt: ${promptText}\n\n---\nAspect Ratio: 16:9\nBackground Music: cinematic, upbeat\nImage Model: OpenArt-DPM-V2\nVideo Model: Animate-V2`;
        navigator.clipboard.writeText(textToCopy).then(() => alert('Prompt and settings copied to clipboard!'));
    };
    
    const liveTemplatePreview = useMemo(() => {
        if (!isVideoScenario || !settings.useStrictTemplates) return null;
        const template = suggestTemplate(scenario, complexity);
        if (!template) return null;

        const parts = template.templateString.split(/(\{\w+\})/g);
        return parts.map((part, index) => {
            const match = part.match(/\{(\w+)\}/);
            if (match) {
                const key = match[1];
                const answer = answers[key];
                return (
                    <span key={index} className={answer ? 'text-primary font-semibold' : 'text-text-secondary'}>
                        {answer || part}
                    </span>
                );
            }
            return <span key={index}>{part}</span>;
        });
    }, [isVideoScenario, settings.useStrictTemplates, complexity, scenario, answers]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            <div className="lg:col-span-2 flex flex-col">
                <Card className="flex-grow flex flex-col p-6 relative">
                    {isIdle && isVideoScenario && (
                         <div className="absolute top-4 right-4 z-10">
                            <Card className="p-4 bg-primary/20 border-primary">
                                <p className="font-semibold text-text-primary">Need Help?</p>
                                <p className="text-sm text-text-secondary mb-2">Get started with a basic template.</p>
                                <Button size="sm" onClick={handleAcceptIdleHelp}>Use Basic Template</Button>
                            </Card>
                        </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="text-sm font-semibold text-primary">
                                Step {currentQuestionIndex + 1} of {questions.length}
                            </span>
                            <h3 className="text-2xl font-bold text-text-primary mt-1">{currentQuestion?.question}</h3>
                            <p className="text-text-secondary mt-2">{currentQuestion?.description}</p>
                        </div>
                        <select value={scenario} onChange={e => setScenario(e.target.value as Scenario)} className="p-2 bg-surface border border-border rounded-md text-sm">
                            <option value="General Text">General Text</option>
                            <option value="Character Vlog">Character Vlog</option>
                            <option value="Music Video">Music Video</option>
                            <option value="Explainer Video">Explainer Video</option>
                        </select>
                    </div>
                    <div className="flex-grow">
                        {currentQuestion?.type === 'textarea' ? (
                            <textarea value={answers[currentQuestion.id] || ''} onChange={handleAnswerChange} placeholder={currentQuestion.placeholder} className="w-full h-full min-h-[200px] p-3 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-primary transition"/>
                        ) : (
                            <input type="text" value={answers[currentQuestion.id] || ''} onChange={handleAnswerChange} placeholder={currentQuestion.placeholder} className="w-full p-3 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-primary transition"/>
                        )}
                    </div>
                    <div className="mt-6 flex justify-between items-center">
                        <Button variant="secondary" onClick={handleBack} disabled={currentQuestionIndex === 0}>
                            <Icon name="chevronLeft" className="w-5 h-5 mr-2" /> Back
                        </Button>
                        {isLastQuestion ? (
                            <div className="flex items-center gap-2">
                               {isVideoScenario && settings.useStrictTemplates && <Button variant="secondary" onClick={handleCopy}>Copy Prompt &amp; Details</Button>}
                               <Button onClick={handleBuildPrompt} isLoading={isLoading}> Build Prompt <Icon name="send" className="w-5 h-5 ml-2" /></Button>
                            </div>
                        ) : (
                            <Button onClick={handleNext} disabled={currentQuestion && !answers[currentQuestion.id]}> Next <Icon name="chevronRight" className="w-5 h-5 ml-2" /></Button>
                        )}
                    </div>
                     {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                </Card>
            </div>

            <div className="lg:col-span-1">
                <Card className="p-6">
                    <h4 className="text-lg font-semibold text-text-primary mb-2 border-b border-border pb-2">Prompt Summary</h4>
                    {isVideoScenario && settings.useStrictTemplates && (
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-1">
                                <label htmlFor="complexity" className="text-sm font-medium text-text-secondary">Template Complexity</label>
                                <Tooltip text="Basic: A simple prompt. Detailed: More descriptive. Cinematic: Highest quality for film-like output.">
                                    <Icon name="info" className="w-4 h-4 text-text-secondary cursor-help" />
                                </Tooltip>
                            </div>
                            <select id="complexity" value={complexity} onChange={e => setComplexity(e.target.value as Complexity)} className="mt-1 w-full p-2 bg-background border border-border rounded-md">
                                <option value="Basic">Basic</option>
                                <option value="Detailed">Detailed</option>
                                <option value="Cinematic">Cinematic</option>
                            </select>
                            <div className="mt-4 p-3 bg-background rounded-md border border-border">
                                <p className="text-xs text-text-secondary font-mono">{liveTemplatePreview || "Template will appear here."}</p>
                            </div>
                        </div>
                    )}
                    <ul className="space-y-4">
                        {questions.map((q, index) => (
                            <li key={q.id}>
                                <button onClick={() => setCurrentQuestionIndex(index)} className={`w-full text-left p-3 rounded-md transition-colors ${index === currentQuestionIndex ? 'bg-primary/20' : 'hover:bg-surface'}`}>
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold text-text-primary">{q.question}</span>
                                        <Icon name="edit" className="w-4 h-4 text-text-secondary"/>
                                    </div>
                                    <p className="text-sm text-text-secondary mt-1 truncate"> {answers[q.id] || 'Not answered yet'} </p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </div>
    );
};


export interface TestCase {
    id: string;
    name: string;
    context: string;
    testQuestion: string;
    lastResult?: string;
    updatedAt: string;
}

export interface Prompt {
    id:string;
    name: string;
    // The current, active text for the prompt
    promptText: string;
    tags: string[];
    createdAt: string;
    updatedAt: string;
    // The answers from the builder that generated this prompt
    answers?: Record<string, string>;
    // The meta-prompt used by the builder for "freestyle" generation
    metaPrompt?: string;
    // A history of previously saved versions of the promptText
    versionHistory?: { promptText: string, updatedAt: string }[];
    // A collection of test cases associated with this prompt
    testCases?: TestCase[];
}

export type Complexity = 'Basic' | 'Detailed' | 'Cinematic';

export type Scenario = 'General Text' | 'Character Vlog' | 'Music Video' | 'Explainer Video' | 'Storyboard Still' | 'Animate Line';

export interface VideoTemplate {
    id: string;
    name: string;
    scenario: Extract<Scenario, 'Character Vlog' | 'Music Video' | 'Explainer Video' | 'Storyboard Still' | 'Animate Line'>;
    complexity: Complexity;
    templateString: string;
    notes: string;
}

export interface AppSettings {
    model: 'gemini-2.5-flash';
    temperature: number;
    topP: number;
    useStrictTemplates: boolean;
}

export interface Question {
    id: string;
    question: string;
    placeholder: string;
    description: string;
    type: 'textarea' | 'text';
}

export interface Shot {
    id: string;
    stillPrompt: string;
    animationPrompt: string;
}
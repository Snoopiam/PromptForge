
import { Question } from './types';
import { IconName } from './components/ui/Icon';

export const INITIAL_SETTINGS = {
    model: 'gemini-2.5-flash' as const,
    temperature: 0.7,
    topP: 0.95,
    useStrictTemplates: true,
};

export const BUILDER_QUESTIONS: Question[] = [
    {
        id: 'task',
        question: "What is the primary task this prompt should accomplish?",
        placeholder: "e.g., Summarize a long article, generate Python code, write a marketing email...",
        description: "Be specific about the main goal.",
        type: 'textarea',
    },
    {
        id: 'audience',
        question: "Who is the target audience for the output?",
        placeholder: "e.g., 5th-grade students, senior software engineers, potential customers...",
        description: "This influences the tone, complexity, and vocabulary.",
        type: 'text',
    },
    {
        id: 'format',
        question: "What format should the output be in?",
        placeholder: "e.g., A JSON object, a bulleted list, a single paragraph, a table...",
        description: "Specify the structure of the desired response.",
        type: 'text',
    },
    {
        id: 'tone',
        question: "What tone of voice should the AI adopt?",
        placeholder: "e.g., Formal, witty, empathetic, professional, enthusiastic...",
        description: "Define the personality of the response.",
        type: 'text',
    },
    {
        id: 'constraints',
        question: "Are there any hard constraints or things to avoid?",
        placeholder: "e.g., Do not mention pricing, avoid technical jargon, must be under 200 words...",
        description: "List any negative constraints or boundaries.",
        type: 'textarea',
    },
    {
        id: 'context',
        question: "Provide any necessary background context or examples.",
        placeholder: "e.g., The user is a customer who reported a bug. Here's a similar email we sent before: ...",
        description: "Give the AI the information it needs to succeed. Few-shot examples work great here.",
        type: 'textarea',
    },
    {
        id: 'criteria',
        question: "What makes a response successful?",
        placeholder: "e.g., The summary captures all key points, the code is well-commented and runs without errors...",
        description: "Define your success criteria to guide the AI.",
        type: 'textarea',
    },
];

export const VLOG_QUESTIONS: Question[] = [
    {
        id: 'character',
        question: "Who is the main character?",
        placeholder: "e.g., A cheerful travel blogger, a thoughtful scientist, a robot learning to cook...",
        description: "Describe the character's personality and appearance.",
        type: 'text',
    },
    {
        id: 'action',
        question: "What is the character doing?",
        placeholder: "e.g., unboxing a new gadget, explaining a scientific concept, trying a new recipe...",
        description: "This is the primary action in the scene.",
        type: 'textarea',
    },
    {
        id: 'setting',
        question: "Where is the scene taking place?",
        placeholder: "e.g., a modern apartment, a lush jungle, a futuristic laboratory...",
        description: "Describe the environment and background.",
        type: 'text',
    },
    {
        id: 'visualStyle',
        question: "What is the desired visual style?",
        placeholder: "e.g., anime, photorealistic, cinematic, flat design, 3D render...",
        description: "Define the overall aesthetic of the video.",
        type: 'text',
    },
];

export const MUSIC_VIDEO_QUESTIONS: Question[] = [
    {
        id: 'genre',
        question: "What is the genre of the music?",
        placeholder: "e.g., Lofi hip-hop, epic orchestral, synthwave, pop rock...",
        description: "The music's genre heavily influences the visuals.",
        type: 'text',
    },
    {
        id: 'mood',
        question: "What is the mood of the video?",
        placeholder: "e.g., Nostalgic, energetic, melancholic, futuristic...",
        description: "Describe the core emotion the video should evoke.",
        type: 'text',
    },
    {
        id: 'subject',
        question: "What is the main subject or character?",
        placeholder: "e.g., A lone astronaut, a dancing couple, abstract geometric shapes...",
        description: "Who or what is the focus of the scene?",
        type: 'text',
    },
    {
        id: 'action',
        question: "What is the subject doing?",
        placeholder: "e.g., floating through space, running through a neon-lit city...",
        description: "Describe the primary action that syncs with the music.",
        type: 'textarea',
    },
    {
        id: 'setting',
        question: "What is the setting or environment?",
        placeholder: "e.g., A surreal dreamscape, a post-apocalyptic wasteland...",
        description: "Where does this music video take place?",
        type: 'text',
    },
    {
        id: 'visualStyle',
        question: "What is the desired visual style?",
        placeholder: "e.g., 90s anime aesthetic, Blade Runner-inspired, watercolor painting...",
        description: "Define the overall artistic look.",
        type: 'text',
    },
];

export const EXPLAINER_VIDEO_QUESTIONS: Question[] = [
    {
        id: 'topic',
        question: "What is the main topic of the explainer video?",
        placeholder: "e.g., How photosynthesis works, the basics of blockchain...",
        description: "State the core subject being explained.",
        type: 'text',
    },
    {
        id: 'concept',
        question: "What specific concept is this scene illustrating?",
        placeholder: "e.g., A plant cell converting sunlight into energy...",
        description: "Focus on the key takeaway for this part of the video.",
        type: 'textarea',
    },
    {
        id: 'characterOrObject',
        question: "What characters or objects should be shown?",
        placeholder: "e.g., A friendly animated sun character, a diagram of a CO2 molecule...",
        description: "List the key visual elements.",
        type: 'text',
    },
    {
        id: 'animationStyle',
        question: "What is the animation style?",
        placeholder: "e.g., Whiteboard animation, 2D flat design, isometric 3D...",
        description: "Define the visual style of the animation.",
        type: 'text',
    },
    {
        id: 'backgroundColor',
        question: "What should the background be?",
        placeholder: "e.g., a solid light blue color, a subtle gradient...",
        description: "Simpler backgrounds are often better for explainers.",
        type: 'text',
    },
];


export type NavItemType = {
    path: string;
    name: string;
    icon: IconName;
};

export const NAV_ITEMS: NavItemType[] = [
    { path: '/', name: 'Prompt Builder', icon: 'builder' },
    { path: '/storyboard-wizard', name: 'Storyboard Wizard', icon: 'video' },
    { path: '/editor', name: 'Editor', icon: 'editor' },
    { path: '/library', name: 'Library', icon: 'library' },
    { path: '/learning', name: 'Learning Hub', icon: 'learning' },
    { path: '/settings', name: 'Settings', icon: 'settings' },
];

import { VideoTemplate } from '../../types';

export const videoPromptTemplates: VideoTemplate[] = [
    // Character Vlog
    {
        id: 'vlog-basic',
        name: 'Character Vlog – Basic',
        scenario: 'Character Vlog',
        complexity: 'Basic',
        templateString: '@{character} is {action} in {setting}, {visualStyle}, vlog style',
        notes: 'Fill tokens then paste into Vlog Topic box.',
    },
    {
        id: 'vlog-detailed',
        name: 'Character Vlog – Detailed',
        scenario: 'Character Vlog',
        complexity: 'Detailed',
        templateString: 'Vlog footage of @{character} who is {action} at {setting}. The scene is shot with a medium shot angle. The lighting is bright and natural. The overall style is {visualStyle}.',
        notes: 'Provides more granular control over the final look and feel.',
    },
    {
        id: 'vlog-cinematic',
        name: 'Character Vlog – Cinematic',
        scenario: 'Character Vlog',
        complexity: 'Cinematic',
        templateString: 'Cinematic vlog: a close-up of @{character} as they {action}. Shot in {setting} during the golden hour. Camera: shot on film, with a slow pan. Lighting: dramatic, warm tones. Style: {visualStyle}, 4k, high detail.',
        notes: 'For high-quality, film-like output. Specify camera types and color palettes.',
    },
    // Music Video
    {
        id: 'music-video-basic',
        name: 'Music Video – Basic',
        scenario: 'Music Video',
        complexity: 'Basic',
        templateString: 'Music video for a {genre} song. A scene of {subject} {action} in a {setting}. Style: {visualStyle}, {mood}.',
        notes: 'Simple template for creating a single music video shot.',
    },
    // Explainer Video
    {
        id: 'explainer-basic',
        name: 'Explainer Video – Basic',
        scenario: 'Explainer Video',
        complexity: 'Basic',
        templateString: 'Animated explainer video scene about {topic}. A {characterOrObject} is shown to illustrate {concept}. Style: {animationStyle}, clean, on a {backgroundColor} background.',
        notes: 'Good for simple, animated educational content.',
    },
    // Storyboard Still (From Scratch)
    {
        id: 'still-detailed',
        name: 'Animated Still – Detailed',
        scenario: 'Storyboard Still',
        complexity: 'Detailed',
        templateString: 'masterpiece, best quality, {visualStyle}, cinematic still of {subjectDetails}. Setting: {settingDetails}. Lighting: {lightingDetails}. Composition: {compositionDetails}.',
        notes: 'Use for generating the base image for a shot. Be very descriptive.',
    },
    // Animate Line (From Scratch)
    {
        id: 'animate-line-basic',
        name: 'Animate Line – Basic',
        scenario: 'Animate Line',
        complexity: 'Basic',
        templateString: '{cameraMove} with subtle {subjectAnimation} on the subject.',
        notes: 'Describes the motion to apply to the still image. Keep it simple and clear.',
    },
];
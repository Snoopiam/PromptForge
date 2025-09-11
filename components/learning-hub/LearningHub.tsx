
import React, { useState } from 'react';
import { Card } from '../ui/Card';

const learningContent = [
    {
        title: 'Be Specific and Detailed',
        content: "Don't be afraid to be verbose. The more details you provide, the better the AI can understand your intent. Include context, constraints, and the desired output format in your prompt."
    },
    {
        title: 'Use Personas',
        content: "Instruct the AI to act as a specific persona. For example, 'Act as a senior copywriter' or 'You are a helpful assistant for high school students.' This helps set the tone and expertise level of the response."
    },
    {
        title: 'Provide Examples (Few-Shot Prompting)',
        content: "Show, don't just tell. Including a few examples of input and desired output in your prompt is one of the most effective ways to get the format and style you want. This is called few-shot prompting."
    },
    {
        title: 'Use Delimiters',
        content: "Use clear delimiters like `###`, `\"\"\"`, or `<tag>` to separate different parts of your prompt, such as instructions, context, examples, and the user's question. This helps the model distinguish between different types of content."
    },
    {
        title: 'Break Down Complex Tasks',
        content: "For complex tasks, don't try to do everything in one prompt. Break the task into smaller, manageable sub-tasks and chain the prompts together. The output of one prompt can become the input for the next."
    },
    {
        title: 'Specify Output Structure',
        content: "Explicitly ask for the output you want. If you need JSON, specify the schema. If you need a list, ask for a bulleted list. This reduces the need for post-processing the AI's response."
    },
    {
        title: 'Iterate and Refine',
        content: "Your first prompt is rarely your best. Use the Prompt Tester to see how the AI responds. Use the Editor's AI Actions to refine it. Small changes can lead to big improvements in output quality."
    }
];

export const LearningHub = () => {
    return (
        <div>
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold">Prompt Engineering Best Practices</h2>
                <p className="text-lg text-text-secondary mt-2">Tips and techniques to get the most out of your AI prompts.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {learningContent.map((item, index) => (
                    <Card key={index} className="p-6">
                        <h3 className="text-xl font-semibold text-primary mb-3">{item.title}</h3>
                        <p className="text-text-primary">{item.content}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

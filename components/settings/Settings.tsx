
import React from 'react';
import { useSettings } from '../../hooks/useSettings';
import { Card } from '../ui/Card';
import { Tooltip } from '../ui/Tooltip';
import { Icon } from '../ui/Icon';

export const Settings = () => {
    const { settings, setSettings } = useSettings();

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings({
            ...settings,
            [e.target.name]: parseFloat(e.target.value)
        });
    };

    const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSettings({
            ...settings,
            model: e.target.value as 'gemini-2.5-flash'
        });
    };
    
    const handleToggleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSettings({
            ...settings,
            [e.target.name]: e.target.checked
        });
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Settings</h2>
            <Card className="p-6">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-medium text-text-primary">API Configuration</h3>
                        <div className="mt-2 p-3 bg-background border border-border rounded-md">
                            <p className="text-sm text-text-secondary">
                                The Google Gemini API Key is securely managed in the application's environment. There is no need to enter it here.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-medium text-text-primary">Prompt Generation</h3>
                         <div className="mt-2 p-4 bg-background border border-border rounded-md">
                            <div className="flex items-center justify-between">
                                <div>
                                    <label htmlFor="useStrictTemplates" className="font-medium text-text-primary block cursor-pointer">
                                        Use Strict Video Templates
                                    </label>
                                    <p className="text-sm text-text-secondary mt-1">When enabled, the Prompt Builder will use predefined templates for video scenarios. When disabled, it uses Gemini to freestyle a prompt based on your answers.</p>
                                </div>
                                <label htmlFor="useStrictTemplates" className="flex items-center cursor-pointer ml-4">
                                    <div className="relative">
                                        <input 
                                            type="checkbox" 
                                            id="useStrictTemplates" 
                                            name="useStrictTemplates"
                                            className="sr-only" 
                                            checked={settings.useStrictTemplates}
                                            onChange={handleToggleChange}
                                        />
                                        <div className={`block w-14 h-8 rounded-full ${settings.useStrictTemplates ? 'bg-primary' : 'bg-surface'}`}></div>
                                        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${settings.useStrictTemplates ? 'transform translate-x-6' : ''}`}></div>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-medium text-text-primary">Model Parameters</h3>
                        <p className="text-sm text-text-secondary">Adjust the creativity and randomness of the AI's responses.</p>
                        
                        <div className="mt-4 space-y-4">
                            <div>
                                <label htmlFor="model" className="block text-sm font-medium text-text-secondary">
                                    Model
                                </label>
                                <select
                                    id="model"
                                    name="model"
                                    value={settings.model}
                                    onChange={handleModelChange}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-border bg-background focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                                >
                                    <option value="gemini-2.5-flash">gemini-2.5-flash (Recommended)</option>
                                </select>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <label htmlFor="temperature" className="block text-sm font-medium text-text-secondary">
                                        Temperature: <span className="font-semibold text-primary">{settings.temperature.toFixed(2)}</span>
                                    </label>
                                    <Tooltip text="Controls randomness. Lower values (e.g., 0.2) make the output more deterministic and focused. Higher values (e.g., 0.9) make it more creative and diverse.">
                                        <Icon name="info" className="w-4 h-4 text-text-secondary cursor-help" />
                                    </Tooltip>
                                </div>
                                <input
                                    type="range"
                                    id="temperature"
                                    name="temperature"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={settings.temperature}
                                    onChange={handleSliderChange}
                                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    <label htmlFor="topP" className="block text-sm font-medium text-text-secondary">
                                        Top-P: <span className="font-semibold text-primary">{settings.topP.toFixed(2)}</span>
                                    </label>
                                    <Tooltip text="Controls diversity via nucleus sampling. A lower value (e.g., 0.8) means the model considers a smaller set of likely tokens, leading to less random outputs. 1.0 considers all tokens.">
                                        <Icon name="info" className="w-4 h-4 text-text-secondary cursor-help" />
                                    </Tooltip>
                                </div>
                                <input
                                    type="range"
                                    id="topP"
                                    name="topP"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={settings.topP}
                                    onChange={handleSliderChange}
                                    className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

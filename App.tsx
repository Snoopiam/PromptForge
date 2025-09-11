
import React, { useState, createContext, useMemo, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { PromptProvider } from './hooks/usePrompts';
import { SettingsProvider, useSettings } from './hooks/useSettings';
import { PromptBuilder } from './components/prompt-builder/PromptBuilder';
import { PromptLibrary } from './components/prompt-library/PromptLibrary';
import { PromptEditor } from './components/prompt-editor/PromptEditor';
import { LearningHub } from './components/learning-hub/LearningHub';
import { Settings } from './components/settings/Settings';
import { StoryboardWizard } from './components/storyboard-wizard/StoryboardWizard';
import { NAV_ITEMS, NavItemType } from './constants';
import { Icon } from './components/ui/Icon';

const AppContent = () => {
    const location = useLocation();

    const getPageTitle = () => {
        const currentNav = NAV_ITEMS.find(item => {
            if (item.path === '/editor' && location.pathname.startsWith('/editor')) {
                return true;
            }
            return item.path === location.pathname;
        });
        return currentNav ? currentNav.name : "PromptForge";
    }

    return (
        <div className="flex h-screen bg-background font-sans">
            <nav className="w-64 bg-secondary border-r border-border p-4 flex flex-col">
                <div className="flex items-center space-x-2 mb-8">
                    <Icon name="logo" className="w-8 h-8 text-primary"/>
                    <h1 className="text-2xl font-bold text-text-primary">PromptForge</h1>
                </div>
                <ul className="space-y-2">
                    {NAV_ITEMS.map((item: NavItemType) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/'} // Use `end` for exact matching on parent routes
                                className={({ isActive }) =>
                                    `flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 ${
                                    isActive
                                        ? 'bg-primary text-white'
                                        : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                                    }`
                                }
                            >
                               <Icon name={item.icon} className="w-5 h-5"/>
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-secondary border-b border-border p-4">
                     <h2 className="text-xl font-semibold text-text-primary">{getPageTitle()}</h2>
                </header>
                <div className="flex-1 p-6 overflow-y-auto">
                     <Routes>
                        <Route path="/" element={<PromptBuilder />} />
                        <Route path="/storyboard-wizard" element={<StoryboardWizard />} />
                        <Route path="/editor" element={<PromptEditor />} />
                        <Route path="/editor/:id" element={<PromptEditor />} />
                        <Route path="/library" element={<PromptLibrary />} />
                        <Route path="/learning" element={<LearningHub />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}


const App = () => {
    return (
        <SettingsProvider>
            <PromptProvider>
                <HashRouter>
                    <AppContent/>
                </HashRouter>
            </PromptProvider>
        </SettingsProvider>
    );
};

export default App;

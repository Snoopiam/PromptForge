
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

import { Header } from './components/layout/Header';

const AppContent = () => {
    return (
        <div className="flex flex-col h-screen bg-background font-sans">
            <Header />
            <main className="flex-1 overflow-y-auto p-8">
                <Routes>
                    <Route path="/" element={<PromptBuilder />} />
                    <Route path="/storyboard-wizard" element={<StoryboardWizard />} />
                    <Route path="/editor" element={<PromptEditor />} />
                    <Route path="/editor/:id" element={<PromptEditor />} />
                    <Route path="/library" element={<PromptLibrary />} />
                    <Route path="/learning" element={<LearningHub />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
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

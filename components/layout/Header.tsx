import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, NavItemType } from '../../constants';
import { Icon } from '../ui/Icon';

export const Header = () => {
    return (
        <header className="bg-background border-b border-border px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <Icon name="logo" className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-bold text-text-primary">PromptForge</h1>
            </div>
            <nav>
                <ul className="flex items-center space-x-2">
                    {NAV_ITEMS.map((item: NavItemType) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? 'bg-primary text-white'
                                        : 'text-text-secondary hover:bg-muted hover:text-text-primary'
                                    }`
                                }
                            >
                                <Icon name={item.icon} className="w-5 h-5" />
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};
// Fix: Import React to resolve 'React' namespace used for React.ReactNode
import React from 'react';

export interface NavLink {
    label: string;
    path: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    path: string;
}

export interface PricingPlan {
    id: string;
    name: string;
    price: string;
    features: string[];
    isFeatured?: boolean;
}

export interface Company {
    id: string;
    name: string;
    logoText: string; // Using text representation for demo
}

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Persistent Mock for Demo Stability
const getMockReservations = () => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem('demo_reservations');
    if (stored) return JSON.parse(stored);

    // Initial Seed Data
    const initial = [
        { id: 1, name: "Julian Casablancas", email: "jules@thestrokes.com", date: "2026-02-14", group_size: 2, status: "Reserved", occasion: "Anniversary", created_at: new Date().toISOString() },
        { id: 2, name: "Thom Yorke", email: "thom@radiohead.net", date: "2026-02-15", group_size: 4, status: "New", occasion: "Business", created_at: new Date().toISOString() },
        { id: 3, name: "Lana Del Rey", email: "elizabeth@grant.com", date: "2026-02-16", group_size: 1, status: "Contacted", occasion: "Birthday", created_at: new Date().toISOString() },
    ];
    localStorage.setItem('demo_reservations', JSON.stringify(initial));
    return initial;
};

let supabaseInstance: any;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'your-project-url') {
    if (typeof window !== 'undefined') {
        console.warn("Supabase credentials missing. Using persistent mock client for demo.");
    }
    supabaseInstance = {
        from: (table: string) => ({
            select: () => ({
                order: () => Promise.resolve({
                    data: table === 'reservations' ? getMockReservations() : [],
                    error: null
                })
            }),
            insert: (data: any) => {
                if (table === 'reservations' && typeof window !== 'undefined') {
                    const current = getMockReservations();
                    const items = Array.isArray(data) ? data : [data];
                    const newItems = items.map((item: any, index: number) => ({
                        id: current.length + index + 1,
                        ...item,
                        status: item.status || 'New',
                        created_at: new Date().toISOString()
                    }));
                    localStorage.setItem('demo_reservations', JSON.stringify([...newItems, ...current]));
                }
                return Promise.resolve({ data: null, error: null });
            },
            update: () => Promise.resolve({ data: null, error: null }),
            delete: () => Promise.resolve({ data: null, error: null }),
        })
    } as any;
} else {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
}

export const supabase = supabaseInstance;

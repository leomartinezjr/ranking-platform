import fs from 'fs';
import path from 'path';
import { Ranking, Item, User } from './types';
import { v4 as uuidv4 } from 'uuid';

const DATA_FILE = path.join(process.cwd(), 'data.json');

interface Data {
    rankings: Ranking[];
    items: Item[];
    users: User[];
}

function readData(): Data {
    if (!fs.existsSync(DATA_FILE)) {
        return { rankings: [], items: [], users: [] };
    }
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf-8');
        const parsed = JSON.parse(data);
        return {
            ...parsed,
            users: parsed.users || [] // Ensure backward compatibility
        };
    } catch (error) {
        return { rankings: [], items: [], users: [] };
    }
}

function writeData(data: Data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export const store = {
    getRankings: async (): Promise<Ranking[]> => {
        const data = readData();
        // Sort by newest
        return data.rankings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    },

    getRanking: async (id: string): Promise<Ranking | null> => {
        const data = readData();
        return data.rankings.find((r) => r.id === id) || null;
    },

    createRanking: async (ranking: Omit<Ranking, 'id' | 'createdAt'>): Promise<Ranking> => {
        const data = readData();
        const newRanking: Ranking = {
            ...ranking,
            id: uuidv4(),
            createdAt: new Date().toISOString(),
        };
        data.rankings.push(newRanking);
        writeData(data);
        return newRanking;
    },

    getItems: async (rankingId: string): Promise<Item[]> => {
        const data = readData();
        return data.items
            .filter((i) => i.rankingId === rankingId)
            .sort((a, b) => b.averageScore - a.averageScore);
    },

    addItem: async (item: Omit<Item, 'id' | 'averageScore'>): Promise<Item> => {
        const data = readData();

        // Calculate Average Score
        const scores = Object.values(item.ratings);
        const averageScore = scores.length > 0
            ? scores.reduce((a, b) => a + b, 0) / scores.length
            : 0;

        const newItem: Item = {
            ...item,
            id: uuidv4(),
            averageScore,
        };

        data.items.push(newItem);
        writeData(data);
        return newItem;
    },

    updateRanking: async (id: string, updates: Partial<Ranking>): Promise<Ranking | null> => {
        const data = readData();
        const index = data.rankings.findIndex(r => r.id === id);
        if (index === -1) return null;

        // If setting as featured, unset others
        if (updates.isFeatured) {
            data.rankings.forEach(r => {
                if (r.id !== id) r.isFeatured = false;
            });
        }

        const updatedRanking = {
            id: data.rankings[index].id,
            createdAt: data.rankings[index].createdAt,
            title: updates.title ?? data.rankings[index].title,
            description: updates.description ?? data.rankings[index].description,
            coverImage: updates.coverImage ?? data.rankings[index].coverImage,
            customMetrics: data.rankings[index].customMetrics,
            useLocation: data.rankings[index].useLocation,
            usePrice: data.rankings[index].usePrice,
            category: updates.category ?? data.rankings[index].category,
            isFeatured: updates.isFeatured ?? data.rankings[index].isFeatured,
            isPrivate: updates.isPrivate ?? data.rankings[index].isPrivate
        };

        data.rankings[index] = updatedRanking;
        writeData(data);
        return updatedRanking;
    },

    updateItem: async (id: string, updates: Partial<Item>): Promise<Item | null> => {
        const data = readData();
        const index = data.items.findIndex(i => i.id === id);
        if (index === -1) return null;

        // If ratings change, re-calculate average
        let averageScore = data.items[index].averageScore;
        if (updates.ratings) {
            const scores = Object.values(updates.ratings);
            averageScore = scores.length > 0
                ? scores.reduce((a, b) => a + b, 0) / scores.length
                : 0;
        }

        const updatedItem = {
            ...data.items[index],
            // Protect against undefined overwrites
            name: updates.name ?? data.items[index].name,
            photo: updates.photo ?? data.items[index].photo,
            description: updates.description ?? data.items[index].description,
            address: updates.address ?? data.items[index].address,
            price: updates.price ?? data.items[index].price,
            ratings: updates.ratings ?? data.items[index].ratings,
            averageScore
        };

        data.items[index] = updatedItem;
        writeData(data);
        return updatedItem;
    },

    deleteRanking: async (id: string): Promise<boolean> => {
        const data = readData();
        const initialLength = data.rankings.length;
        data.rankings = data.rankings.filter(r => r.id !== id);

        // Cascade delete items
        if (data.rankings.length < initialLength) {
            data.items = data.items.filter(i => i.rankingId !== id);
            writeData(data);
            return true;
        }
        return false;
    },

    deleteItem: async (id: string): Promise<boolean> => {
        const data = readData();
        const initialLength = data.items.length;
        data.items = data.items.filter(i => i.id !== id);

        if (data.items.length < initialLength) {
            writeData(data);
            return true;
        }
        return false;
    },

    getStats: async () => {
        const data = readData();
        const totalRankings = data.rankings.length;
        const totalItems = data.items.length;
        // Calculate total stars (average score sum is a proxy, but "stars distributed" usually means individual ratings)
        // Since we only store aggregate ratings for simplicity in the Item interface (record<metric, score>), 
        // we can sum all values in all ratings records.
        let totalStars = 0;
        data.items.forEach(item => {
            totalStars += Object.values(item.ratings).reduce((a, b) => a + b, 0);
        });

        return {
            totalRankings,
            totalItems,
            totalStars
        };
    },

    getUser: async (email: string): Promise<User | null> => {
        const data = readData();
        return data.users.find((u) => u.email === email) || null;
    },

    saveUser: async (user: User): Promise<User> => {
        const data = readData();
        const index = data.users.findIndex((u) => u.id === user.id);

        if (index !== -1) {
            data.users[index] = user;
        } else {
            data.users.push(user);
        }

        writeData(data);
        return user;
    }
};

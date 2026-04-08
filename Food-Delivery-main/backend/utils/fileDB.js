import fs from 'fs';
import path from 'path';

const DB_PATH = path.resolve('db_local');

const readData = (filename) => {
    const filePath = path.join(DB_PATH, `${filename}.json`);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify([]));
        return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
};

const writeData = (filename, data) => {
    const filePath = path.join(DB_PATH, `${filename}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const fileDB = {
    users: {
        find: () => readData('users'),
        findOne: (query) => {
            const users = readData('users');
            return users.find(u => Object.keys(query).every(k => u[k] === query[k]));
        },
        findById: (id) => {
            const users = readData('users');
            return users.find(u => u._id === id);
        },
        save: (userData) => {
            const users = readData('users');
            const index = users.findIndex(u => u._id === userData._id);
            if (index !== -1) {
                users[index] = userData;
            } else {
                users.push({ ...userData, _id: userData._id || Date.now().toString() });
            }
            writeData('users', users);
            return users.find(u => u._id === userData._id || u.email === userData.email);
        },
        findByIdAndUpdate: (id, update) => {
            const users = readData('users');
            const index = users.findIndex(u => u._id === id);
            if (index !== -1) {
                users[index] = { ...users[index], ...update };
                writeData('users', users);
                return users[index];
            }
            return null;
        }
    },
    orders: {
        find: (query) => {
            const orders = readData('orders');
            if (!query) return orders;
            return orders.filter(o => Object.keys(query).every(k => o[k] === query[k]));
        },
        findById: (id) => {
            const orders = readData('orders');
            return orders.find(o => o._id === id);
        },
        save: (orderData) => {
            const orders = readData('orders');
            const newOrder = { ...orderData, _id: Date.now().toString(), status: "Food Processing", date: Date.now(), payment: false };
            orders.push(newOrder);
            writeData('orders', orders);
            return newOrder;
        },
        findByIdAndUpdate: (id, update) => {
            const orders = readData('orders');
            const index = orders.findIndex(o => o._id === id);
            if (index !== -1) {
                orders[index] = { ...orders[index], ...update };
                writeData('orders', orders);
                return orders[index];
            }
            return null;
        },
        findByIdAndDelete: (id) => {
            const orders = readData('orders');
            const filtered = orders.filter(o => o._id !== id);
            writeData('orders', filtered);
        }
    },
    foods: {
        find: () => readData('foods'),
        save: (foodData) => {
            const foods = readData('foods');
            const newFood = { ...foodData, _id: Date.now().toString() };
            foods.push(newFood);
            writeData('foods', foods);
            return newFood;
        },
        findById: (id) => {
            const foods = readData('foods');
            return foods.find(f => f._id === id);
        },
        findByIdAndDelete: (id) => {
            const foods = readData('foods');
            const filtered = foods.filter(f => f._id !== id);
            writeData('foods', filtered);
        }
    }
};

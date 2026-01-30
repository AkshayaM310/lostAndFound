// Temporary in-memory storage for development
let items = [];
let nextId = 1;

const tempStorage = {
  find: (filter = {}) => {
    let result = items;
    if (filter.type) {
      result = items.filter(item => item.type === filter.type);
    }
    if (filter.status) {
      result = result.filter(item => item.status === filter.status);
    }
    return Promise.resolve(result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  },
  
  save: (itemData) => {
    const item = {
      _id: nextId++,
      ...itemData,
      status: 'active',
      createdAt: new Date()
    };
    items.push(item);
    return Promise.resolve(item);
  },
  
  findByIdAndUpdate: (id, updateData) => {
    const index = items.findIndex(item => item._id == id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updateData };
      return Promise.resolve(items[index]);
    }
    return Promise.reject(new Error('Item not found'));
  }
};

module.exports = tempStorage;
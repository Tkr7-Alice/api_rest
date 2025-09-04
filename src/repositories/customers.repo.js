// src/repositories/customers.repo.js

let customers = []; // dados temporários em memória
let nextId = 1;

export const getAll = () => customers;

export const getById = (id) => customers.find(c => c.id === id);

export const create = (customer) => {
  const newCustomer = { id: nextId++, createdAt: new Date().toISOString(), ...customer };
  customers.push(newCustomer);
  return newCustomer;
};

export const update = (id, updatedData) => {
  const index = customers.findIndex(c => c.id === id);
  if (index === -1) return null;
  customers[index] = { ...customers[index], ...updatedData };
  return customers[index];
};

export const remove = (id) => {
  const index = customers.findIndex(c => c.id === id);
  if (index === -1) return false;
  customers.splice(index, 1);
  return true;
};

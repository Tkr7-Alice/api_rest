// src/services/customers.service.js
import * as repo from '../repositories/customers.repo.js';

export const getAllCustomers = () => repo.getAll();
export const getCustomerById = (id) => repo.getById(id);
export const createCustomer = (data) => repo.create(data);
export const updateCustomer = (id, data) => repo.update(id, data);
export const deleteCustomer = (id) => repo.remove(id);

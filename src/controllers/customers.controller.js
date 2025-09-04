// src/controllers/customers.controller.js
import * as service from '../services/customers.service.js';

export const getAll = (req, res) => {
  const customers = service.getAllCustomers();
  res.json({ data: customers, count: customers.length });
};

export const getById = (req, res) => {
  const customer = service.getCustomerById(Number(req.params.id));
  if (!customer) return res.status(404).json({ error: 'Customer não encontrado' });
  res.json({ data: customer });
};

export const create = (req, res) => {
  const newCustomer = service.createCustomer(req.body);
  res.status(201).json({ data: newCustomer });
};

export const update = (req, res) => {
  const updated = service.updateCustomer(Number(req.params.id), req.body);
  if (!updated) return res.status(404).json({ error: 'Customer não encontrado' });
  res.json({ data: updated });
};

export const remove = (req, res) => {
  const deleted = service.deleteCustomer(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: 'Customer não encontrado' });
  res.status(204).send();
};

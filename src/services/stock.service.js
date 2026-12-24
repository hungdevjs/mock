import { randomUUID } from 'crypto';
import { readFile, writeFile } from 'fs/promises';
import { fileURLToPath } from 'url';

const stocksFile = fileURLToPath(new URL('../data/stocks.json', import.meta.url));
const stockFields = [
  'name',
  'symbol',
  'company',
  'nationality',
  'iconUrl',
  'priceInUSD',
  '24hChangeInPercentage',
];

const readStocks = async () => JSON.parse(await readFile(stocksFile, 'utf8'));

const writeStocks = async (stocks) => {
  await writeFile(stocksFile, `${JSON.stringify(stocks, null, 2)}\n`);
};

const validateStock = (stock) => {
  if (!stock || typeof stock !== 'object' || Array.isArray(stock)) {
    const error = new Error('Stock data must be an object');
    error.statusCode = 400;
    throw error;
  }

  if (stockFields.some((field) => !Object.hasOwn(stock, field))) {
    const error = new Error('All stock fields are required');
    error.statusCode = 400;
    throw error;
  }

  for (const field of stockFields) {
    const value = stock[field];
    const valid = ['priceInUSD', '24hChangeInPercentage'].includes(field)
      ? typeof value === 'number' && Number.isFinite(value)
      : typeof value === 'string' && value.trim().length > 0;

    if (!valid) {
      const error = new Error(`Invalid stock field: ${field}`);
      error.statusCode = 400;
      throw error;
    }
  }
};

const notFound = () => {
  const error = new Error('Stock not found');
  error.statusCode = 404;
  return error;
};

export const getAll = async ({ page = '1', limit = '10', search = '', sort, order = 'asc' } = {}) => {
  const pageNumber = Number(page);
  const limitNumber = Number(limit);
  const sortFields = {
    name: 'name',
    price: 'priceInUSD',
    '24hChange': '24hChangeInPercentage',
  };

  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    const error = new Error('page must be a positive integer');
    error.statusCode = 400;
    throw error;
  }
  if (!Number.isInteger(limitNumber) || limitNumber < 1) {
    const error = new Error('limit must be a positive integer');
    error.statusCode = 400;
    throw error;
  }
  if (sort && !Object.hasOwn(sortFields, sort)) {
    const error = new Error('sort must be one of: name, price, 24hChange');
    error.statusCode = 400;
    throw error;
  }
  if (!['asc', 'desc'].includes(order)) {
    const error = new Error('order must be asc or desc');
    error.statusCode = 400;
    throw error;
  }

  let stocks = await readStocks();
  const query = String(search).trim().toLowerCase();
  if (query) {
    stocks = stocks.filter((stock) =>
      [stock.name, stock.symbol, stock.company, stock.nationality]
        .some((value) => value.toLowerCase().includes(query)),
    );
  }

  if (sort) {
    const field = sortFields[sort];
    const direction = order === 'asc' ? 1 : -1;
    stocks.sort((a, b) => {
      const left = a[field];
      const right = b[field];
      const comparison = typeof left === 'string'
        ? left.localeCompare(right)
        : left - right;
      return comparison * direction;
    });
  }

  const total = stocks.length;
  const start = (pageNumber - 1) * limitNumber;
  return {
    data: stocks.slice(start, start + limitNumber),
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

export const getById = async (id) => {
  const stock = (await readStocks()).find((item) => item.id === id);
  if (!stock) throw notFound();
  return stock;
};

export const create = async (data) => {
  validateStock(data);
  const stocks = await readStocks();
  const stock = { id: randomUUID(), ...Object.fromEntries(stockFields.map((field) => [field, data[field]])) };
  stocks.push(stock);
  await writeStocks(stocks);
  return stock;
};

export const update = async (id, data) => {
  validateStock(data);
  const stocks = await readStocks();
  const index = stocks.findIndex((item) => item.id === id);
  if (index === -1) throw notFound();

  stocks[index] = {
    id: stocks[index].id,
    ...Object.fromEntries(stockFields.map((field) => [field, data[field]])),
  };
  await writeStocks(stocks);
  return stocks[index];
};

export const remove = async (id) => {
  const stocks = await readStocks();
  const index = stocks.findIndex((item) => item.id === id);
  if (index === -1) throw notFound();
  stocks.splice(index, 1);
  await writeStocks(stocks);
};

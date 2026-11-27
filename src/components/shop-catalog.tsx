'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import {
  Search,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react';

import { publishedProducts } from '@/data/products';
import { informationalCatalog } from '@/lib/informational-catalog';

import {
  ProductCard,
  type CardProduct,
} from './product-card';

// Once the reviewed commercial catalog is available, do not render the
// older informational mirrors as duplicate cards. They remain available on
// their dedicated routes for the safety and source material.
const catalog: readonly CardProduct[] = publishedProducts.length > 0
  ? publishedProducts
  : informationalCatalog;

const categories = [
  'Todos',
  ...new Set(catalog.map(product => product.category)),
];

const informationalOnly =
  informationalCatalog.length > 0 && publishedProducts.length === 0;

export function ShopCatalog() {
  const params = useSearchParams();
  const router = useRouter();

  const incoming = params.get('categoria');

  const category =
    incoming && categories.includes(incoming)
      ? incoming
      : 'Todos';

  const setCategory = (next: string) =>
    router.push(
      next === 'Todos'
        ? '/shop'
        : `/shop?categoria=${encodeURIComponent(next)}`
    );

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('importacion');

  const query = search.trim().toLocaleLowerCase('es');

  const filtered = catalog.filter(product =>
    (category === 'Todos' ||
      product.category === category) &&
    `${product.name} ${product.description} ${product.category}`
      .toLocaleLowerCase('es')
      .includes(query)
  );

  if (sort === 'nombre-asc') {
    filtered.sort((a, b) =>
      a.name.localeCompare(b.name, 'es')
    );
  }

  if (sort === 'nombre-desc') {
    filtered.sort((a, b) =>
      b.name.localeCompare(a.name, 'es')
    );
  }

  return (
    <>
      <div className="catalog-toolbar">
        <label className="search-box">
          <Search size={18} />
          <span className="sr-only">
            Buscar productos
          </span>

          <input
            type="search"
            value={search}
            onChange={event =>
              setSearch(event.target.value)
            }
            placeholder="Buscar por nombre o categoría"
          />
        </label>

        <label className="sort-box">
          <SlidersHorizontal size={17} />

          <span className="sr-only">
            Ordenar productos
          </span>

          <select
            value={sort}
            onChange={event =>
              setSort(event.target.value)
            }
          >
            <option value="importacion">
              Orden recomendado
            </option>

            <option value="nombre-asc">
              Nombre: A–Z
            </option>

            <option value="nombre-desc">
              Nombre: Z–A
            </option>
          </select>
        </label>
      </div>

      <div
        className="category-tabs"
        aria-label="Filtrar por categoría"
      >
        {categories.map(item => {
          const count =
            item === 'Todos'
              ? catalog.length
              : catalog.filter(
                  product => product.category === item
                ).length;

          return (
            <button
              type="button"
              key={item}
              className={
                category === item
                  ? 'tab active'
                  : 'tab'
              }
              onClick={() => setCategory(item)}
            >
              <span>{item}</span>
              <small>{count}</small>
            </button>
          );
        })}
      </div>

      <p className="category-description">
        {informationalOnly
          ? 'Vista informativa de productos. No disponibles para compra.'
          : 'Productos de cuidado personal y parafarmacia disponibles en el catálogo.'}
      </p>

      <p className="result-count">
        {filtered.length}{' '}
        {filtered.length === 1
          ? 'producto'
          : 'productos'}
      </p>

      {filtered.length ? (
        <div className="catalog-grid">
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              informational={product.informational}
              variant="catalog"
            />
          ))}
        </div>
      ) : (
        <div className="catalog-empty search-empty">
          <SearchX />

          <h2>Catálogo en preparación</h2>

          <p>
            No hay productos disponibles para esta
            selección.
          </p>
        </div>
      )}
    </>
  );
}

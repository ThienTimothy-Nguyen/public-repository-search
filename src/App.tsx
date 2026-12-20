import { useQuery } from '@tanstack/react-query';
import './App.css';
import RepoList from './components/RepoList';
import Button from './ui/Button';
import { useMemo, useState } from 'react';
import { HttpError } from './errors/HttpError';
import { debounce } from './utils/debounce';
import { RepoSearchSchema } from './schemas/repository';
import z from 'zod';

function App() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const debouncedSetQuery = useMemo(
    () => debounce(setQuery, 500),
    [setQuery]
  )
  const { isLoading, isPending, error, data } = useQuery({
    queryKey: ['repos', { query, page }],
    enabled: !!query,
    staleTime: 60_000,
    retry: false,
    queryFn: async () => {
      const res = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&page=${page}&per_page=10`,
        {
          headers: {
            accept: "application/vnd.github+json",
          }
        }
      );

      if (!res.ok) {
        throw new HttpError(`Failed to fetch the data: status ${res.status}`, res.status);
      };

      return RepoSearchSchema.parse(await res.json());
    },
  });

  return (
    <main>
      <section className='container'>
        <div className='row'>
          <h1 className='hero__title'>GitHub Public Repositories</h1>
          <h2>Search GitHub public repositories with ease</h2>
        </div>
      </section>

      <section className='container'>
        <div className='row'>
          <div className='search__wrapper'>
            <search className='search__wrapper--input-field'>
              <label htmlFor="search-input" className='search__label'>Search for repository:</label>
              <input 
                id='search-input'
                type="text" 
                placeholder='Enter repository name...'
                className='search__input'
                onChange={(event) => debouncedSetQuery(event.target.value.toLowerCase().trim())} />
            </search>
            <section className='search__wrapper--test-field'>
              <Button 
                children='Regular query (200)' />
              <Button 
                children='No result' />
              <Button 
                children='Validation failed (422)' />
              <Button 
                children='Server error (503)' />
            </section>
          </div>
        </div>
      </section>

      <section className='container'>
        {
          isPending ? (
            isLoading ? (
              <p className='row' role='status'>...loading</p>
            ) : (
              <p className='row' role='status'>Enter a repository name to start searching...</p>
            )
          ) : error ? (
            <p className='row' role='status'>
              {error instanceof HttpError ? error.message
                : error instanceof z.ZodError ? "Invalid response"
                : "Unexpected error occurred"}
            </p>
          ) : (
            <div className='row'>
              <h3>Search result for <em>{query}</em></h3>
              <RepoList 
                page={page}
                setPage={setPage} 
                repos={data.items} 
              />
            </div>
          )
        }
      </section>
    </main>
  )
}

export default App

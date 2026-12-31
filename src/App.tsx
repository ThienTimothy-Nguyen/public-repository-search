import { useQuery } from '@tanstack/react-query';
import './App.css';
import RepoList from './components/RepoList';
import Button from './ui/Button';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HttpError } from './errors/HttpError';
import { debounce } from './utils/debounce';
import { RepoSearchSchema } from './schemas/repository';
import z from 'zod';
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";

function App() {
  const perPage = 10;
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedSetQuery = useMemo(
    () => debounce((q: string) => {
      setQuery(q);
      setPage(1);
    }, 500),
    [setQuery, setPage]
  );

  useEffect(() => {
    return () => debouncedSetQuery.cancel()
  }, [debouncedSetQuery]);

  const { isLoading, isPending, error, data } = useQuery({
    queryKey: ['repos', { query, page }],
    enabled: !!query,
    staleTime: 60_000,
    retry: (failureCount, error) => {
      if (failureCount >= 3) return false;

      if (error instanceof z.ZodError) return false;

      if (error instanceof HttpError) {
        if (error.status >= 400 && error.status < 500) return false;
      };

      return true;
    },
    queryFn: async ({ signal }) => {
      const res = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`,
        {
          signal,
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

  const totalItems = Math.min(1000, data?.total_count ?? 0);
  const maxPage = Math.ceil(totalItems / perPage);

  if (error instanceof z.ZodError) {
    console.log("Validation issues:", error.issues);
  }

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
                onChange={(e) => debouncedSetQuery(e.target.value.toLowerCase().trim())} 
              />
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
        <div className='row row--repolist'>
          {
            (query && !isLoading) && 
            <h3>
              Search result for: <em className='query'>{query}</em>
            </h3>
          }
          <div 
            className='repolist__wrapper'
            style={
              (data?.items.length ?? 0) > 0
              ? { 
                justifyContent: "flex-start",
                alignItems: "flex-start",
              }
              : undefined
            }
          >
            {
              isPending ? (
                isLoading ? (
                  <p className='' role='status'>loading...</p>
                ) : (
                  <p className='' role='status'>Enter a repository name to start searching...</p>
                )
              ) : error ? (
                <p className='' role='status'>
                  {error instanceof HttpError ? error.message
                    : error instanceof z.ZodError ? "Invalid response"
                    : "Unexpected error occurred"}
                </p>
              ) : data?.items.length === 0 ?(
                <p className='' role='status'>
                  No repositories found
                </p>
              ) : (
                <RepoList 
                  query={query}
                  page={page}
                  setPage={setPage} 
                  repos={data.items} 
                />
              )
            }
          </div>
        </div>
      </section>

      <section className='container'>
        <div className='row row--repo-page'>
          <div
            className="repo-page__wrapper">
            <label className="repo-page__label" htmlFor="result-page">Page:</label>
            <Button 
              type="button"
              disabled={!data?.items.length || page <= 1}
              style={{
                borderRadius:"50%",
                width: "2em",
                height: "2em",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "0",
              }}
              onClick={() => setPage(prev => prev - 1)}
            >
              <IoMdArrowDropleft size={20} />
            </Button>
            <input 
              id="result-page"
              disabled
              ref={inputRef}
              className="repo-page__input"
              value={page}
              type="number"
            />
            <Button 
              type="button"
              disabled={!data?.items.length || page >= maxPage}
              style={{
                borderRadius: "50%",
                width: "2em",
                height: "2em",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "0",
              }}
              onClick={() => setPage(prev => prev + 1)}
            >
              <IoMdArrowDropright size={20} />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default App;

import './App.css';
import Button from './ui/Button';

function App() {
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
              <label htmlFor="search-input" className='search__label'> Search for repository:</label>
              <input 
                id='search-input'
                type="text" 
                placeholder='Enter repository name...'
                className='search__input' />
            </search>
            <section className='search__wrapper--test-field'>
              <Button 
                children='Regular query (200)' />
              <Button 
                children='No result' />
              <Button 
                children='Validation failed (422)' />
              <Button 
                children='Server error (500)' />
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App

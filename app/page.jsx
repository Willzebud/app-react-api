

export default function Home() {
  return (
    <div className="gap-4 py-8 max-w-4xl m-auto px-4 min-h-full">
      <header>
        <h1 className="text-4xl font-bold text-center">ApiFinder</h1>
      </header>
      <fieldset className="flex items-center justify-center border border-accent p-4">
        <legend>Search</legend>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            required
            placeholder="Search"
          />
        </label>
      </fieldset>
    </div>
  );
}
